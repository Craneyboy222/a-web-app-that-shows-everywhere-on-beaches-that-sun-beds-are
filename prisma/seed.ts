import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with a web app that shows everywhere on beaches that sun beds are available to rent", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
