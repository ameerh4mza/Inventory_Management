import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const demoUserId = "ad175fb3-5e84-4c27-b420-92cf9a7096e6";

  //create sample products for demo user
  await prisma.product.createMany({
    data: Array.from({ length: 25 }).map((_, i) => ({
      userId: demoUserId,
      name: `Sample Product ${i + 1}`,
      price: (Math.random() * 90).toFixed(2),
      quantity: Math.floor(Math.random() * 20),
      lowStockAt: 5,
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 10000000000)),
    })),
  });
  console.log({ message: "Seeding completed." });
  console.log({ message: "Created 25 sample products for demo user." });
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
