import type { Category } from '@prisma/client';
import type { Entity , ListResponse} from './common';

export interface Product extends Entity {
  productID: number;
  name: string;
  description: string;
  price: number;
  imgUrl: string | null;
  categoryID: number;
  sellerID: number;
}

export interface ProductCreateInput {
  name: string;
  description: string;
  price: number;
  imgUrl: string | null;
  categoryID: number;
  sellerID: number;
}

export interface ProductUpdateInput extends ProductCreateInput {}

export interface CreateProductRequest extends ProductCreateInput {}
export interface CreateProductRequest extends ProductCreateInput {}
export interface UpdateProductRequest extends ProductUpdateInput {}

export interface GetAllCategoriesResponse extends ListResponse<Product> {}
export interface GetProductByIdResponse extends Product {}
export interface CreateProductResponse extends GetProductByIdResponse {}
export interface UpdateProductResponse extends GetProductByIdResponse {}

