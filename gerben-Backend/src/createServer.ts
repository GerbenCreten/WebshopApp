// src/createServer.ts
import Koa from 'koa';
import config from 'config';

import { getLogger } from './core/logging';
import { initializeData, shutDownData } from './data';
import installMiddlewares from './core/installMiddlewares';
import installRest from './rest';
import type {
  KoaApplication,
  GerbenBackendAppContext,
  GerbenBackendAppState,
} from './types/koa'; // 👈 1

const PORT = config.get<number>('port'); 
export interface Server {
  getApp(): KoaApplication;
  start(): Promise<void>;
  stop(): Promise<void>;
}

export default async function createServer(): Promise<Server> {
  const app = new Koa<GerbenBackendAppState, GerbenBackendAppContext>();

  installMiddlewares(app);
  await initializeData();
  installRest(app);

  return {
    getApp() {
      return app;
    },

    start() {
      return new Promise<void>((resolve) => {
        app.listen(PORT, () => {
          getLogger().info(`🚀 Server listening on http://localhost:${PORT}`);
          resolve();
        });
      });
    },

    async stop() {
      app.removeAllListeners();
      await shutDownData();
      getLogger().info('Goodbye! 👋');
    },
  };
}
