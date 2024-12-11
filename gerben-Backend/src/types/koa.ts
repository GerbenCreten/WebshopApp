// src/types/koa.ts
import type { ParameterizedContext } from 'koa';
import type Application from 'koa';
import type Router from '@koa/router';
import type { SessionInfo } from './auth';

export interface GerbenBackendAppState {
  session: SessionInfo;
}

export interface GerbenBackendAppContext<
  Params = unknown,
  RequestBody = unknown,
  Query = unknown,
> {
  request: {
    body: RequestBody;
    query: Query;
  };
  params: Params;
}

export type KoaContext<
  ResponseBody = unknown,
  Params = unknown,
  RequestBody = unknown,
  Query = unknown,
> = ParameterizedContext<
  GerbenBackendAppState,
  GerbenBackendAppContext<Params, RequestBody, Query>,
  ResponseBody
>;

export interface KoaApplication extends Application<GerbenBackendAppState, GerbenBackendAppContext> {}

export interface KoaRouter extends Router<GerbenBackendAppState, GerbenBackendAppContext> {}
