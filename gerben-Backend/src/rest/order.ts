import type { GerbenBackendAppContext, GerbenBackendAppState, KoaContext, KoaRouter } from '../types/koa';
import Router from '@koa/router';
import { makeRequireRole, requireAuthentication } from '../core/auth';
import validate from '../core/validation';
import Role from '../core/roles'; 
import * as orderService from '../service/order';
import type { GetOrderByUserRequest, OrderWithDetails, updateOrderRequest } from '../types/order';
import Joi from 'joi';
import { checkUserId } from './user';
import type { IdParams } from '../types/common';
import ServiceError from '../core/serviceError';

const getAllOrders = async (ctx: KoaContext<OrderWithDetails[]>) => {
  const orders = await orderService.getAll();
  ctx.body = orders;
  ctx.status = 200;
};
getAllOrders.validationScheme = null;

const getOrderByUserId = async (ctx: KoaContext<OrderWithDetails[], GetOrderByUserRequest>) => {
  const orders = await orderService.getOrdersByUserId(
    ctx.params.id === 'me' ? ctx.state.session.userId:ctx.params.id);
  ctx.body = orders;
  ctx.status = 200;
};
getOrderByUserId.validationScheme = {
  params: {
    id: Joi.alternatives().try(
      Joi.number().integer().positive(),
      Joi.string().valid('me'),
    ),
  },
};

const getOrdersBySellerId = async (ctx: KoaContext<OrderWithDetails[], GetOrderByUserRequest>) => {
  const orders = await orderService.getOrdersBySellerId(
    ctx.params.id === 'me' ? ctx.state.session.userId:ctx.params.id);
  ctx.body = orders;
  ctx.status = 200;
};
getOrdersBySellerId.validationScheme = {
  params: {
    id: Joi.alternatives().try(
      Joi.number().integer().positive(),
      Joi.string().valid('me'),
    ),
  },
};

const placeOrder = async (ctx: KoaContext) => { 
  try {
    const { products } = ctx.request.body as { products: { id: number; amount: number }[] };
    const order = await orderService.placeOrder({ products }, ctx.state.session.userId);
    ctx.body = order;
    ctx.status = 201;
  } catch (error) {
    if (error instanceof ServiceError) {
      ctx.status = error.code === 'BAD_REQUEST' ? 400 : 500;
      ctx.body = { message: error.message, code: error.code };
    } else if (error instanceof Error) {
      ctx.status = 500;
      ctx.body = { message: error.message };
    } else {
      ctx.status = 500;
      ctx.body = { message: 'Internal server error' };
    }
  }
};

placeOrder.validationScheme = {
  body: {
    products: Joi.array()
      .items(
        Joi.object({
          id: Joi.number().integer().positive().required(),
          amount: Joi.number().integer().positive().required(),
        }),
      )
      .min(1)
      .required(),
  },
};
const deleteOrder = async (ctx: KoaContext<void, IdParams>) => {
  await orderService.deleteById(Number(ctx.params.id));
  ctx.status = 204;
};
deleteOrder.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
};
const updateOrderStatus = async (ctx: KoaContext<OrderWithDetails, IdParams, updateOrderRequest>) => {
  const { status, trackAndTraceCode } = ctx.request.body;
  await orderService.updateOrderStatus(Number(ctx.params.id), status, trackAndTraceCode);
  ctx.status = 204;
};
updateOrderStatus.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
  body: {
    status: Joi.string().valid('Processing', 'Shipped', 'Delivered', 'Cancelled').optional(),
    trackAndTraceCode: Joi.string().max(255).optional(),
  },
};

// const updateOrderProductStatus = async (ctx: KoaContext<OrderWithDetails, IdParams, updateOrderRequest>) => {
//   const { status, trackAndTraceCode } = ctx.request.body;
//   await orderService.updateOrderProductStatus(Number(ctx.params.id), status, trackAndTraceCode);
//   ctx.status = 204;
// }
export default (parent: KoaRouter) => {
  const requireAdmin = makeRequireRole(Role.ADMIN);
  const router = new Router<GerbenBackendAppState, GerbenBackendAppContext>({
    prefix: '/orders',
  });
  router.get('/', 
    requireAuthentication,
    requireAdmin,
    validate(getAllOrders.validationScheme),
    getAllOrders);
  router.get('/:id',
    requireAuthentication,
    validate(getOrderByUserId.validationScheme),
    checkUserId,
    getOrderByUserId);
  router.get('/seller/:id',
    requireAuthentication,
    validate(getOrdersBySellerId.validationScheme),
    checkUserId,
    getOrdersBySellerId);
  router.post('/',
    requireAuthentication,
    validate(placeOrder.validationScheme),
    placeOrder);
  router.delete('/:id',
    requireAuthentication,
    requireAdmin,
    validate(deleteOrder.validationScheme),
    deleteOrder);
  router.put('/:id',
    requireAuthentication,
    requireAdmin,
    validate(updateOrderStatus.validationScheme),
    updateOrderStatus);
  // router.put('/product/:id',
  //   requireAuthentication,
  //   requireSeller,
  //   validate(updateOrderStatus.validationScheme),
  //   updateOrderProductStatus,
  // );

  parent.use(router.routes())
    .use(router.allowedMethods());
};
