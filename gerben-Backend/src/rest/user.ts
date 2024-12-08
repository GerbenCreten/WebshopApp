import Router from '@koa/router';
// import type { Context } from 'koa';
import * as userService from '../service/users';
import Joi from 'joi';
import validate from '../core/validation';
import type { IdParams } from '../types/common';
import type { KoaContext } from '../types/koa';
import { requireAuthentication, makeRequireRole, authDelay } from '../core/auth'; 
import Role from '../core/roles'; 
import type {
  GetAllUsersResponse,
  GetUserByIdResponse,
  GetUserRequest,
}
  from '../types/users';

const checkUserId = (ctx: KoaContext<unknown, GetUserRequest>, next: Next) => {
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
  ctx: KoaContext<GetUserByIdResponse, GetUserRequest>, // 👈
) => {
  // 👇
  const user = await userService.getById(
    ctx.params.id === 'me' ? ctx.state.session.userId : ctx.params.id,
  );
  ctx.status = 200;
  ctx.body = user;
};
getUserById.validationScheme = {
  params: {
    // 👇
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

  // 👇 2
  ctx.status = 200;
  ctx.body = { token };
};
// 👇 3
registerUser.validationScheme = {
  body: {
    name: Joi.string().max(255),
    email: Joi.string().email(),
    password: Joi.string().min(12).max(128),
  },
};

export default (parent: Router) => {
  const router = new Router({
    prefix: '/users',
  });
  router.post('/', authDelay,validate(registerUser.validationScheme), registerUser); // 👈 4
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

  router.delete('/:id',
    requireAuthentication,
    validate(deleteUser.validationScheme),
    checkUserId,
    deleteUser);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
