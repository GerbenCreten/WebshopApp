import type { GerbenBackendAppContext, GerbenBackendAppState, KoaContext, KoaRouter } from '../types/koa';
import Router from '@koa/router';
// import { getOrderWithDetails } from '../service/order';
import { makeRequireRole, requireAuthentication } from '../core/auth';
import validate from '../core/validation';
// import Joi from 'joi';
import Role from '../core/roles'; 
import * as orderService from '../service/order';
import type { OrderWithDetails } from '../types/order';

const getAllOrders = async (ctx: KoaContext<OrderWithDetails[]>) => {
  const orders = await orderService.getAll();
  ctx.body = orders;
  ctx.status = 200;
};
getAllOrders.validationScheme = null;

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

  parent.use(router.routes())
    .use(router.allowedMethods());
};
