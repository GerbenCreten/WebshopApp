// import { PRODUCT_DATA } from '../data/mock_data';
import { prisma } from '../data'; 
import { getLogger } from '../core/logging';
import type { Product } from '@prisma/client';
import type { ProductUpdateInput } from '../types/products';

// get functions 
const PRODUCT_SELECT= {
  id: true,
  name: true,
  description: true,
  price: true,
  imgUrl: true,
  category: {
    select: {
      id: true,
      categoryName: true,
      description: true,
    },
  },
  seller: {
    select: {
      id: true,
      firstName: true,
      email: true,
      role: true,
    },
  },
};

export const getAll = async (): Promise<Product[]> => {
  const products = await prisma.product.findMany({
    select: PRODUCT_SELECT,
  });

  return products.map((product) => ({
    ...product,
    category_id: product.category.id,
    seller_id: product.seller.id,
  }));
};

export const getById = async (id: number): Promise<Product> => {
  const product = await prisma.product.findUnique({
    where: {
      id,
    },
    select: PRODUCT_SELECT,
  });

  if (!product) {
    throw new Error('No place with this id exists');
  }

  return {
    ...product,
    category_id: product.category.id,
    seller_id: product.seller.id,
  };
};

// update functions

export const updateById = async (id: number, changes: ProductUpdateInput): Promise<Product> => {
  const updatedChanges = {
    ...changes,
    imgUrl: changes.imgUrl ?? undefined, // Ensure imgUrl is either a string or undefined
  } as any; // Type assertion to bypass type incompatibility

  return prisma.product.update({
    where: {
      id: id,
    },
    data: updatedChanges,
  });
};

// delete functions

export const deleteById = async (id: number) => {
  return prisma.product.delete({
    where: {
      id: id,
    },
  });
};

// create functions

export const create = async (product: Product): Promise<Product> => {
  return prisma.product.create({
    data: product,
  });
};
