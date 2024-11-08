import type { Entity } from './common';

export interface Place extends Entity {
  name: string;
  description: string;
  price: number;
  imgUrl: string;
  categoryID: number;
  sellerID: number;
}
