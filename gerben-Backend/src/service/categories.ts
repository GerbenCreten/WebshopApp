import { prisma } from '../data';
export const getAll = async () => {
  const products = await prisma.product.findMany();
  return products;
};

export const getById = async (id: number) => {
  const product = await prisma.product.findUnique({
    where: {
      productID: id,
    },
  });

  if (!product) {
    throw new Error('No product with this id exists');
  }

  return product;
};
export const getProductsByCategoryID = async (categoryId: number) => {
  const products = await prisma.product.findMany({
    where: {
      categoryID: categoryId,
    },
  });

  if (!products || products.length === 0) {
    throw new Error('No products with this category id exists');
  }

  return products;
};
