// src/service/products.ts
import { prisma } from '../data'; 
import type { Product } from '@prisma/client';
import type { ProductUpdateInput } from '../types/products';
import type { ProductWithDetails } from '../types/products';

// get functions 
const PRODUCT_SELECT = {
  id: true,
  name: true,
  description: true,
  price: true,
  imgUrl: true,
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

export const getAll = async (): Promise<ProductWithDetails[]> => {
  return prisma.product.findMany({
    select: PRODUCT_SELECT,
  });
};

export const getById = async (id: number): Promise<ProductWithDetails> => {
  const product = await prisma.product.findUnique({
    where: {
      id,
    },
    select: PRODUCT_SELECT,
  });

  if (!product) {
    throw new Error('No product with this id exists');
  }

  return product;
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
  try {
    return await prisma.product.create({
      data: product,
    });
  } catch (error) {
    console.error('Error creating product in database:', error);
    throw new Error('Failed to create product');
  }
};
