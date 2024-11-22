import type { Category } from './categories';
import type { User } from './users'; 
import type { Entity , ListResponse} from './common';

export interface Product extends Entity {
  name: string;
  description: string;
  price: number;
  imgUrl: string | undefined;
  category: Pick<Category, 'id' | 'categoryName' | 'description'>;
  seller: Pick<User, 'id' | 'firstName' | 'email' | 'role'>;
}

export interface ProductCreateInput {
  name: string;
  description: string;
  price: number;
  imgUrl: string | null;
  category_id: number;
  seller_id: number;
}

export interface ProductUpdateInput extends ProductCreateInput {}

export interface CreateProductRequest extends ProductCreateInput {}
export interface CreateProductRequest extends ProductCreateInput {}
export interface UpdateProductRequest extends ProductUpdateInput {}

export interface GetAllProductsResponse extends ListResponse<Product> {}
export interface GetProductByIdResponse extends Product {}
export interface CreateProductResponse extends GetProductByIdResponse {}
export interface UpdateProductResponse extends GetProductByIdResponse {}
