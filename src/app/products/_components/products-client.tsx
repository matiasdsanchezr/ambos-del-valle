"use client";
import { Prisma } from "@/generated/prisma/client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type SortOption = "price-asc" | "price-desc" | "name-asc" | "name-desc";

type Product = Prisma.ProductGetPayload<{
  include: { images: true; productVariants: true; category: true };
}>;

interface ProductsClientProps {
  products: Product[];
  cartProductIds: unknown[];
}

const CATEGORIES = [
  "Todas",
  "AMBOS DAMA",
  "AMBOS CABALLERO",
  "CHAQUETAS",
  "CASACAS",
  "PANTALONES",
  "COFIAS",
  "GUARDAPOLVO",
  "PONCHITOS",
];

const PRODUCTS_PER_PAGE = 12;

export default function ProductsList({ products }: ProductsClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [sortBy, setSortBy] = useState<SortOption>("name-asc");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    const result = products.filter((p) => {
      const matchesSearch = p.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "Todas" || p.category?.name === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    result.sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.productVariants[0].price - b.productVariants[0].price;
        case "price-desc":
          return b.productVariants[0].price - a.productVariants[0].price;
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });

    return result;
  }, [products, searchTerm, selectedCategory, sortBy]);

  const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return filtered.slice(start, start + PRODUCTS_PER_PAGE);
  }, [filtered, currentPage]);

  const handleFilter = (cb: () => void) => {
    cb();
    setCurrentPage(1);
  };

  const clearAll = () => {
    setSearchTerm("");
    setSelectedCategory("Todas");
    setSortBy("name-asc");
    setCurrentPage(1);
  };

  const hasActiveFilters = selectedCategory !== "Todas" || searchTerm !== "";

  return (
    <main className="flex-1 bg-slate-50">
      {/* ── Page Header ──────────────────────────────────── */}
      <section className="relative border-b border-slate-200 py-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-100/70 via-slate-50 to-slate-50 pointer-events-none" />
        <div className="container mx-auto px-6 relative">
          {/* Breadcrumb */}
          <nav className="inline-flex items-center gap-1.5 text-xs text-slate-400 mb-6">
            <Link
              href="/"
              className="hover:text-teal-600 transition-colors flex items-center gap-1"
            >
              <span className="icon-[ph--house] text-sm" />
              Inicio
            </Link>
            <span className="icon-[ph--caret-right] text-xs" />
            <span className="text-slate-600 font-medium">Colección</span>
          </nav>

          <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-medium mb-2">
            Catálogo
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Toda la <span className="text-teal-600">Colección</span>
          </h1>
          <p className="text-slate-500 mt-3 text-base max-w-md leading-relaxed">
            {products.length} productos · Indumentaria para toda la familia
          </p>
        </div>
      </section>

      {/* ── Filters + Grid ───────────────────────────────── */}
      <section className="container mx-auto px-6 py-12">
        {/* Filter bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="md:col-span-3 relative">
              <span className="icon-[ph--magnifying-glass] absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg pointer-events-none" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) =>
                  handleFilter(() => setSearchTerm(e.target.value))
                }
                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
              />
            </div>

            {/* Category */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-medium">
                Categoría
              </label>
              <select
                value={selectedCategory}
                onChange={(e) =>
                  handleFilter(() => setSelectedCategory(e.target.value))
                }
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
              >
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-medium">
                Ordenar por
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
              >
                <option value="name-asc">Nombre (A–Z)</option>
                <option value="name-desc">Nombre (Z–A)</option>
                <option value="price-asc">Precio (Menor a Mayor)</option>
                <option value="price-desc">Precio (Mayor a Menor)</option>
              </select>
            </div>

            {/* Count */}
            <div className="flex items-end">
              <p className="text-sm text-slate-500">
                <span className="font-semibold text-slate-900">
                  {filtered.length}
                </span>{" "}
                producto{filtered.length !== 1 ? "s" : ""} encontrado
                {filtered.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          {/* Active filters */}
          {hasActiveFilters && (
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">
                Filtros activos:
              </span>
              {selectedCategory !== "Todas" && (
                <button
                  onClick={() =>
                    handleFilter(() => setSelectedCategory("Todas"))
                  }
                  className="inline-flex items-center gap-1.5 bg-teal-50 text-teal-700 border border-teal-200 px-3 py-1 rounded-full text-xs font-medium hover:bg-teal-100 transition-colors"
                >
                  <span className="icon-[ph--tag] text-xs" />
                  {selectedCategory}
                  <span className="icon-[ph--x] text-xs" />
                </button>
              )}
              {searchTerm && (
                <button
                  onClick={() => handleFilter(() => setSearchTerm(""))}
                  className="inline-flex items-center gap-1.5 bg-teal-50 text-teal-700 border border-teal-200 px-3 py-1 rounded-full text-xs font-medium hover:bg-teal-100 transition-colors"
                >
                  <span className="icon-[ph--magnifying-glass] text-xs" />
                  {searchTerm}
                  <span className="icon-[ph--x] text-xs" />
                </button>
              )}
              <button
                onClick={clearAll}
                className="text-xs text-slate-400 hover:text-slate-600 underline underline-offset-2 transition-colors ml-1"
              >
                Limpiar todo
              </button>
            </div>
          )}
        </div>

        {/* Product grid */}
        {paginated.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paginated.map((product) => (
                <Link
                  key={product.id}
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

                    {product.productVariants[0]?.stock < 1 && (
                      <span className="absolute top-3 right-3 bg-slate-600/90 backdrop-blur-sm text-white text-[10px] px-2.5 py-1 rounded-full font-semibold tracking-wide">
                        Sin stock
                      </span>
                    )}
                    {product.productVariants[0]?.stock > 0 &&
                      product.productVariants[0]?.stock < 10 && (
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
                      {(product.productVariants[0]?.price / 100).toLocaleString(
                        "es-AR",
                        {
                          style: "currency",
                          currency: "ARS",
                          minimumFractionDigits: 2,
                        }
                      )}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 text-sm text-slate-500 hover:border-teal-400 hover:text-teal-700 hover:bg-teal-50 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <span className="icon-[ph--arrow-left] text-sm" />
                  Anterior
                </button>

                <div className="flex gap-1.5">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-9 h-9 rounded-full text-sm font-medium transition-all ${
                          currentPage === page
                            ? "bg-teal-600 text-white shadow-sm"
                            : "border border-slate-200 text-slate-500 hover:border-teal-400 hover:text-teal-700 hover:bg-teal-50"
                        }`}
                      >
                        {page}
                      </button>
                    )
                  )}
                </div>

                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 text-sm text-slate-500 hover:border-teal-400 hover:text-teal-700 hover:bg-teal-50 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Siguiente
                  <span className="icon-[ph--arrow-right] text-sm" />
                </button>
              </div>
            )}
          </>
        ) : (
          /* Empty state */
          <div className="bg-white border border-slate-200 rounded-2xl p-16 text-center shadow-sm">
            <span className="icon-[ph--magnifying-glass] text-6xl text-slate-300 mb-4 inline-block" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              No se encontraron productos
            </h3>
            <p className="text-slate-500 text-sm mb-6 max-w-xs mx-auto">
              Intenta ajustar los filtros o el término de búsqueda
            </p>
            <button
              onClick={clearAll}
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-colors tracking-wide"
            >
              <span className="icon-[ph--arrows-counter-clockwise] text-base" />
              Limpiar filtros
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
