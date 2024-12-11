import Router from '@koa/router';
import type { GerbenBackendAppContext, GerbenBackendAppState, KoaApplication } from '../types/koa';
import installCategoryRouter from './category';
import installProductRouter from './product';
import installHealthRouter from './health';
import installUserRouter from './user';
import installSessionRouter from './session';
import installOrderRouter from './order';

import { getLogger } from '../core/logging';

export default (app: KoaApplication) => {
  const router = new Router<GerbenBackendAppState, GerbenBackendAppContext>({
    prefix: '/api',
  });
  getLogger().info('Installing routes...');
  installCategoryRouter(router);
  installHealthRouter(router);
  installProductRouter(router);
  installUserRouter(router);
  installSessionRouter(router);
  installOrderRouter(router);
  
  getLogger().info('Routes installed.');
  app
    .use(router.routes())
    .use(router.allowedMethods());
};
