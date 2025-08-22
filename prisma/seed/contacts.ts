/* Contacts seed data */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedContacts() {
  const users = await prisma.user.findMany();
  await prisma.contact.createMany({
    data: [
      { UserID: users[0].UserID, Name: 'Charlie Brown', Email: 'charlie@contact.com', Phone: '1234567890' },
      { UserID: users[1].UserID, Name: 'Daisy Duck', Email: 'daisy@contact.com', Phone: '0987654321' }
    ]
  });
}