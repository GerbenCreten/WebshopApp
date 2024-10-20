import Koa from 'koa';
import { getLogger } from './core/logging';
import Router from '@koa/router';
import bodyParser from 'koa-bodyparser';
import * as productService from './service/products';
import * as categoryService from './service/categories';
import config from 'config';
import koaCors from '@koa/cors';
const CORS_ORIGINS = config.get<string[]>('cors.origins'); // 👈 2
const CORS_MAX_AGE = config.get<number>('cors.maxAge');

const app = new Koa();

app.use(
  koaCors({
    // 👇 4
    origin: (ctx) => {
      // 👇 5
      if (CORS_ORIGINS.indexOf(ctx.request.header.origin!) !== -1) {
        return ctx.request.header.origin!;
      }
      // Not a valid domain at this point, let's return the first valid as we should return a string
      return CORS_ORIGINS[0] || ''; // 👈 6
    },
    // 👇 7
    allowHeaders: ['Accept', 'Content-Type', 'Authorization'],
    maxAge: CORS_MAX_AGE, // 👈 8
  }),
);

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
app
  .use(router.routes()) // 👈 4
  .use(router.allowedMethods());

app.listen(9000, () => {
  getLogger().info('🚀 Server listening on http://localhost:9000');
});
