import prisma from '../lib/database';

export const createUser = async (username: string, email: string, password: string) => {
  return await prisma.user.create({
    data: {
      username,
      email,
      password
    }
  });
};

export const findUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { email }
  });
};