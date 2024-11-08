import type { Entity } from './common';

export interface Product extends Entity {
  name: string;
  description: string;
  price: number;
  imgUrl: string;
  categoryID: number;
  sellerID: number;
}

export interface ProductCreateInput {
  name: string;
  description: string;
  price: number;
  imgUrl: string;
  categoryID: number;
  sellerID: number;
}

export interface ProductUpdateInput extends ProductCreateInput {}
