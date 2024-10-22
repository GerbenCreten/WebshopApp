import Router from '@koa/router';
import type { Context } from 'koa';
import * as categoryService from '../service/categories';

const getAllCategories = async (ctx: Context) => {
  ctx.body = {
    items: categoryService.getAll(),
  };
};

export default (parent: Router) => {
  const router = new Router({
    prefix: '/categories',
  });

  router.get('/', getAllCategories);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
