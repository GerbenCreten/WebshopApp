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
import type { GerbenBackendAppContext, GerbenBackendAppState, KoaContext, KoaRouter } from '../types/koa';
import Joi from 'joi';
import validate from '../core/validation';

const getAllProducts = async (ctx: KoaContext<GetAllProductsResponse>) => {
  const products = await productService.getAll();
  ctx.body = {
    items: products,
  };
  ctx.status = 200;
};
getAllProducts.validationScheme = null;

const getProductById = async (ctx: KoaContext<GetProductByIdResponse, IdParams>) => {
  ctx.body = await productService.getById(Number(ctx.params.id));
};

getProductById.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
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

createProduct.validationScheme = {
  body: {
    id: Joi.number().optional().invalid(0),
    name: Joi.string().required(),
    description: Joi.string().required(),
    price: Joi.number().required(),
    imgUrl: Joi.string().optional(),
    category_id: Joi.number().integer().positive().required(),
    user_id: Joi.number().integer().positive().required(),
  },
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

updateProduct.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
  body: {
    name: Joi.string().optional(),
    description: Joi.string().optional(),
    price: Joi.number().optional(),
    imgUrl: Joi.string().optional(),
    category_id: Joi.number().integer().positive().optional(),
    user_id: Joi.number().integer().positive().optional(),
  },
};

const deleteProduct = async (ctx: KoaContext<void, IdParams>) => {
  await productService.deleteById(Number(ctx.params.id));
  ctx.status = 204;
};

deleteProduct.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
};
export default (parent: KoaRouter) => {
  const router = new Router<GerbenBackendAppState, GerbenBackendAppContext>({
    prefix: '/products',
  });
    
  router.get('/',
    validate(getAllProducts.validationScheme),
    getAllProducts);
  router.get('/:id',
    validate(getProductById.validationScheme),
    getProductById);
  router.post('/',
    validate(createProduct.validationScheme),
    createProduct);
  router.put('/:id',
    validate(updateProduct.validationScheme),
    updateProduct);
  router.delete('/:id',
    validate(deleteProduct.validationScheme),
    deleteProduct);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
