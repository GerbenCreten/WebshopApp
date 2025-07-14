import { prisma } from '../data';
import type { SellerApplication, CreateSellerApplicationRequest } from '../types/sellerApplications';
import handleDBError from './_handleDBError';

const SELLER_APPLICATION_SELECT = {
  id: true,
  message: true,
  createdAt: true,
  user: {
    select: {
      id: true,
      name: true,
      email: true,
    },
  },
};

export const getAll = async (): Promise<SellerApplication[]> => {
  const applications = await prisma.sellerApplication.findMany({
    select: SELLER_APPLICATION_SELECT,
    orderBy: { createdAt: 'desc' },
  });
  // Convert createdAt to string for type compatibility
  return applications.map((app) => ({ ...app, createdAt: app.createdAt.toISOString() }));
};

export const create = async (userId: number, data: CreateSellerApplicationRequest): Promise<SellerApplication> => {
  try {
    const application = await prisma.sellerApplication.create({
      data: {
        user_id: userId,
        message: data.message,
      },
      select: SELLER_APPLICATION_SELECT,
    });
    return { ...application, createdAt: application.createdAt.toISOString() };
  } catch (error) {
    throw handleDBError(error);
  }
};

const approveApplication = async (userId: number, appId: number) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (user) {
    const roles = user.roles ? (JSON.parse(user.roles as string) as string[]) : [];
    if (!roles.includes('seller')) {
      await prisma.user.update({
        where: { id: userId },
        data: { roles: JSON.stringify([...roles, 'seller']) },
      });
    }
  }
  await prisma.sellerApplication.delete({ where: { id: appId } });
};

const denyApplication = async (appId: number) => {
  await prisma.sellerApplication.delete({ where: { id: appId } });
};

export { approveApplication, denyApplication };
