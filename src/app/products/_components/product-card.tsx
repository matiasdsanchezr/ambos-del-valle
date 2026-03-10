import { Prisma } from "@/generated/prisma/client";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: Prisma.ProductGetPayload<{
    include: { images: true; productVariants: true; category: true };
  }>;
}

export default function ProductCard({ product }: ProductCardProps) {
  const variant = product.productVariants[0];

  return (
    <Link
      href={`/products/${product.id}`}
      className="bg-white border border-slate-200 hover:border-teal-400 rounded-2xl overflow-hidden transition-all duration-300 group hover:shadow-xl hover:shadow-teal-100/60"
    >
      {/* Image */}
      <div className="aspect-square bg-slate-100 relative overflow-hidden">
        {product.images[0] ? (
          <Image
            src={product.images[0].url}
            alt={product.images[0].altText ?? product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            unoptimized
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="icon-[ph--package] text-6xl text-slate-300" />
          </div>
        )}
        {variant?.stock < 1 && (
          <span className="absolute top-3 right-3 bg-slate-600/90 backdrop-blur-sm text-white text-[10px] px-2.5 py-1 rounded-full font-semibold tracking-wide">
            Sin stock
          </span>
        )}
        {variant?.stock > 0 && variant?.stock < 10 && (
          <span className="absolute top-3 right-3 bg-red-500/90 backdrop-blur-sm text-white text-[10px] px-2.5 py-1 rounded-full font-semibold tracking-wide">
            ¡Últimas unidades!
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <span className="text-[10px] text-teal-600 font-semibold uppercase tracking-widest">
          {product.category?.name ?? ""}
        </span>
        <h3 className="font-bold text-slate-900 text-base mt-1.5 mb-3 line-clamp-2 group-hover:text-teal-600 transition-colors duration-200">
          {product.name}
        </h3>
        <span className="text-xl font-bold text-slate-900">
          {(variant?.price / 100).toLocaleString("es-AR", {
            style: "currency",
            currency: "ARS",
            minimumFractionDigits: 2,
          })}
        </span>
      </div>
    </Link>
  );
}
