import Router from '@koa/router';
import type { Context } from 'koa';
import * as productService from '../service/products';
import { getLogger } from '../core/logging';
import type {
  CreateProductRequest,
  CreateProductResponse,
  GetAllProductsResponse,
  GetProductByIdResponse,
  UpdateProductRequest,
  UpdateProductResponse,
} from '../types/products';
import type { IdParams } from '../types/common';
import type { KoaContext } from '../types/koa';

const getAllProducts = async (ctx: KoaContext<GetAllProductsResponse>) => {
  getLogger().info('Getting all products');
  const products = await productService.getAll();
  ctx.body = {
    items: products,
  };
};

const getProductById = async (ctx: KoaContext<GetProductByIdResponse>) => {
  const id = parseInt(ctx.params.id);
  ctx.body =  await productService.getById(id);
};
const createProduct = async (ctx: KoaContext<CreateProductResponse, null, CreateProductRequest>) => {
  const product = ctx.request.body;
  ctx.status = 201;
  ctx.body = await productService.create(ctx.request.body);
};

export default (parent: Router) => {
  const router = new Router({
    prefix: '/products',
  });
    
  router.get('/', getAllProducts);
  router.get('/:id', getProductById);
  router.post('/', createProduct);
    
  parent.use(router.routes())
    .use(router.allowedMethods());
};
