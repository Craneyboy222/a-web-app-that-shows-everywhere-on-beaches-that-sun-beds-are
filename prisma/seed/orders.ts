/* Order seed data */

import { PrismaClient } from '@prisma/client';

export async function seedSunBeds(prisma: PrismaClient) {
  const beaches = await prisma.beach.findMany();

  await prisma.sunBed.createMany({
    data: [
      { beach_id: beaches[0].id, availability: true, price: 20.00, amenities: { wifi: true, umbrella: true } },
      { beach_id: beaches[1].id, availability: true, price: 25.00, amenities: { wifi: false, umbrella: true } }
    ]
  });
}