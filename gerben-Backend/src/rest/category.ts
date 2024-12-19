import Router from '@koa/router';
import type { Context } from 'koa';
import * as categoryService from '../service/categories';
import Joi from 'joi';
import validate from '../core/validation';
import Role from '../core/roles'; 

import type {
  CreateCategoryRequest,
  CreateCategoryResponse,
  GetAllCategoriesResponse,
  GetCategoryByIdResponse,
  // UpdateCategoryRequest,
  // UpdateCategoryResponse,
} from '../types/categories';
import type { IdParams } from '../types/common';
import type { GerbenBackendAppContext, GerbenBackendAppState, KoaContext, KoaRouter } from '../types/koa';
import { makeRequireRole, requireAuthentication } from '../core/auth';

const getAllCategories = async (ctx: KoaContext<GetAllCategoriesResponse>) => {
  ctx.body = {
    items: await categoryService.getAll(),
  };
  ctx.status = 200;
};
getAllCategories.validationScheme = null;

const getCategoryById = async (ctx: KoaContext<GetCategoryByIdResponse, IdParams>) => {
  ctx.body = await categoryService.getById(Number(ctx.params.id));
};
const getProductsByCategoryID = async (ctx: Context) => {
  //ctx.body = await categoryService.getProductsByCategoryID(Number(ctx.params.id));
  const products = await categoryService.getProductsByCategoryID(Number(ctx.params.id));
  ctx.body = {
    items: products,
  };
  ctx.status = 200;
};

getCategoryById.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
};
getProductsByCategoryID.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
};

const createCategory = async (ctx: KoaContext<CreateCategoryResponse, void, CreateCategoryRequest>) => {
  const newCategory = await categoryService.create({
    id: 0, // Assuming id is auto-generated and will be replaced by the actual id
    ...ctx.request.body,
    name: ctx.request.body.name,
    description: ctx.request.body.description,
    imgUrl: ctx.request.body.imgUrl ?? '',
  });

  ctx.status = 201;
  ctx.body = newCategory;
};
createCategory.validationScheme = {
  body: {
    id: Joi.number().optional(),
    name: Joi.string().required(),
    description: Joi.string().required(),
    imgUrl: Joi.string().optional(),
  },
};

const deleteCategory = async (ctx: KoaContext<void, IdParams>) => {
  await categoryService.deleteById(Number(ctx.params.id));
  ctx.status = 204;
};
deleteCategory.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
};

export default (parent: KoaRouter) => {
  const router = new Router<GerbenBackendAppState, GerbenBackendAppContext>({
    prefix: '/categories',
  });
  const requireAdmin = makeRequireRole(Role.ADMIN);

  router.get('/',
    validate(getAllCategories.validationScheme),
    getAllCategories);
  router.get(
    '/:id',
    validate(getCategoryById.validationScheme),
    getCategoryById);
  router.get('/:id/products',
    validate(getProductsByCategoryID.validationScheme),
    getProductsByCategoryID);
  router.post('/', 
    requireAuthentication,
    requireAdmin,
    validate(createCategory.validationScheme),
    createCategory);
  router.delete('/:id',
    validate(deleteCategory.validationScheme),
    deleteCategory);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
