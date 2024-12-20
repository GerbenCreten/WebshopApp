// src/rest/health.ts
import Router from '@koa/router';
import * as healthService from '../service/health';
import type { Context } from 'koa';
import type { GerbenBackendAppContext, GerbenBackendAppState, KoaRouter } from '../types/koa';

/**
 * @swagger
 * tags:
 *   name: Health
 *   description: Health check endpoints
 */

/**
 * @swagger
 * /api/health/ping:
 *   get:
 *     summary: Ping the server
 *     tags:
 *      - Health
 *     responses:
 *       200:
 *         description: Server pongs back
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - pong
 *               properties:
 *                 pong:
 *                   type: boolean
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 */
const ping = async (ctx: Context) => {
  ctx.status = 200;
  ctx.body = healthService.ping();
};
/**
 * @swagger
 * /api/health/version:
 *   get:
 *     summary: Get the server's version information
 *     tags:
 *      - Health
 *     responses:
 *       200:
 *         description: The server's running version information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - env
 *                 - version
 *                 - name
 *               properties:
 *                 env:
 *                   type: string
 *                 version:
 *                   type: string
 *                 name:
 *                   type: string
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 */
const getVersion = async (ctx: Context) => {
  ctx.status = 200;
  ctx.body = healthService.getVersion();
};

export default (parent: KoaRouter) => {
  const router = new Router<GerbenBackendAppState, GerbenBackendAppContext>({ prefix: '/health' });

  router.get('/ping', ping);
  router.get('/version', getVersion);

  parent.use(router.routes()).use(router.allowedMethods());
};
