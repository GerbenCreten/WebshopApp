import { getLogger } from '../core/logging';
import ServiceError from '../core/serviceError';
import { prisma } from '../data';
// import user from '../rest/user';
import type { OrderWithDetails } from '../types/order';
import handleDBError from './_handleDBError';
import { checkProductExists } from './products';

const ORDER_SELECT = {
  id: true,
  status: true,
  trackAndTraceCode: true,
  user: {
    select: {
      id: true,
      name: true,
      straat: true,
      huisnummer: true,
      postcode: true,
      stad: true,
      land: true,
    },
  },
  orderProducts: {
    select: {
      product: {
        select: {
          id: true,
          name: true,
          price: true,
          description: true,
          user: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
      amount: true,
    },
  },
};

export const getAll = async (): Promise<OrderWithDetails[]> => {
  const orders = await prisma.order.findMany({
    select: ORDER_SELECT,
  });

  return orders.map((order) => ({
    ...order,
    products: order.orderProducts.map((op) => op.product),
  }));
};
export const getOrdersByUserId = async (userId: number): Promise<OrderWithDetails[]> => {
  const orders = await prisma.order.findMany({
    where: {
      user_id: userId,
    },
    select: ORDER_SELECT,
  });
    
  return orders.map((order) => ({
    ...order,
    products: order.orderProducts.map((op) => op.product),
  }));
};
export const getOrdersBySellerId = async (sellerId: number): Promise<OrderWithDetails[]> => {
  const orders = await prisma.order.findMany({
    where: {
      orderProducts: {
        some: {
          product: {
            user_id: sellerId,
          },
        },
      },
    },
    select: ORDER_SELECT,
  });

  return orders.map((order) => ({
    ...order,
    products: order.orderProducts.map((op) => op.product),
  }));
};
export const checkOrderExists = async (id: number): Promise<void> => {
  const order = await prisma.order.findUnique({
    where: {
      id,
    },
  });

  if (!order) {
    throw ServiceError.notFound('No order with this id exists');
  }
};

export const placeOrder = async (order: { products: { id: number; amount: number }[] },
  userId: number): Promise<OrderWithDetails> => {
  await Promise.all(order.products.map((product) => checkProductExists(product.id)));
  getLogger().info('userId', JSON.stringify(userId));

  // Fetch all products in the order with their current stock
  const productIds = order.products.map((p) => p.id);
  const productsInDb = await prisma.product.findMany({
    where: { id: { in: productIds } },
    select: { id: true, unitsInStock: true },
  });

  // Check stock for each product
  for (const item of order.products) {
    const dbProduct = productsInDb.find((p) => p.id === item.id);
    if (!dbProduct) {
      throw ServiceError.notFound(`Product with id ${item.id} not found`);
    }
    if (dbProduct.unitsInStock < item.amount) {
      throw ServiceError.badRequest(`Not enough stock for product ${item.id}`);
    }
  }

  // Subtract stock for each product
  await Promise.all(order.products.map(async (item) => {
    await prisma.product.update({
      where: { id: item.id },
      data: { unitsInStock: { decrement: item.amount } },
    });
  }));

  const orderProducts = order.products.map((product) => ({
    amount: product.amount,
    product: {
      connect: {
        id: product.id,
      },
    },
  }));

  const newOrder = await prisma.order.create({
    data: {
      status: 'Processing',
      user_id: userId,
      trackAndTraceCode: 'fakecode',
      order_date: new Date(),
      orderProducts: {
        create: orderProducts,
      },
    },
    select: ORDER_SELECT,
  });

  return {
    ...newOrder,
    products: newOrder.orderProducts.map((op) => op.product),
  };
};
export const deleteById = async (id: number): Promise<void> => {
  try{
    await prisma.order.delete({
      where: {
        id,
      },
    });
  } catch (error) {
    throw handleDBError(error);
  }
};

export const updateOrderStatus = async (id: number, status?: string, trackAndTraceCode?: string): Promise<void> => {
  try {
    const updateData: { status?: string; trackAndTraceCode?: string } = {};
    if (status) updateData.status = status;
    if (trackAndTraceCode) updateData.trackAndTraceCode = trackAndTraceCode;

    await prisma.order.update({
      where: { id },
      data: updateData,
    });
  } catch (error) {
    throw handleDBError(error);
  }
};

export const isSellerOfOrder = async (orderId: number, userId: number): Promise<boolean> => {
  // Check if the given user is the seller of at least one product in the order
  const count = await prisma.orderProduct.count({
    where: {
      order_id: orderId,
      product: { user_id: userId },
    },
  });
  return count > 0;
};
