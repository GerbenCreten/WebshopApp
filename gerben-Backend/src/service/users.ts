import type { User} from '@prisma/client';
import { prisma } from '../data';
import ServiceError from '../core/serviceError'; 
import handleDBError from './_handleDBError';
import type { PublicUser, UserCreateInput } from '../types/users'; 
import { hashPassword, verifyPassword } from '../core/password';
import { generateJWT } from '../core/jwt';

//login 
export const login = async (
  email: string,
  password: string,
): Promise<string> => {
  const user = await prisma.user.findUnique({ where: { email } }); 

  if (!user) {
    // DO NOT expose we don't know the user
    throw ServiceError.unauthorized(
      'The given email and password do not match',
    );
  }

  const passwordValid = await verifyPassword(password, user.password_hash);

  if (!passwordValid) {
    // DO NOT expose we know the user but an invalid password was given
    throw ServiceError.unauthorized(
      'The given email and password do not match',
    );
  }

  return await generateJWT(user); 
};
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
    const passwordHash = await hashPassword(password); 

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password_hash: passwordHash,
        roles: ['user'],
        huisnummer,
        straat,
        postcode,
        stad,
        land,
      },
    });
    if (!user) {
      throw ServiceError.internalServerError(
        'An unexpected error occured when creating the user',
      );
    }
    return generateJWT(user); 
  } catch (error) {
    throw handleDBError(error);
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
