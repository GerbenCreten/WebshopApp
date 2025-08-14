// import Router from '@koa/router';
import Joi from 'joi';
import { requireAuthentication, makeRequireRole } from '../core/auth';
import Role from '../core/roles';
import validate from '../core/validation';
import * as sellerApplicationsService from '../service/sellerApplications';
import { approveApplication, denyApplication } from '../service/sellerApplications';
import type { SellerApplicationListResponse } from '../types/sellerApplications';
import type { KoaContext, KoaRouter } from '../types/koa';

const requireAdmin = makeRequireRole(Role.ADMIN);

/**
 * @swagger
 * tags:
 *   name: SellerApplications
 *   description: Manage seller applications
 */

const getAllApplications = async (ctx: KoaContext<SellerApplicationListResponse>) => {
  ctx.body = { items: await sellerApplicationsService.getAll() };
  ctx.status = 200;
};
getAllApplications.validationScheme = null;

/**
 * @swagger
 * /api/seller-applications:
 *   get:
 *     summary: Get all seller applications
 *     tags: [SellerApplications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of seller applications
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/SellerApplication'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 */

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

/**
 * @swagger
 * /api/seller-applications:
 *   post:
 *     summary: Create a seller application
 *     tags: [SellerApplications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [message]
 *             properties:
 *               message: { type: string, minLength: 10, maxLength: 1000 }
 *     responses:
 *       201:
 *         description: Application created
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */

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

/**
 * @swagger
 * /api/seller-applications/approve:
 *   post:
 *     summary: Approve a seller application
 *     tags: [SellerApplications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [appId, userId]
 *             properties:
 *               appId: { type: integer, format: int32 }
 *               userId: { type: integer, format: int32 }
 *     responses:
 *       204:
 *         description: Application approved
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 */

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

/**
 * @swagger
 * /api/seller-applications/deny:
 *   post:
 *     summary: Deny a seller application
 *     tags: [SellerApplications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [appId]
 *             properties:
 *               appId: { type: integer, format: int32 }
 *     responses:
 *       204:
 *         description: Application denied
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 */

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
