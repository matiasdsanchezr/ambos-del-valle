// src/app/page.tsx
import { getProducts } from "@/lib/services/product";
import Image from "next/image";
import Link from "next/link";

export default async function HomePage() {
  const allProducts = await getProducts();
  const featuredProducts = allProducts.slice(0, 4);

  return (
    <main className="flex-1 bg-slate-50 min-h-screen">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative border-b border-slate-200 py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-100/70 via-slate-50 to-slate-50 pointer-events-none" />
        <div className="container mx-auto px-6 relative text-center">
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-medium mb-4">
            San Fernando del Valle · Catamarca
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-4 tracking-tight">
            Ambos <span className="text-teal-600">del Valle</span>
          </h1>
          <p className="text-slate-500 text-lg mb-10 max-w-md mx-auto leading-relaxed">
            Indumentaria de calidad para toda la familia
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white py-3 px-8 rounded-full font-semibold tracking-wide transition-all duration-200 shadow-sm"
            >
              <span className="icon-[ph--handbag] text-lg" />
              Ver Colección
            </Link>
            <Link
              href="/auth/sign-up"
              className="inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-teal-400 text-slate-600 hover:text-teal-700 bg-white py-3 px-8 rounded-full font-semibold tracking-wide transition-all duration-200"
            >
              <span className="icon-[ph--user-plus] text-lg" />
              Registrarse
            </Link>
          </div>
        </div>
      </section>

      {/* ── Categorías ───────────────────────────────────── */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-medium mb-2">
            Catálogo
          </p>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Explora por Categoría
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { id: "AMBOS DAMA", icon: "icon-[ph--person-simple-dress]" },
            { id: "AMBOS CABALLERO", icon: "icon-[ph--person-simple]" },
            { id: "CHAQUETAS", icon: "icon-[ph--coat-hanger]" },
            { id: "PANTALONES", icon: "icon-[ph--scissors]" },
          ].map(({ id, icon }) => (
            <Link
              key={id}
              href={`/products?category=${id}`}
              className="bg-white border border-slate-200 hover:border-teal-400 p-6 rounded-2xl text-center group transition-all duration-200 hover:bg-teal-50 shadow-sm hover:shadow-md"
            >
              <span
                className={`${icon} text-4xl text-teal-600 group-hover:scale-110 transition-transform duration-200 inline-block mb-3`}
              />
              <p className="text-xs text-slate-500 group-hover:text-teal-700 font-medium uppercase tracking-widest transition-colors duration-200">
                {id}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Productos Destacados ─────────────────────────── */}
      <section className="border-t border-slate-200 bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-medium mb-2">
              Lo más nuevo
            </p>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Productos Destacados
            </h2>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
              <span className="icon-[ph--package] text-6xl mb-4 opacity-40" />
              <p className="text-lg">No hay productos disponibles</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="bg-white border border-slate-200 hover:border-teal-400 rounded-2xl overflow-hidden transition-all duration-300 group hover:shadow-xl hover:shadow-teal-100/60"
                >
                  {/* Imagen */}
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
                        <span className="icon-[ph--package] text-6xl text-slate-400" />
                      </div>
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
          )}

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border border-slate-300 hover:border-teal-400 text-slate-500 hover:text-teal-700 bg-white hover:bg-teal-50 px-8 py-3 rounded-full font-medium tracking-wide transition-all duration-200"
            >
              Ver toda la colección
              <span className="icon-[ph--arrow-right] text-base" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Call to Action ───────────────────────────────── */}
      <section className="border-t border-slate-200 py-20 bg-teal-600">
        <div className="container mx-auto px-6 text-center max-w-2xl mx-auto">
          <p className="text-[10px] text-teal-200 uppercase tracking-[0.4em] font-medium mb-3">
            Únete
          </p>
          <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">
            ¿Listo para comprar?
          </h2>
          <p className="text-teal-100 mb-8 leading-relaxed">
            Registrate y reservá tu pedido con envío a toda Argentina
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/auth/sign-up"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-teal-700 py-3 px-8 rounded-full font-semibold tracking-wide transition-all duration-200 shadow-sm"
            >
              <span className="icon-[ph--user-plus] text-lg" />
              Crear Cuenta
            </Link>
            <Link
              href="/auth/sign-in"
              className="inline-flex items-center justify-center gap-2 border border-teal-400 hover:border-white text-teal-100 hover:text-white py-3 px-8 rounded-full font-semibold tracking-wide transition-all duration-200"
            >
              <span className="icon-[ph--sign-in] text-lg" />
              Iniciar Sesión
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
