import { prisma } from '../data';
import type { OrderWithDetails } from '../types/order';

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
      product: true,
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
