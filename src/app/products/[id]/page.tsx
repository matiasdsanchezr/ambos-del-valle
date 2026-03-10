import { VariantSelector } from "@/app/products/[id]/_components/variant-selector";
import { getProduct } from "@/lib/services/product";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

const ProductDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const product = await getProduct(Number(id));

  if (!product) redirect("/products");

  const primaryImage =
    product.images.find((img) => img.isPrimary) ?? product.images[0];

  const totalStock = product.productVariants
    .filter((v) => v.isActive)
    .reduce((acc, v) => acc + v.stock, 0);

  return (
    <main className="flex-1 bg-bg-primary dark:bg-dark-bg-primary min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link
            href="/products"
            className="text-sm text-blue-600 hover:underline"
          >
            ← Volver a productos
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Imagen */}
          <div className="bg-bg-secondary dark:bg-dark-bg-secondary rounded-lg shadow-lg p-4 flex items-center justify-center relative aspect-square">
            {primaryImage ? (
              <Image
                src={primaryImage.url}
                alt={primaryImage.altText ?? product.name}
                fill
                className="object-contain p-4"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <div className="text-6xl">📦</div>
            )}
            {totalStock < 10 && totalStock > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold z-10">
                Últimas unidades
              </span>
            )}
            {totalStock === 0 && (
              <span className="absolute top-4 left-4 bg-gray-500 text-white text-xs px-2 py-1 rounded-full font-semibold z-10">
                Agotado
              </span>
            )}
          </div>

          {/* Detalles */}
          <div className="flex flex-col gap-4">
            {product.category && (
              <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold uppercase">
                {product.category.name}
              </span>
            )}
            <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
              {product.description}
            </p>

            {/* Selector de variantes (Client Component) */}
            <VariantSelector
              variants={product.productVariants}
              optionNames={product.optionNames}
            />

            {/* {matchedVariant && <AddToCart variantId={matchedVariant.id} stock={matchedVariant.stock} />} */}

            <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
              <span>ID: {product.id}</span>
              <span>·</span>
              <span>
                Publicado:{" "}
                {new Date(product.createdAt).toLocaleDateString("es-AR")}
              </span>
              <span>·</span>
              <span
                className={
                  product.status === "ACTIVE"
                    ? "text-green-500"
                    : "text-gray-400"
                }
              >
                {product.status.toLowerCase()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetailPage;
