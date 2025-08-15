import type { Category } from '@prisma/client';
import { prisma } from '../data';
import { getLogger } from '../core/logging';
import ServiceError from '../core/serviceError'; // 👈 1
import handleDBError from './_handleDBError';
import type { ProductWithDetails } from '../types/products';

const PRODUCT_SELECT = {
  id: true,
  name: true,
  description: true,
  price: true,
  imgUrl: true,
  unitsInStock: true,
  category: {
    select: {
      id: true,
      name: true,
    },
  },
  user: {
    select: {
      id: true,
      name: true,
    },
  },
};

export const getAll = async (): Promise<Category[]> => {
  const category = await prisma.category.findMany();
  return category;
};

export const getById = async (id: number): Promise<Category> => {
  const category = await prisma.category.findUnique({
    where: {
      id: id,
    },
  });

  if (!category) {
    throw ServiceError.notFound('No category with this id exists');
  }

  return category;
};
export const getProductsByCategoryID = async (id: number): Promise<ProductWithDetails[]> => {
  const products = await prisma.product.findMany({
    where: {
      category_id: id,
    },
    select: PRODUCT_SELECT,
  });

  if (!products || products.length === 0) {
    throw ServiceError.notFound('No products with this category id exists');
  }

  return products;
};
export const checkCategoryExists = async (id: number) => {
  const count = await prisma.category.count({
    where: {
      id,
    },
  });

  if (count === 0) {
    throw ServiceError.notFound('No category with this id exists');
  }
};
// create
export const create = async (category: Category): Promise<Category> => {
  try {
    getLogger().info('Creating category:', category);
    const createdCategory = await prisma.category.create({
      data: {
        ...(category.id && { id: category.id }),
        name: category.name,
        description: category.description,
        imgUrl: category.imgUrl,
      },
    });
    return createdCategory;
  } catch (error) {
    throw handleDBError(error);
  }
};
// update functions

export const updateById = async (
  id: number,
  changes: Category,
): Promise<Category> => {
  try {
    checkCategoryExists(id);
    return prisma.category.update({
      where: { 
        id: id,
      },
      data: changes,
    });
  } catch (error) {
    throw handleDBError(error);
  }
};

// delete functions

export const deleteById = async (id: number): Promise<void> => {
  try {
    await prisma.category.delete({
      where: {
        id: id,
      },
    });
  } catch (error) {
    throw handleDBError(error);
  }
};
