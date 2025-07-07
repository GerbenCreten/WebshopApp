import Router from '@koa/router';
import type { GerbenBackendAppContext, GerbenBackendAppState, KoaApplication } from '../types/koa';
import installCategoryRouter from './category';
import installProductRouter from './product';
import installHealthRouter from './health';
import installUserRouter from './user';
import installSessionRouter from './session';
import installOrderRouter from './order';
import installSellerApplicationsRouter from './sellerApplications';
/**
 * @swagger
 * components:
 *   schemas:
 *     Base:
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: integer
 *           format: "int32"
 *   parameters:
 *     idParam:
 *       in: path
 *       name: id
 *       description: Id of the item to fetch/update/delete
 *       required: true
 *       schema:
 *         type: integer
 *         format: "int32"
 *   securitySchemes:
 *     bearerAuth: # arbitrary name for the security scheme
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT # optional, arbitrary value for documentation purposes
 *   responses:
 *     400BadRequest:
 *       description: You provided invalid data
 *     401Unauthorized:
 *       description: You need to be authenticated to access this resource
 *     403Forbidden:
 *       description: You don't have access to this resource
 *     404NotFound:
 *       description: The requested resource could not be found
 */
import { getLogger } from '../core/logging';

export default (app: KoaApplication) => {
  const router = new Router<GerbenBackendAppState, GerbenBackendAppContext>({
    prefix: '/api',
  });
  getLogger().info('Installing routes...');
  installCategoryRouter(router);
  installHealthRouter(router);
  installProductRouter(router);
  installUserRouter(router);
  installSessionRouter(router);
  installOrderRouter(router);
  installSellerApplicationsRouter(router);
  
  getLogger().info('Routes installed.');
  app
    .use(router.routes())
    .use(router.allowedMethods());
};
