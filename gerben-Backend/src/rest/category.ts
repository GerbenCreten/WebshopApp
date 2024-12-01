import Router from '@koa/router';
import type { Context } from 'koa';
import * as categoryService from '../service/categories';
import Joi from 'joi';

import type {
  CreateCategoryRequest,
  CreateCategoryResponse,
  GetAllCategoriesResponse,
  GetCategoryByIdResponse,
  // UpdateCategoryRequest,
  // UpdateCategoryResponse,
} from '../types/categories';
import type { IdParams } from '../types/common';
import type { KoaContext } from '../types/koa';

const getAllCategories = async (ctx: KoaContext<GetAllCategoriesResponse>) => {
  ctx.body = {
    items: await categoryService.getAll(),
  };
  ctx.status = 200;
};

const getCategoryById = async (ctx: KoaContext<GetCategoryByIdResponse, IdParams>) => {
  ctx.body = await categoryService.getById(Number(ctx.params.id));
};
const getProductsByCategoryID = async (ctx: Context) => {
  ctx.body = await categoryService.getProductsByCategoryID(Number(ctx.params.id));
};

getCategoryById.validationScheme = {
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

const deleteCategory = async (ctx: KoaContext<void, IdParams>) => {
  await categoryService.deleteById(Number(ctx.params.id));
  ctx.status = 204;
};
export default (parent: Router) => {
  const router = new Router({
    prefix: '/categories',
  });

  router.get('/', getAllCategories);
  router.get('/:id', getCategoryById);
  router.get('/:id/products', getProductsByCategoryID);
  router.post('/', createCategory);
  router.delete('/:id', deleteCategory);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
