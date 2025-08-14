import type { User } from '@prisma/client';
import { prisma } from '../data';
import ServiceError from '../core/serviceError'; 
import handleDBError from './_handleDBError';
import type { PublicUser, PublicUserRoles, UserCreateInput, UserDetailed } from '../types/users'; 
import jwt from 'jsonwebtoken';
import { hashPassword, verifyPassword } from '../core/password';
import { generateJWT, verifyJWT } from '../core/jwt';
import type { SessionInfo } from '../types/auth';
import { getLogger } from '../core/logging';
import Role from '../core/roles';
import crypto from 'crypto';

// jwt verificatie
export const checkAndParseSession = async (
  authHeader?: string,
): Promise<SessionInfo> => {
  if (!authHeader) {
    throw ServiceError.unauthorized('You need to be signed in');
  }

  if (!authHeader.startsWith('Bearer ')) {
    throw ServiceError.unauthorized('Invalid authentication token');
  }

  const authToken = authHeader.substring(7);

  try {
    const { roles, sub } = await verifyJWT(authToken); 

    return {
      userId: Number(sub),
      roles,
    };
  } catch (error: any) {
    getLogger().error(error.message, { error });

    if (error instanceof jwt.TokenExpiredError) {
      throw ServiceError.unauthorized('The token has expired');
    } else if (error instanceof jwt.JsonWebTokenError) {
      throw ServiceError.unauthorized(
        `Invalid authentication token: ${error.message}`,
      );
    } else {
      throw ServiceError.unauthorized(error.message);
    }
  }
};

export const checkRole = (role: string, roles: string[]): void => {
  const hasPermission = roles.includes(role);
  getLogger().debug('Checking role', { role, roles, hasPermission });
  if (!hasPermission) {

    throw ServiceError.forbidden(
      'You are not allowed to view this part of the application with role' + roles,
    );
  }
};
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

export const loginWithGoogle = async (
  email: string,
  name?: string | null,
  profile?: {
    name?: string | null;
    huisnummer: number;
    straat: string;
    postcode: string;
    stad: string;
    land: string;
  },
): Promise<string> => {
  // Try to find the user by email
  let user = await prisma.user.findUnique({ where: { email } });

  if (user) {
    return await generateJWT(user);
  }

  // No existing user, require full profile
  if (
    !profile ||
    !profile.straat ||
    !profile.postcode ||
    !profile.stad ||
    !profile.land ||
    typeof profile.huisnummer !== 'number'
  ) {
    const err = ServiceError.conflict(
      'Additional profile information required to complete registration',
    );
    // @ts-expect-error attach details for error middleware
    err.details = {
      requiredFields: ['name', 'straat', 'huisnummer', 'postcode', 'stad', 'land'],
    };
    throw err;
  }

  const displayName = (profile.name ?? name ?? 'User').trim();

  // Create a dummy strong password since schema requires password_hash
  const dummyPassword = crypto.randomBytes(32).toString('hex');
  const passwordHash = await hashPassword(dummyPassword);

  try {
    user = await prisma.user.create({
      data: {
        email,
        name: displayName,
        password_hash: passwordHash,
        roles: JSON.stringify(['user']),
        huisnummer: profile.huisnummer,
        straat: profile.straat,
        postcode: profile.postcode,
        stad: profile.stad,
        land: profile.land,
      },
    });
    getLogger().info('Created new user via Google Sign-In (completed profile)', { email });
  } catch (error) {
    throw handleDBError(error);
  }

  return await generateJWT(user);
};

const makeExposedUser = ({ id, name, email }: User): PublicUser => ({
  id,
  name,
  email,
});
const makePrivateUser = ({ id, name, email, roles, huisnummer, straat, postcode, stad, land }: User): UserDetailed => ({
  id,
  name,
  email,
  roles,
  huisnummer,
  straat,
  postcode,
  stad,
  land,

});
const makeUserRoleList = ({ id, roles }: User): PublicUserRoles => ({
  id,
  roles,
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
}: UserCreateInput): Promise<string> => {
  try {
    const passwordHash = await hashPassword(password); 

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password_hash: passwordHash,
        roles: JSON.stringify(['user']),
        huisnummer,
        straat,
        postcode: postcode.toString(), // Ensure postcode is a string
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

export const getById = async (id: number): Promise<PublicUser> => {
  const user = await prisma.user.findUnique({
    where: {
      id: id,
    },
  });
  
  if (!user) {
    throw ServiceError.notFound('No user with this id exists');
  }
  
  return makeExposedUser(user);
};
export const getByIdComplex = async (id: number): Promise<UserDetailed> => {
  const user = await prisma.user.findUnique({
    where: {
      id: id,
    },
  });
  
  if (!user) {
    throw ServiceError.notFound('No user with this id exists');
  }
  
  return makePrivateUser(user);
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

export const checkProductOwner = async (userId: number, productId: number): Promise<void> => {
  const product = await prisma.product.findUnique({
    where: { id: productId },
  });

  if (!product) {
    throw ServiceError.notFound('No product with this id exists');
  }

  if (product.user_id !== userId) {
    throw ServiceError.forbidden('You are not allowed to modify this product');
  }
};

export const getUserRolesById = async (id: number): Promise<PublicUserRoles> => {
  const user = await prisma.user.findUnique({
    where: {
      id: id,
    },
  });
  
  if (!user) {
    throw ServiceError.notFound('No user with this id exists');
  }
  
  return makeUserRoleList(user);
};
export const addOrRemoveSeller = async (id: number): Promise<void> => {
  // get user
  const user = await prisma.user.findUnique({
    where: {
      id,
    },
  });

  if (!user) {
    throw ServiceError.notFound('No user with this id exists');
  }

  // Parse roles from JSON string
  const roles = user.roles ? (JSON.parse(user.roles as string) as (typeof Role)[keyof typeof Role][]) : [];

  // check if user is seller
  const isSeller = roles.includes(Role.SELLER);

  // add or remove seller role
  if (isSeller) {
    getLogger().info('Removing seller role from user', { id });
    await prisma.user.update({
      where: {
        id,
      },
      data: {
        roles: JSON.stringify(roles.filter((role) => role !== Role.SELLER)),
      },
    });
  } else {
    getLogger().info('Adding seller role to user', { id });
    await prisma.user.update({
      where: {
        id,
      },
      data: {
        roles: JSON.stringify([...new Set([...roles, Role.SELLER])]),
      },
    });
  }
};
