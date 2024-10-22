import Router from '@koa/router';
import type { BudgetAppContext, BudgetAppState, KoaApplication } from '../types/koa';
import installCategoryRouter from './category';
import installProductRouter from './product';
import installHealthRouter from './health';
import { getLogger } from '../core/logging';
import { get } from 'http';

export default (app: KoaApplication) => {
  const router = new Router<BudgetAppState, BudgetAppContext>({
    prefix: '/api',
  });
  getLogger().info('Installing routes...');
  installCategoryRouter(router);
  installHealthRouter(router);
  installProductRouter(router);
  getLogger().info('Routes installed.');
  app.use(router.routes())
    .use(router.allowedMethods());
};
