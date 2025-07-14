import Router from '@koa/router';
import Joi from 'joi';
import { requireAuthentication, makeRequireRole } from '../core/auth';
import Role from '../core/roles';
import validate from '../core/validation';
import * as sellerApplicationsService from '../service/sellerApplications';
import { approveApplication, denyApplication } from '../service/sellerApplications';
import type { SellerApplicationListResponse, CreateSellerApplicationRequest } from '../types/sellerApplications';
import type { KoaContext, KoaRouter } from '../types/koa';

const requireAdmin = makeRequireRole(Role.ADMIN);

const getAllApplications = async (ctx: KoaContext<SellerApplicationListResponse>) => {
  ctx.body = { items: await sellerApplicationsService.getAll() };
  ctx.status = 200;
};
getAllApplications.validationScheme = null;

const createApplication = async (ctx: KoaContext) => {
  const userId = ctx.state.session.userId;
  const message = (ctx.request.body as { message: string }).message;
  ctx.body = await sellerApplicationsService.create(userId, { message });
  ctx.status = 201;
};
createApplication.validationScheme = {
  body: {
    message: Joi.string().min(10).max(1000).required(),
  },
};

const approve = async (ctx: KoaContext) => {
  const { appId, userId } = ctx.request.body as { appId: number; userId: number };
  await approveApplication(userId, appId);
  ctx.status = 204;
};
approve.validationScheme = {
  body: {
    appId: Joi.number().integer().positive().required(),
    userId: Joi.number().integer().positive().required(),
  },
};

const deny = async (ctx: KoaContext) => {
  const { appId } = ctx.request.body as { appId: number };
  await denyApplication(appId);
  ctx.status = 204;
};
deny.validationScheme = {
  body: {
    appId: Joi.number().integer().positive().required(),
  },
};

export default (router: KoaRouter) => {
  router.get(
    '/seller-applications',
    requireAuthentication,
    requireAdmin,
    validate(getAllApplications.validationScheme),
    getAllApplications,
  );
  router.post(
    '/seller-applications',
    requireAuthentication,
    validate(createApplication.validationScheme),
    createApplication,
  );
  router.post(
    '/seller-applications/approve',
    requireAuthentication,
    requireAdmin,
    validate(approve.validationScheme),
    approve,
  );
  router.post(
    '/seller-applications/deny',
    requireAuthentication,
    requireAdmin,
    validate(deny.validationScheme),
    deny,
  );
};
