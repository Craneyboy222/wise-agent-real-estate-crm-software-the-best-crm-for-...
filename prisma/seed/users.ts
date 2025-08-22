/* User seed data */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedUsers() {
  await prisma.user.createMany({
    data: [
      { Name: 'Alice Johnson', Email: 'alice@example.com', PasswordHash: 'hashedpassword1' },
      { Name: 'Bob Smith', Email: 'bob@example.com', PasswordHash: 'hashedpassword2' }
    ]
  });
}