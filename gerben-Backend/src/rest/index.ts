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
 *     Category:
 *       type: object
 *       required: [id, name, description]
 *       properties:
 *         id:
 *           type: integer
 *           format: int32
 *         name:
 *           type: string
 *         description:
 *           type: string
 *         imgUrl:
 *           type: string
 *           nullable: true
 *     Product:
 *       type: object
 *       required: [id, name, description, price, imgUrl, user, category]
 *       properties:
 *         id: { type: integer, format: int32 }
 *         name: { type: string }
 *         description: { type: string }
 *         price: { type: number }
 *         imgUrl: { type: string }
 *         unitsInStock: { type: integer, format: int32 }
 *         user:
 *           type: object
 *           properties:
 *             id: { type: integer, format: int32 }
 *             name: { type: string }
 *         category:
 *           type: object
 *           properties:
 *             id: { type: integer, format: int32 }
 *             name: { type: string }
 *     User:
 *       type: object
 *       required: [id, name, email]
 *       properties:
 *         id: { type: integer, format: int32 }
 *         name: { type: string }
 *         email: { type: string, format: email }
 *         roles:
 *           type: array
 *           items: { type: string }
 *         huisnummer: { type: integer, format: int32 }
 *         straat: { type: string }
 *         postcode: { type: string }
 *         stad: { type: string }
 *         land: { type: string }
 *     Order:
 *       type: object
 *       required: [id, status]
 *       properties:
 *         id: { type: integer, format: int32 }
 *         status: { type: string }
 *         trackAndTraceCode: { type: string }
 *         user:
 *           type: object
 *           properties:
 *             id: { type: integer, format: int32 }
 *             name: { type: string }
 *             straat: { type: string }
 *             huisnummer: { type: integer, format: int32 }
 *             postcode: { type: string }
 *             stad: { type: string }
 *             land: { type: string }
 *     OrderWithDetails:
 *       allOf:
 *         - $ref: '#/components/schemas/Order'
 *         - type: object
 *           properties:
 *             products:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id: { type: integer, format: int32 }
 *                   name: { type: string }
 *                   price: { type: number }
 *                   description: { type: string }
 *                   user:
 *                     type: object
 *                     properties:
 *                       id: { type: integer, format: int32 }
 *                       name: { type: string }
 *     SellerApplication:
 *       type: object
 *       required: [id, user, message, createdAt]
 *       properties:
 *         id: { type: integer, format: int32 }
 *         user:
 *           type: object
 *           properties:
 *             id: { type: integer, format: int32 }
 *             name: { type: string }
 *             email: { type: string, format: email }
 *         message: { type: string }
 *         createdAt: { type: string, format: date-time }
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
