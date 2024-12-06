import type { User} from '@prisma/client';
import { prisma } from '../data';
import ServiceError from '../core/serviceError'; 
import handleDBError from './_handleDBError';
import type { PublicUser, UserCreateInput } from '../types/users'; 
import { hashPassword } from '../core/password';
const makeExposedUser = ({ id, name, email }: User): PublicUser => ({
  id,
  name,
  email,
});

export const register = async ({
  name,
  email, 
  password,
  huisnummer,
  straat,
  postcode,
  stad,
  land,
}: UserCreateInput): Promise<PublicUser> => {
  try {
    const passwordHash = await hashPassword(password); // 👈 3

    // 👇 3
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password_hash: passwordHash,
        roles: ['user'], // 👈 4
        huisnummer,
        straat,
        postcode,
        stad,
        land,
      },
    });

    return makeExposedUser(user); // 👈 5
  } catch (error) {
    throw handleDBError(error); // 👈 6
  }
};
// get functions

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
