/* Product seed data */

import { PrismaClient } from '@prisma/client';

export async function seedBeaches(prisma: PrismaClient) {
  await prisma.beach.createMany({
    data: [
      { name: 'Sunny Beach', location: { type: 'Point', coordinates: [40.7128, -74.0060] }, description: 'Beautiful sunny beach with golden sands.' },
      { name: 'Paradise Beach', location: { type: 'Point', coordinates: [34.0522, -118.2437] }, description: 'Tropical paradise with crystal clear waters.' }
    ]
  });
}