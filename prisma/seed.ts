import { Prisma, PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const allCategories: Prisma.CategoryCreateInput[] = [
  { name: "AMBOS DAMA", slug: "ambo-dama" },
  { name: "AMBOS CABALLERO", slug: "ambos-caballero" },
  { name: "CHAQUETAS", slug: "chaquetas" },
  { name: "CASACAS", slug: "casacas" },
  { name: "PANTALONES", slug: "pantalones" },
  { name: "COFIAS", slug: "cofias" },
  { name: "GUARDAPOLVO", slug: "guardapolvo" },
  { name: "PONCHITOS", slug: "ponchitos" },
];

const getProducts = (
  categoryMap: Record<string, number>
): Prisma.ProductCreateInput[] => [
  // ── AMBOS DAMA ──────────────────────────────────────────────────────────
  {
    name: "Ambo Dama Clásico",
    description: "Ambo dama de tela liviana, ideal para uso clínico diario.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["ambo-dama"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Ambo+Dama+Clasico",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "AMB-DAM-CLA-S-BL",
          price: 8500,
          stock: 20,
          options: { talle: "S", color: "Blanco" },
        },
        {
          sku: "AMB-DAM-CLA-M-AZ",
          price: 8500,
          stock: 15,
          options: { talle: "M", color: "Azul" },
        },
      ],
    },
  },
  {
    name: "Ambo Dama Premium",
    description: "Ambo dama antimanchas con corte moderno y mayor durabilidad.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["ambo-dama"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Ambo+Dama+Premium",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "AMB-DAM-PRE-L-RO",
          price: 11000,
          stock: 10,
          options: { talle: "L", color: "Rosa" },
        },
        {
          sku: "AMB-DAM-PRE-XL-VE",
          price: 11000,
          stock: 8,
          options: { talle: "XL", color: "Verde" },
        },
      ],
    },
  },

  // ── AMBOS CABALLERO ─────────────────────────────────────────────────────
  {
    name: "Ambo Caballero Clásico",
    description: "Ambo caballero de corte recto, cómodo para largas jornadas.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["ambos-caballero"] } },
    images: {
      create: [
        {
          url: "https://acdn-us.mitiendanube.com/stores/004/371/224/products/aero-1-7e5b89816d2a3235cf17150910224138-480-0.webp",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "AMB-CAB-CLA-M-BL",
          price: 9000,
          stock: 18,
          options: { talle: "M", color: "Blanco" },
        },
        {
          sku: "AMB-CAB-CLA-L-AZ",
          price: 9000,
          stock: 12,
          options: { talle: "L", color: "Azul" },
        },
      ],
    },
  },
  {
    name: "Ambo Caballero Sport",
    description: "Ambo caballero con cintura elástica y máxima comodidad.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["ambos-caballero"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Ambo+Caballero+Sport",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "AMB-CAB-SPO-XL-GR",
          price: 10500,
          stock: 9,
          options: { talle: "XL", color: "Gris" },
        },
        {
          sku: "AMB-CAB-SPO-S-VE",
          price: 10500,
          stock: 14,
          options: { talle: "S", color: "Verde" },
        },
      ],
    },
  },

  // ── CHAQUETAS ────────────────────────────────────────────────────────────
  {
    name: "Chaqueta Sanitaria Clásica",
    description: "Chaqueta sanitaria de manga larga con botones a presión.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["chaquetas"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Chaqueta+Clasica",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "CHA-CLA-M-BL",
          price: 7200,
          stock: 25,
          options: { talle: "M", color: "Blanco" },
        },
        {
          sku: "CHA-CLA-L-CE",
          price: 7200,
          stock: 20,
          options: { talle: "L", color: "Celeste" },
        },
      ],
    },
  },
  {
    name: "Chaqueta Quirúrgica Pro",
    description:
      "Chaqueta quirúrgica con bolsillos funcionales y tela resistente.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["chaquetas"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Chaqueta+Pro",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "CHA-PRO-S-VE",
          price: 9800,
          stock: 11,
          options: { talle: "S", color: "Verde" },
        },
        {
          sku: "CHA-PRO-XL-AZ",
          price: 9800,
          stock: 7,
          options: { talle: "XL", color: "Azul" },
        },
      ],
    },
  },

  // ── CASACAS ──────────────────────────────────────────────────────────────
  {
    name: "Casaca Impermeable Básica",
    description:
      "Casaca impermeable liviana, ideal para ambientes quirúrgicos.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["casacas"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Casaca+Basica",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "CAS-BAS-M-BL",
          price: 12000,
          stock: 15,
          options: { talle: "M", color: "Blanco" },
        },
        {
          sku: "CAS-BAS-L-AZ",
          price: 12000,
          stock: 10,
          options: { talle: "L", color: "Azul" },
        },
      ],
    },
  },
  {
    name: "Casaca Térmica Pro",
    description:
      "Casaca con relleno térmico para ambientes de baja temperatura.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["casacas"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Casaca+Termica",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "CAS-TER-S-NE",
          price: 15500,
          stock: 8,
          options: { talle: "S", color: "Negro" },
        },
        {
          sku: "CAS-TER-XL-GR",
          price: 15500,
          stock: 6,
          options: { talle: "XL", color: "Gris" },
        },
      ],
    },
  },

  // ── PANTALONES ───────────────────────────────────────────────────────────
  {
    name: "Pantalón Sanitario Clásico",
    description: "Pantalón con cintura elástica y bolsillos laterales.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["pantalones"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Pantalon+Clasico",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "PAN-CLA-M-BL",
          price: 5500,
          stock: 30,
          options: { talle: "M", color: "Blanco" },
        },
        {
          sku: "PAN-CLA-L-CE",
          price: 5500,
          stock: 22,
          options: { talle: "L", color: "Celeste" },
        },
      ],
    },
  },
  {
    name: "Pantalón Cargo Médico",
    description: "Pantalón con múltiples bolsillos para material médico.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["pantalones"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Pantalon+Cargo",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "PAN-CAR-S-AZ",
          price: 6800,
          stock: 18,
          options: { talle: "S", color: "Azul" },
        },
        {
          sku: "PAN-CAR-XL-VE",
          price: 6800,
          stock: 12,
          options: { talle: "XL", color: "Verde" },
        },
      ],
    },
  },

  // ── COFIAS ───────────────────────────────────────────────────────────────
  {
    name: "Cofia Descartable Pack x10",
    description: "Cofia descartable de tela no tejida, talle único.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["cofias"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Cofia+Descartable",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "COF-DES-U-BL",
          price: 1200,
          stock: 100,
          options: { talle: "Único", color: "Blanco" },
        },
        {
          sku: "COF-DES-U-AZ",
          price: 1200,
          stock: 80,
          options: { talle: "Único", color: "Azul" },
        },
      ],
    },
  },
  {
    name: "Cofia Reutilizable Bordada",
    description: "Cofia de tela reutilizable con elástico ajustable.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["cofias"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Cofia+Reutilizable",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "COF-REU-U-CE",
          price: 2500,
          stock: 40,
          options: { talle: "Único", color: "Celeste" },
        },
        {
          sku: "COF-REU-U-RO",
          price: 2500,
          stock: 35,
          options: { talle: "Único", color: "Rosa" },
        },
      ],
    },
  },

  // ── GUARDAPOLVO ──────────────────────────────────────────────────────────
  {
    name: "Guardapolvo Clásico",
    description:
      "Guardapolvo tradicional de manga larga con botones frontales.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["guardapolvo"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Guardapolvo+Clasico",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "GUA-CLA-M-BL",
          price: 9500,
          stock: 20,
          options: { talle: "M", color: "Blanco" },
        },
        {
          sku: "GUA-CLA-L-BL",
          price: 9500,
          stock: 15,
          options: { talle: "L", color: "Blanco" },
        },
      ],
    },
  },
  {
    name: "Guardapolvo Médico Premium",
    description: "Guardapolvo con bolsillos superiores y tela antiestática.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["guardapolvo"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Guardapolvo+Premium",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "GUA-PRE-S-CE",
          price: 13000,
          stock: 10,
          options: { talle: "S", color: "Celeste" },
        },
        {
          sku: "GUA-PRE-XL-AZ",
          price: 13000,
          stock: 7,
          options: { talle: "XL", color: "Azul" },
        },
      ],
    },
  },

  // ── PONCHITOS ────────────────────────────────────────────────────────────
  {
    name: "Ponchito Neonatal Básico",
    description: "Ponchito de algodón suave para recién nacidos.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["ponchitos"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Ponchito+Basico",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "PON-BAS-RN-BL",
          price: 3200,
          stock: 50,
          options: { talle: "RN", color: "Blanco" },
        },
        {
          sku: "PON-BAS-RN-AZ",
          price: 3200,
          stock: 45,
          options: { talle: "RN", color: "Azul" },
        },
      ],
    },
  },
  {
    name: "Ponchito Neonatal Estampado",
    description: "Ponchito con estampados infantiles, 100% algodón.",
    status: "ACTIVE",
    optionNames: ["talle", "color"],
    category: { connect: { id: categoryMap["ponchitos"] } },
    images: {
      create: [
        {
          url: "https://placehold.co/600x400?text=Ponchito+Estampado",
          isPrimary: true,
        },
      ],
    },
    productVariants: {
      create: [
        {
          sku: "PON-EST-RN-RO",
          price: 4000,
          stock: 35,
          options: { talle: "RN", color: "Rosa" },
        },
        {
          sku: "PON-EST-RN-VE",
          price: 4000,
          stock: 30,
          options: { talle: "RN", color: "Verde" },
        },
      ],
    },
  },
];

async function main() {
  console.log("🌱 Iniciando el seed...");
  console.log("🧹 Limpiando tablas antiguas...");

  console.log("📁 Creando categorías...");
  const categoryMap: Record<string, number> = {};
  for (const data of allCategories) {
    const category = await prisma.category.create({ data });
    categoryMap[category.slug] = category.id;
  }

  const newProducts = getProducts(categoryMap);

  console.log("📦 Insertando productos, opciones y variantes...");
  for (const data of newProducts) {
    await prisma.product.create({ data });
  }

  console.log("✅ Seed completado con éxito. Variantes y SKUs generados.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
