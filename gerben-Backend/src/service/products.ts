// src/service/products.ts
import { prisma } from '../data'; 
import type { Product } from '@prisma/client';
import type { ProductUpdateInput } from '../types/products';
import type { ProductWithDetails } from '../types/products';
import handleDBError from './_handleDBError';
import * as userService from './users';
import * as categoryService from './categories';
import ServiceError from '../core/serviceError';
// get functions 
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
    throw ServiceError.notFound('No product with this id exists');
  }

  return product;
};

export const getByIds = async (ids: number[]): Promise<ProductWithDetails[]> => {
  return prisma.product.findMany({
    where: {
      id: {
        in: ids,
      },
    },
    select: PRODUCT_SELECT,
  });
};

// update functions

export const updateById = async (id: number, changes: ProductUpdateInput): Promise<Product> => {
  const updatedChanges = {
    ...changes,
  } as any;

  return prisma.product.update({
    where: {
      id: id,
    },
    data: updatedChanges,
  });
};

// delete functions

export const deleteById = async (id: number) => {
  try {
    
    await prisma.product.delete({
      where: {
        id: id,
      },
    });
  } catch (error) {
    handleDBError(error);
  }
};

// create functions
export const create = async (product: Product): Promise<Product> => {
  try {
    await userService.checkUserExists(product.user_id);
    await categoryService.checkCategoryExists(product.category_id);
    const createdProduct = await prisma.product.create({
      data: {
        // id is optional
        ...(product.id && { id: product.id }),
        name: product.name,
        description: product.description,
        price: product.price,
        imgUrl: product.imgUrl,
        category_id: product.category_id,
        user_id: product.user_id,
        unitsInStock: product.unitsInStock,
      },
    });
    return createdProduct;
  } catch (error) {
    throw handleDBError(error);
  }
};

export const checkProductExists = async (id: number) => {
  const count = await prisma.product.count({
    where: {
      id,
    },
  });

  if (count === 0) {
    throw ServiceError.notFound('Product with this id does not exist');
  }
};
