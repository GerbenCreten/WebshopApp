// import { PRODUCT_DATA } from '../data/mock_data';
import { prisma } from '../data'; 
import { getLogger } from '../core/logging';
import type { Product } from '@prisma/client';
import type { ProductUpdateInput } from '../types/products';

// get functions 

export const getAll = async (): Promise<Product[]> => {
  const logger = getLogger();
  logger.info('Getting all products');
  const products = await prisma.product.findMany();
  logger.info(`Found ${products.length} products`);
  return products;
};

export const getById = async (id: number): Promise<Product> => {
  const product = await prisma.product.findUnique({
    where: {
      productID: id,
    },
  });

  if (!product) {
    throw new Error('No place with this id exists');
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
      productID: id,
    },
    data: updatedChanges,
  });
};

// delete functions

export const deleteById = async (id: number) => {
  return prisma.product.delete({
    where: {
      productID: id,
    },
  });
};

// create functions

export const create = async (product: Product): Promise<Product> => {
  return prisma.product.create({
    data: product,
  });
};
