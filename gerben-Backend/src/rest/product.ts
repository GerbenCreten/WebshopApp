import Router from '@koa/router';
import * as productService from '../service/products';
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
  const products = await productService.getAll();
  ctx.body = {
    items: products,
  };
  ctx.status = 200;
};

const getProductById = async (ctx: KoaContext<GetProductByIdResponse, IdParams>) => {
  ctx.body = await productService.getById(Number(ctx.params.id));
};

const createProduct = async (ctx: KoaContext<CreateProductResponse, void, CreateProductRequest>) => {
  const newProduct = await productService.create({
    id: 0, // Assuming id is auto-generated and will be replaced by the actual id
    ...ctx.request.body,
    name: ctx.request.body.name,
    description: ctx.request.body.description,
    price: Number(ctx.request.body.price),
    imgUrl: ctx.request.body.imgUrl ?? '',
    category_id: Number(ctx.request.body.category_id),
    user_id: Number(ctx.request.body.user_id),
  });

  ctx.status = 201;
  ctx.body = newProduct;
};

const updateProduct = async (ctx: KoaContext<UpdateProductResponse, IdParams, UpdateProductRequest>) => {
  ctx.body = await productService.updateById(Number(ctx.params.id), {
    ...ctx.request.body,
    name: ctx.request.body.name,
    description: ctx.request.body.description,
    price: Number(ctx.request.body.price),
    imgUrl: ctx.request.body.imgUrl ?? '',
    category_id: Number(ctx.request.body.category_id),
    user_id: Number(ctx.request.body.user_id),
  });
};

const deleteProduct = async (ctx: KoaContext<void, IdParams>) => {
  await productService.deleteById(Number(ctx.params.id));
  ctx.status = 204;
};

export default (parent: Router) => {
  const router = new Router({
    prefix: '/products',
  });
    
  router.get('/', getAllProducts);
  router.get('/:id', getProductById);
  router.post('/', createProduct);
  router.put('/:id', updateProduct);
  router.delete('/:id', deleteProduct);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
