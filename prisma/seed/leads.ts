/* Leads seed data */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedLeads() {
  const users = await prisma.user.findMany();
  const contacts = await prisma.contact.findMany();
  await prisma.lead.createMany({
    data: [
      { UserID: users[0].UserID, ContactID: contacts[0].ContactID, Status: 'New' },
      { UserID: users[1].UserID, ContactID: contacts[1].ContactID, Status: 'Qualified' }
    ]
  });
}