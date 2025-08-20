/* User seed data */

import { PrismaClient } from '@prisma/client';

export async function seedUsers(prisma: PrismaClient) {
  await prisma.user.createMany({
    data: [
      { username: 'user1', password: 'hashedPassword1', email: 'user1@example.com' },
      { username: 'user2', password: 'hashedPassword2', email: 'user2@example.com' }
    ]
  });
}