import type { GerbenBackendAppContext, GerbenBackendAppState, KoaContext, KoaRouter } from '../types/koa';
import Router from '@koa/router';
import { makeRequireRole, requireAuthentication } from '../core/auth';
import validate from '../core/validation';
import Role from '../core/roles'; 
import * as orderService from '../service/order';
import type { GetOrderByUserRequest, OrderWithDetails } from '../types/order';
import Joi from 'joi';
import { checkUserId } from './user';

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

  parent.use(router.routes())
    .use(router.allowedMethods());
};
