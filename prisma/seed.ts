import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with Wise Agent: Real Estate CRM Software | The Best CRM for ...", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
