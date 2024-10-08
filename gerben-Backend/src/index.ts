import Koa from 'koa';
import { getLogger } from './core/logging';

const app = new Koa();

app.use(async (ctx, next) => {
  ctx.body = 'Hello World';
  await next();
});

app.listen(9000, () => {
  getLogger().info('🚀 Server listening on http://localhost:9000');
});
