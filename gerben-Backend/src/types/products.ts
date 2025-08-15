import type { Category } from './categories';
import type { User } from './users'; 
import type { Entity, ListResponse } from './common';

export interface Product extends Entity {
  name: string;
  description: string;
  price: number;
  imgUrl: string;
  user: Pick<User, 'id' | 'name'>;
  category: Pick<Category, 'id' | 'name'>;
}

export interface ProductCreateInput {
  name: string;
  description: string;
  price: number;
  imgUrl: string;
  category_id: number;
  user_id: number;
  unitsInStock: number;
}
export interface CreateProductResponse {
  name: string;
  description: string;
  price: number;
  imgUrl: string;
  category_id: number;
  user_id: number;
  error?: string;

}
export interface ProductUpdateInput extends ProductCreateInput {}

export interface CreateProductRequest extends ProductCreateInput {}
export interface UpdateProductRequest extends ProductUpdateInput {}

export interface GetAllProductsResponse extends ListResponse<Product> {}
export interface GetProductByIdResponse extends Product {}
export interface UpdateProductResponse extends CreateProductResponse {}

export interface ProductWithDetails  extends Entity {
  name: string;
  description: string;
  price: number;
  imgUrl: string;
  unitsInStock: number;
  category: {
    id: number;
    name: string;
  };
  user: {
    id: number;
    name: string;
  };
};
