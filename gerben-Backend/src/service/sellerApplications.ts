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
