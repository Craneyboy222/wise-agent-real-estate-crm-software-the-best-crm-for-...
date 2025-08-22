/* Tasks seed data */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedTasks() {
  const users = await prisma.user.findMany();
  await prisma.task.createMany({
    data: [
      { UserID: users[0].UserID, Title: 'Follow up with Charlie', DueDate: new Date(), Status: 'Pending' },
      { UserID: users[1].UserID, Title: 'Prepare presentation', DueDate: new Date(), Status: 'Completed' }
    ]
  });
}