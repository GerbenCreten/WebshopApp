//src/service/order.ts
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
export const getById = async (id: number): Promise<OrderWithDetails> => {
  const order = await prisma.order.findUnique({
    where: {
      id,
    },
    select: ORDER_SELECT,
  });

  if (!order) {
    throw ServiceError.notFound('No order with this id exists');
  }

  return {
    ...order,
    products: order.orderProducts.map((op) => op.product),
  };
};
export const placeOrder = async (order: { productIds: number[] }, userId: number): Promise<OrderWithDetails> => { 
  await Promise.all(order.productIds.map((productId) => checkProductExists(productId)));

  const orderProducts = order.productIds.map((productId) => ({ 
    product: { 
      connect: { 
        id: productId, 
      }, 
    }, 
  })); 
 
  const newOrder = await prisma.order.create({ 
    data: { 
      status: 'Processing', 
      user_id: userId, // Make sure to pass the userId
      trackAndTraceCode: 'fakecode', // You might want to generate this dynamically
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
