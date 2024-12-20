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

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Order management and retrieval
 */

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Get all orders
 *     tags:
 *       - Orders
 *     responses:
 *       200:
 *         description: A list of orders
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Order'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 */

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Get order by ID
 *     tags:
 *       - Orders
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: An order object
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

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
const getOrdersById = async (ctx: KoaContext<GetOrderByUserRequest, IdParams>) => {
  ctx.status = 200;
  ctx.body = await orderService.getById(Number(ctx.params.id));
};
getOrdersById.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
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

const placeOrder = async (ctx: KoaContext<OrderWithDetails>) => { 
  const orderData = ctx.request.body as { productIds: number[] };
  const order = await orderService.placeOrder(orderData, ctx.state.session.userId);
  ctx.body = order;
  ctx.status = 201;
};
placeOrder.validationScheme = {
  body: {
    productIds: Joi.array().items(Joi.number().integer().positive()).min(1).required(),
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
  router.get('/admin/:id',
    requireAuthentication,
    requireAdmin,
    validate(getOrdersById.validationScheme),
    getOrdersById,
  );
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
