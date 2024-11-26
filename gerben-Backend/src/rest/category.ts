import Router from '@koa/router';
import type { Context } from 'koa';
import * as categoryService from '../service/categories';

import type {
  // CreateCategoryRequest,
  // CreateCategoryResponse,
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
};

const getCategoryById = async (ctx: KoaContext<GetCategoryByIdResponse, IdParams>) => {
  ctx.body = await categoryService.getById(Number(ctx.params.id));
};
const getProductsByCategoryID = async (ctx: Context) => {
  ctx.body = await categoryService.getProductsByCategoryID(Number(ctx.params.id));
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
