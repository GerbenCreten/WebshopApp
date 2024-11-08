import Router from '@koa/router';
import type { Context } from 'koa';
import * as productService from '../service/products';
import { getLogger } from '../core/logging';

const getAllProducts = async (ctx: Context) => {
  getLogger().info('Getting all products');
  const products = await productService.getAll();
  ctx.body = {
    items: products,
  };
};

const getProductById = async (ctx: Context) => {
  const id = parseInt(ctx.params.id);
  ctx.body =  await productService.getById(id);
};

export default (parent: Router) => {
  const router = new Router({
    prefix: '/products',
  });
    
  router.get('/', getAllProducts);
  router.get('/:id', getProductById);
    
  parent.use(router.routes())
    .use(router.allowedMethods());
};
