import Router from '@koa/router';
import type { Context } from 'koa';
import * as categoryService from '../service/categories';

const getAllCategories = async (ctx: Context) => {
  ctx.body = {
    items: categoryService.getAll(),
  };
};
const getCategoryById = async (ctx: Context) => {
  const id = parseInt(ctx.params.id);
  ctx.body = categoryService.getById(id);
};

export default (parent: Router) => {
  const router = new Router({
    prefix: '/categories',
  });

  router.get('/', getAllCategories);
  router.get('/:id', getCategoryById);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
