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
import { requireAuthentication } from '../core/auth';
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

const requireSellerOrAdmin = async (ctx: KoaContext, next: Next) => {
  const { roles } = ctx.state.session;
  if (!roles.includes(Role.SELLER) && !roles.includes(Role.ADMIN)) {
    return ctx.throw(403, 'You need to be a seller or an admin to perform this action', { code: 'FORBIDDEN' });
  }
  return next();
};

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Product management and retrieval
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all products
 *     tags:
 *       - Products
 *     responses:
 *       200:
 *         description: A list of products
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 */

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, description, price, category_id, user_id, unitsInStock]
 *             properties:
 *               name: { type: string }
 *               description: { type: string }
 *               price: { type: number }
 *               imgUrl: { type: string }
 *               category_id: { type: integer, format: int32 }
 *               user_id: { type: integer, format: int32 }
 *               unitsInStock: { type: integer, format: int32 }
 *     responses:
 *       201:
 *         description: The created product
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 */

const getAllProducts = async (ctx: KoaContext<GetAllProductsResponse>) => {
  const products = await productService.getAll();
  ctx.body = {
    items: products,
  };
  ctx.status = 200;
};

getAllProducts.validationScheme = null;

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get product by ID
 *     tags:
 *       - Products
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: A product object
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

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
    unitsInStock: Number(ctx.request.body.unitsInStock),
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
    unitsInStock: Joi.number().integer().min(0).required(),
  },
};

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Update a product by ID
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               description: { type: string }
 *               price: { type: number }
 *               imgUrl: { type: string }
 *               category_id: { type: integer, format: int32 }
 *               user_id: { type: integer, format: int32 }
 *               unitsInStock: { type: integer, format: int32 }
 *     responses:
 *       200:
 *         description: The updated product
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

const updateProduct = async (ctx: KoaContext<UpdateProductResponse, IdParams, UpdateProductRequest>) => {
  ctx.body = await productService.updateById(Number(ctx.params.id), {
    ...ctx.request.body,
    name: ctx.request.body.name,
    description: ctx.request.body.description,
    price: Number(ctx.request.body.price),
    imgUrl: ctx.request.body.imgUrl ?? '',
    category_id: Number(ctx.request.body.category_id),
    user_id: Number(ctx.request.body.user_id),
    unitsInStock: Number(ctx.request.body.unitsInStock),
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
    unitsInStock: Joi.number().integer().min(0).required(),
  },
};

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Delete a product by ID
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       204:
 *         description: Product deleted
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

const deleteProduct = async (ctx: KoaContext<void, IdParams>) => {
  await productService.deleteById(Number(ctx.params.id));
  ctx.status = 204;
};

deleteProduct.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
};

/**
 * @swagger
 * /api/products/by-ids:
 *   post:
 *     summary: Get products by a list of IDs
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [ids]
 *             properties:
 *               ids:
 *                 type: array
 *                 items: { type: integer, format: int32 }
 *     responses:
 *       200:
 *         description: A list of products
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 */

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
    requireAuthentication,
    validate(getAllProducts.validationScheme),
    getAllProducts);
    
  router.get('/:id',
    requireAuthentication,
    validate(getProductById.validationScheme),
    getProductById);

  router.post('/',
    
    requireAuthentication,
    requireSellerOrAdmin,
    validate(createProduct.validationScheme),
    createProduct);

  router.put('/:id',
    requireAuthentication,
    requireSellerOrAdmin,
    checkProductOwner,
    validate(updateProduct.validationScheme),
    updateProduct);

  router.delete('/:id',
    requireAuthentication,
    checkProductOwner,
    validate(deleteProduct.validationScheme),
    deleteProduct);

  router.post('/by-ids',
    requireAuthentication,
    validate(getProductsByIds.validationScheme),
    getProductsByIds);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
