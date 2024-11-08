// import { PRODUCT_DATA } from '../data/mock_data';
import { prisma } from '../data'; 
import { getLogger } from '../core/logging';

export const getAll = async () => {
  const logger = getLogger();
  logger.info('Getting all products');
  const products = await prisma.product.findMany();
  logger.info(`Found ${products.length} products`);
  return products;
};

export const getById = async (id: number) => {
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
