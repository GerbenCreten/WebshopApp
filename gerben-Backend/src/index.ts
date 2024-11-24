import Koa from 'koa';
import { getLogger } from './core/logging';
import installRest from './rest';

import bodyParser from 'koa-bodyparser';
import type { GerbenBackendAppContext, GerbenBackendAppState } from './types/koa';

import config from 'config';
import koaCors from '@koa/cors';
import { initializeData, shutDownData } from './data';
const CORS_ORIGINS = config.get<string[]>('cors.origins'); // 👈 2
const CORS_MAX_AGE = config.get<number>('cors.maxAge');

async function main(): Promise<void> {
  const app = new Koa<GerbenBackendAppState, GerbenBackendAppContext>();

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
  
  installRest(app);

  app.listen(9000, () => {
    getLogger().info('🚀 Server listening on http://localhost:9000');
  });
}
main();

