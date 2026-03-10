/*
  Warnings:

  - You are about to drop the column `colorSnapshot` on the `order_item` table. All the data in the column will be lost.
  - You are about to drop the column `sizeSnapshot` on the `order_item` table. All the data in the column will be lost.
  - You are about to drop the `product_option` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `product_option_value` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `variant_option_value` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[slug]` on the table `category` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `slug` to the `category` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shippingAddress` to the `order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `optionsSnapshot` to the `order_item` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "product_option" DROP CONSTRAINT "product_option_productId_fkey";

-- DropForeignKey
ALTER TABLE "product_option_value" DROP CONSTRAINT "product_option_value_optionId_fkey";

-- DropForeignKey
ALTER TABLE "variant_option_value" DROP CONSTRAINT "variant_option_value_optionValueId_fkey";

-- DropForeignKey
ALTER TABLE "variant_option_value" DROP CONSTRAINT "variant_option_value_variantId_fkey";

-- AlterTable
ALTER TABLE "category" ADD COLUMN     "slug" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "order" ADD COLUMN     "shippingAddress" JSONB NOT NULL;

-- AlterTable
ALTER TABLE "order_item" DROP COLUMN "colorSnapshot",
DROP COLUMN "sizeSnapshot",
ADD COLUMN     "optionsSnapshot" JSONB NOT NULL;

-- AlterTable
ALTER TABLE "product" ADD COLUMN     "optionNames" TEXT[];

-- AlterTable
ALTER TABLE "product_variant" ADD COLUMN     "options" JSONB NOT NULL DEFAULT '{}';

-- DropTable
DROP TABLE "product_option";

-- DropTable
DROP TABLE "product_option_value";

-- DropTable
DROP TABLE "variant_option_value";

-- CreateTable
CREATE TABLE "address" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "addressLine1" TEXT NOT NULL,
    "addressLine2" TEXT,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "postalCode" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "phone" TEXT,
    "isDefault" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "address_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "category_slug_key" ON "category"("slug");

-- CreateIndex
CREATE INDEX "category_parentId_idx" ON "category"("parentId");

-- CreateIndex
CREATE INDEX "product_name_idx" ON "product"("name");

-- CreateIndex
CREATE INDEX "product_status_idx" ON "product"("status");

-- AddForeignKey
ALTER TABLE "address" ADD CONSTRAINT "address_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order" ADD CONSTRAINT "order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
