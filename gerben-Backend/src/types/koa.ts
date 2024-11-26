// src/types/koa.ts
import type { ParameterizedContext } from 'koa';
import type Application from 'koa';
import type Router from '@koa/router';

export interface GerbenBackendAppState {}

export interface GerbenBackendAppContext {}

export type KoaContext<
  ResponseBody = unknown,
  Params = unknown,
  RequestBody = unknown,
  Query = unknown,
> =
  ParameterizedContext<GerbenBackendAppState, GerbenBackendAppContext, ResponseBody>
  & {
    request: {
      body: RequestBody;
      query: Query;
    };
    params: Params;
  };
export interface KoaApplication extends Application<GerbenBackendAppState, GerbenBackendAppContext> {}

export interface KoaRouter extends Router<GerbenBackendAppState, GerbenBackendAppContext> {}
