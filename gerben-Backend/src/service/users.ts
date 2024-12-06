import type { User} from '@prisma/client';
import { prisma } from '../data';
import ServiceError from '../core/serviceError'; // 👈 1
import handleDBError from './_handleDBError';

export const getAll = async (): Promise<User[]> => {
  const user = await prisma.user.findMany();
  return user;
};

export const getById = async (id: number): Promise<User> => {
  const user = await prisma.user.findUnique({
    where: {
      id: id,
    },
  });
  
  if (!user) {
    throw ServiceError.notFound('No user with this id exists');
  }
  
  return user;
};
export const checkUserExists = async (id: number) => {
  const count = await prisma.user.count({
    where: {
      id,
    },
  });
    
  if (count === 0) {
    throw ServiceError.notFound('No user with this id exists');
  }
};
export const deleteById = async (id: number): Promise<void> => {
  try {
    await prisma.user.delete({
      where: {
        id,
      },
    });
  } catch (error) {
    throw handleDBError(error);
  }
};
