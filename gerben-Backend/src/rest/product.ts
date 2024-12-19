//src/rest/product.ts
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
import { makeRequireRole, requireAuthentication } from '../core/auth';
import Role from '../core/roles'; 
import type { Next } from 'koa';

const checkProductOwner = async (ctx: KoaContext<unknown, { id: number }>, next: Next) => {
  const { userId, roles } = ctx.state.session;
  const { id } = ctx.params;

  const product = await productService.getById(Number(id));

  if (!product) {
    return ctx.throw(404, 'Product not found', { code: 'NOT_FOUND' });
  }

  if (product.user.id !== userId && !roles.includes(Role.ADMIN)) {
    return ctx.throw(
      403,
      `You are not allowed to modify this product. Only the owner (user ID: 
      ${product.user.id}) or an admin can modify this product.` + 
      `Your user ID is ${userId}.`,
      { code: 'FORBIDDEN' },
    );
  }

  return next();
};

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

const getProductsByIds = async (ctx: KoaContext<GetAllProductsResponse, void, { ids: number[] }>) => {
  const products = await productService.getByIds(ctx.request.body.ids);
  ctx.body = {
    items: products,
  };
  ctx.status = 200;
};

getProductsByIds.validationScheme = {
  body: {
    ids: Joi.array().items(Joi.number().integer().positive().required()).required(),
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
  const requireSeller = makeRequireRole(Role.SELLER);

  router.post('/',
    requireAuthentication,
    requireSeller,
    validate(createProduct.validationScheme),
    createProduct);
  router.put('/:id',
    requireAuthentication,
    requireSeller,
    checkProductOwner,
    validate(updateProduct.validationScheme),
    updateProduct);
  router.delete('/:id',
    requireAuthentication,
    checkProductOwner,
    validate(deleteProduct.validationScheme),
    deleteProduct);
  router.post('/by-ids',
    validate(getProductsByIds.validationScheme),
    getProductsByIds);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
