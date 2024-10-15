import Koa from 'koa';
import { getLogger } from './core/logging';
import Router from '@koa/router';
import bodyParser from 'koa-bodyparser';
import * as productService from './service/products';

const app = new Koa();
app.use(bodyParser());
const router  = new Router();

router.get('/products', async (ctx) => {
  const products = await productService.getAll();
  ctx.body = products;
});

app
  .use(router.routes()) // 👈 4
  .use(router.allowedMethods());

app.listen(9000, () => {
  getLogger().info('🚀 Server listening on http://localhost:9000');
});
