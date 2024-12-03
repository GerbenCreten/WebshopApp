import Router from '@koa/router';
// import type { Context } from 'koa';
import * as userService from '../service/users';
import Joi from 'joi';
import validate from '../core/validation';
import type { IdParams } from '../types/common';
import type { KoaContext } from '../types/koa';
import type {
  GetAllUsersResponse,
  GetUserByIdResponse,
}
  from '../types/users';

const getAllUsers = async (ctx: KoaContext<GetAllUsersResponse>) => {
  ctx.body = {
    items: await userService.getAll(),
  };
  ctx.status = 200;
};
getAllUsers.validationScheme = null;

const getUserByID = async (ctx: KoaContext<GetUserByIdResponse, IdParams>) => {
  ctx.body = await userService.getById(Number(ctx.params.id));
};

getUserByID.validationScheme = {
  params: {
    id:  Joi.number().integer().positive().required(),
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
export default (parent: Router) => {
  const router = new Router({
    prefix: '/users',
  });

  router.get('/',
    validate(getAllUsers.validationScheme),
    getAllUsers);
  router.get(
    '/:id',
    validate(getUserByID.validationScheme),
    getUserByID);

  router.delete('/:id',
    validate(deleteUser.validationScheme),
    deleteUser);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
