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

/* c8 ignore start */
/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Order management
 */
/* c8 ignore stop */

const getAllOrders = async (ctx: KoaContext<OrderWithDetails[]>) => {
  const orders = await orderService.getAll();
  ctx.body = orders;
  ctx.status = 200;
};
getAllOrders.validationScheme = null;

/* c8 ignore start */
/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Get all orders
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: A list of orders
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 */
/* c8 ignore stop */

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

/* c8 ignore start */
/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Get orders for a user
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: A list of orders for the user
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 */
/* c8 ignore stop */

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

/* c8 ignore start */
/**
 * @swagger
 * /api/orders/seller/{id}:
 *   get:
 *     summary: Get orders for a seller
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: A list of orders for the seller
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 */
/* c8 ignore stop */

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

/* c8 ignore start */
/**
 * @swagger
 * /api/orders:
 *   post:
 *     summary: Place an order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [products]
 *             properties:
 *               products:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required: [id, amount]
 *                   properties:
 *                     id: { type: integer, format: int32 }
 *                     amount: { type: integer, format: int32 }
 *     responses:
 *       201:
 *         description: Order placed
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */
/* c8 ignore stop */

const deleteOrder = async (ctx: KoaContext<void, IdParams>) => {
  await orderService.deleteById(Number(ctx.params.id));
  ctx.status = 204;
};
deleteOrder.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
};

/* c8 ignore start */
/**
 * @swagger
 * /api/orders/{id}:
 *   delete:
 *     summary: Delete an order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       204:
 *         description: Order deleted
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 */
/* c8 ignore stop */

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

/* c8 ignore start */
/**
 * @swagger
 * /api/orders/{id}:
 *   put:
 *     summary: Update order status
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status: { type: string, enum: [Processing, Shipped, Delivered, Cancelled] }
 *               trackAndTraceCode: { type: string }
 *     responses:
 *       204:
 *         description: Order updated
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */
/* c8 ignore stop */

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
    validate(updateOrderStatus.validationScheme),
    async (ctx, next) => {
      const { userId, roles } = ctx.state.session;
      const isAdminUser = roles.includes(Role.ADMIN);
      if (isAdminUser) return next();
      // Non-admin: must be seller of at least one product in the order
      const orderId = Number(ctx.params.id);
      const allowed = await orderService.isSellerOfOrder(orderId, userId);
      if (!allowed) {
        return ctx.throw(403, 'You are not allowed to update this order', { code: 'FORBIDDEN' });
      }
      return next();
    },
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
