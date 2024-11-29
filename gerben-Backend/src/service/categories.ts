import type { Category, Product } from '@prisma/client';
import { prisma } from '../data';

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
    throw new Error('No category with this id exists');
  }

  return category;
};
export const getProductsByCategoryID = async (id: number): Promise<Product[]> => {
  const products = await prisma.product.findMany({
    where: {
      category_id: id,
    },
  });

  if (!products || products.length === 0) {
    throw new Error('No products with this category id exists');
  }

  return products;
};
// create
export const create = async (category: Category): Promise<Category> => {
  return prisma.category.create({
    data: category,
  });
};
// update functions

export const updateById = async (
  id: number,
  changes: Category): Promise<Category> => {
  return prisma.category.update({
    where: {
      id: id,
    },
    data: changes,
  });
};

// delete functions

export const deleteById = async (id: number): Promise<Category> => {
  return prisma.category.delete({
    where: {
      id: id,
    },
  });
};
