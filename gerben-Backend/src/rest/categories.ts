import Router from '@koa/router';
import type { Context } from 'koa';
import * as categoryService from '../service/categories';
import type {
  GetAllCategoriesResponse} from '../types';
import type {
  GetCategoryByIdResponse} from '../types/categories';
import {
  CreateCategoryRequest,
  UpdateCategoryRequest,
  CreateCategoryResponse,
  UpdateCategoryResponse,
} from '../types/categories'; // Assuming these interfaces are in a file named 'types.ts'
import type { KoaContext } from '../types/koa';
import type { IdParams } from '../types/common';

const getAllCategories = async (ctx: KoaContext<GetAllCategoriesResponse>) => {
  ctx.body = {
    items: await categoryService.getAll(),
  } as GetAllCategoriesResponse;
};

const getCategoryById = async (ctx: KoaContext<GetCategoryByIdResponse, IdParams>) => {
  const id = parseInt(ctx.params.id);
  ctx.body = await categoryService.getById(id);
};
const getProductsByCategoryID = async (ctx: Context) => {
  const id = parseInt(ctx.params.id);
  ctx.body = await categoryService.getProductsByCategoryID(id);
};

export default (parent: Router) => {
  const router = new Router({
    prefix: '/categories',
  });

  router.get('/', getAllCategories);
  router.get('/:id', getCategoryById);
  router.get('/:id/products', getProductsByCategoryID);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
