import Koa from 'koa';
import { getLogger } from './core/logging';
import Router from '@koa/router';
import bodyParser from 'koa-bodyparser';
import * as productService from './service/products';
import * as categoryService from './service/categories';
import config from 'config';
import koaCors from '@koa/cors';
import { initializeData, shutDownData } from './data';
const CORS_ORIGINS = config.get<string[]>('cors.origins'); // 👈 2
const CORS_MAX_AGE = config.get<number>('cors.maxAge');

async function main() {
  const app = new Koa();

  app.use(
    koaCors({
      origin: (ctx) => {
        if (CORS_ORIGINS.indexOf(ctx.request.header.origin!) !== -1) {
          return ctx.request.header.origin!;
        }
        return CORS_ORIGINS[0] || ''; 
      },
      allowHeaders: ['Accept', 'Content-Type', 'Authorization'],
      maxAge: CORS_MAX_AGE, // 👈 8
    }),
  );
  await initializeData();
  app.use(bodyParser());
  const router  = new Router();

  router.get('/products', async (ctx) => {
    const products = await productService.getAll();
    ctx.body = products;
  });
  router.get('/categories', async (ctx) => {
    const categories = await categoryService.getAll();
    ctx.body = categories;
  });
  router.post('/categories', async (ctx) => {
    const newCategory = await categoryService.create(ctx.request.body);
    ctx.body = newCategory;
  });
  app
    .use(router.routes()) // 👈 4
    .use(router.allowedMethods());

  app.listen(9000, () => {
    getLogger().info('🚀 Server listening on http://localhost:9000');
  });
}
main();

