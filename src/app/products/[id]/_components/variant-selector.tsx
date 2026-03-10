// components/product/VariantSelector.tsx
"use client";

import { useMemo, useState } from "react";
import { Prisma } from "@/generated/prisma/client";

type Variant = Prisma.ProductVariantGetPayload<{ include: { images: true } }>;

type Options = Record<string, string>;

interface VariantSelectorProps {
  variants: Variant[];
  optionNames: string[];
}

const formatPrice = (cents: number) =>
  (cents / 100).toLocaleString("es-ar", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 2,
  });

export const VariantSelector = ({
  variants,
  optionNames,
}: VariantSelectorProps) => {
  const activeVariants = useMemo(
    () => variants.filter((v) => v.isActive),
    [variants]
  );

  // Estado de opciones seleccionadas: { talle: "M", color: "Rojo" }
  const [selected, setSelected] = useState<Options>({});

  // Variante que coincide exactamente con la selección actual
  const matchedVariant =
    activeVariants.find((v) => {
      const options = v.options as Options;
      return optionNames.every(
        (name) => !selected[name] || options[name] === selected[name]
      );
    }) ?? null;

  // Obtener valores únicos por opción
  const getOptionsForName = (optionName: string): string[] => {
    const values = activeVariants.map(
      (v) => (v.options as Options)[optionName]
    );
    return [...new Set(values)].filter(Boolean);
  };

  // Verificar si una combinación es válida (tiene stock)
  const isOptionAvailable = (name: string, value: string) => {
    return activeVariants.some((v) => {
      const options = v.options as Options;
      const matchesThis = options[name] === value;
      const matchesOthers = optionNames
        .filter((n) => n !== name)
        .every((n) => !selected[n] || options[n] === selected[n]);
      return matchesThis && matchesOthers && v.stock > 0;
    });
  };

  const handleSelect = (name: string, value: string) => {
    setSelected((prev) => ({
      ...prev,
      [name]: prev[name] === value ? "" : value,
    }));
  };

  // Labels de display por nombre de opción
  const labelMap: Options = {
    talle: "Talle",
    color: "Color",
    size: "Talle",
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Selectores por opción */}
      {optionNames.map((optionName) => {
        const values = getOptionsForName(optionName);
        if (!values.length) return null;

        return (
          <div key={optionName}>
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase mb-2">
              {labelMap[optionName] ?? optionName}
              {selected[optionName] && (
                <span className="ml-2 font-normal normal-case text-gray-900 dark:text-white">
                  {selected[optionName]}
                </span>
              )}
            </p>
            <div className="flex flex-wrap gap-2">
              {values.map((value) => {
                const available = isOptionAvailable(optionName, value);
                const isSelected = selected[optionName] === value;

                return (
                  <button
                    key={value}
                    onClick={() => handleSelect(optionName, value)}
                    disabled={!available}
                    className={`
                      px-4 py-2 rounded-lg border text-sm font-medium transition-all
                      ${
                        isSelected
                          ? "border-blue-600 bg-blue-600 text-white"
                          : available
                          ? "border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:text-white"
                          : "border-gray-200 dark:border-gray-700 text-gray-300 dark:text-gray-600 cursor-not-allowed line-through"
                      }
                    `}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Precio y stock según variante seleccionada */}
      <div className="border-t pt-6 dark:border-gray-700">
        {matchedVariant ? (
          <div className="flex items-center justify-between">
            <span className="text-3xl font-bold text-blue-600">
              {formatPrice(matchedVariant.price)}
            </span>
            <span
              className={`text-sm font-medium ${
                matchedVariant.stock > 0 ? "text-green-600" : "text-red-500"
              }`}
            >
              {matchedVariant.stock > 0
                ? `${matchedVariant.stock} disponibles`
                : "Sin stock"}
            </span>
          </div>
        ) : (
          <p className="text-gray-400 text-sm">
            Seleccioná las opciones para ver el precio
          </p>
        )}
      </div>
    </div>
  );
};
