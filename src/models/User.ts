import prisma from '../lib/database';

export const createUser = async (name: string, email: string, passwordHash: string) => {
  return await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
    },
  });
};

export const getUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};