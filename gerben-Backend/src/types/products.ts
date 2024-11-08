import type { Category } from '@prisma/client';
import type { Entity , ListResponse} from './common';

export interface Product extends Entity {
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

