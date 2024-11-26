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
  ctx.body = {
    items: await productService.getAll(),
  };
  ctx.status = 200;
};

const getProductById = async (ctx: KoaContext<GetProductByIdResponse>) => {
  ctx.body =  await productService.getById(Number(ctx.params.id));
};
const createProduct = async (ctx: KoaContext<CreateProductResponse, null, CreateProductRequest>) => {
  const newProduct = await productService.create({
    ...ctx.request.body,
    name: ctx.request.body.name,
    description: ctx.request.body.description,
    price: Number(ctx.request.body.price),
    imgUrl: ctx.request.body.imgUrl ?? undefined,
    category_id: Number(ctx.request.body.category_id),
    seller_id: Number(ctx.request.body.seller_id),
  });
  ctx.body = newProduct;
};

const updateProduct = async (ctx: KoaContext<UpdateProductResponse, IdParams, UpdateProductRequest>) => {
  ctx.body = await productService.updateById(Number(ctx.params.id), {
    ...ctx.request.body,
    name: ctx.request.body.name,
    description: ctx.request.body.description,
    price: Number(ctx.request.body.price),
    imgUrl: ctx.request.body.imgUrl ?? undefined,
    category_id: Number(ctx.request.body.category_id),
    seller_id: Number(ctx.request.body.seller_id),
  });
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
