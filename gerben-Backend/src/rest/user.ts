import Router from '@koa/router';
import type { Next } from 'koa';
// import type { Context } from 'koa';
import * as userService from '../service/users';
import Joi from 'joi';
import validate from '../core/validation';
import type { IdParams } from '../types/common';
import type { GerbenBackendAppContext, GerbenBackendAppState, KoaContext, KoaRouter } from '../types/koa';
import { requireAuthentication, makeRequireRole, authDelay } from '../core/auth'; 
import Role from '../core/roles'; 
import type {
  GetAllUsersResponse,
  RegisterUserRequest,
  GetUserRequest,
  LoginResponse,
  PublicUser,
  PublicUserRoles,
  UserDetailed,
}
  from '../types/users';

export const checkUserId = (ctx: KoaContext<unknown, GetUserRequest>, next: Next) => {
  const { userId, roles } = ctx.state.session;
  const { id } = ctx.params;
  
  // You can only get our own data unless you're an admin
  if (id !== 'me' && id !== userId && !roles.includes(Role.ADMIN)) {
    return ctx.throw(
      403,
      'You are not allowed to view this user\'s information',
      { code: 'FORBIDDEN' },
    );
  }
  return next();
};

const getAllUsers = async (ctx: KoaContext<GetAllUsersResponse>) => {
  ctx.body = {
    items: await userService.getAll(),
  };
  ctx.status = 200;
};
getAllUsers.validationScheme = null;

const getUserById = async (
  ctx: KoaContext<PublicUser, GetUserRequest>,
) => {
  const user = await userService.getById(
    ctx.params.id === 'me' ? ctx.state.session.userId : ctx.params.id,
  );
  ctx.status = 200;
  ctx.body = user;
};

getUserById.validationScheme = {
  params: {
    id: Joi.alternatives().try(
      Joi.number().integer().positive(),
      Joi.string().valid('me'),
    ),
  },
};

const getByIdComplex = async (
  ctx: KoaContext<UserDetailed, GetUserRequest>,
) => {
  const user = await userService.getByIdComplex(
    ctx.params.id === 'me' ? ctx.state.session.userId : ctx.params.id,
  );
  ctx.status = 200;
  ctx.body = user;
};

getByIdComplex.validationScheme = {
  params: {
    id: Joi.alternatives().try(
      Joi.number().integer().positive(),
      Joi.string().valid('me'),
    ),
  },
};
const getUserRolesById = async (
  ctx: KoaContext<PublicUserRoles, GetUserRequest>,
) => {
  const userRoles = await userService.getUserRolesById(
    ctx.params.id === 'me' ? ctx.state.session.userId : ctx.params.id,
  );
  ctx.status = 200;
  ctx.body = userRoles;
};
getUserRolesById.validationScheme = {
  params: {
    id: Joi.alternatives().try(
      Joi.number().integer().positive(),
      Joi.string().valid('me'),
    ),
  },
};
const deleteUser = async (ctx: KoaContext<void, IdParams>) => {
  await userService.deleteById(Number(ctx.params.id));
  ctx.status = 204;
};
deleteUser.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
};

const registerUser = async (
  ctx: KoaContext<LoginResponse, void, RegisterUserRequest>,
) => {
  const token = await userService.register(ctx.request.body); // 👈 1

  ctx.status = 200;
  ctx.body = { token };
};
registerUser.validationScheme = {
  body: {
    name: Joi.string().max(255),
    email: Joi.string().email(),
    password: Joi.string().min(12).max(128),
    huisnummer: Joi.number().integer().positive(),
    straat: Joi.string().max(255),
    postcode: Joi.number().integer().positive(),
    stad: Joi.string().max(255),
    land: Joi.string().max(255),
  },
};
const addOrRemoveSeller = async (
  ctx: KoaContext<void, IdParams>,
) => {
  await userService.addOrRemoveSeller(Number(ctx.params.id));
  ctx.status = 204;
};
addOrRemoveSeller.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
};
export default (parent: KoaRouter) => {
  const router = new Router<GerbenBackendAppState, GerbenBackendAppContext>({
    prefix: '/users',
  });
  router.post('/', authDelay,validate(registerUser.validationScheme), registerUser); 
  const requireAdmin = makeRequireRole(Role.ADMIN);

  router.get('/',
    requireAuthentication,
    requireAdmin,
    validate(getAllUsers.validationScheme),
    getAllUsers);
  
  router.get(
    '/:id',
    requireAuthentication,
    validate(getUserById.validationScheme),
    checkUserId,
    getUserById);
  router.get(
    '/:id/complex',
    requireAuthentication,
    validate(getByIdComplex.validationScheme),
    checkUserId,
    getByIdComplex);
  router.get(
    '/:id/roles',
    requireAuthentication,
    validate(getUserRolesById.validationScheme),
    checkUserId,
    getUserRolesById);
  
  router.delete('/:id',
    requireAuthentication,
    validate(deleteUser.validationScheme),
    checkUserId,
    deleteUser);
  router.post('/:id/seller',
    requireAuthentication,
    requireAdmin,
    validate(addOrRemoveSeller.validationScheme),
    addOrRemoveSeller);

  parent.use(router.routes())
    .use(router.allowedMethods());
};

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management and retrieval
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: A list of users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 */

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get user by ID
 *     tags:
 *       - Users
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: A user object
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Register a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password, huisnummer, straat, postcode, stad, land]
 *             properties:
 *               name: { type: string }
 *               email: { type: string, format: email }
 *               password: { type: string, minLength: 12 }
 *               huisnummer: { type: integer }
 *               straat: { type: string }
 *               postcode: { type: string }
 *               stad: { type: string }
 *               land: { type: string }
 *     responses:
 *       200:
 *         description: JWT token of the registered user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 */

/**
 * @swagger
 * /api/users/{id}/complex:
 *   get:
 *     summary: Get detailed user info by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: Detailed user info
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

/**
 * @swagger
 * /api/users/{id}/roles:
 *   get:
 *     summary: Get user roles by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: Public user roles
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Delete a user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       204:
 *         description: User deleted
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

/**
 * @swagger
 * /api/users/{id}/seller:
 *   post:
 *     summary: Toggle seller role for a user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       204:
 *         description: Seller role toggled
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */
