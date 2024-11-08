import type { Entity } from './common';

export interface Category extends Entity {
  categoryID: number;
  name: string;
  description: string;
  imgUrl: string;

}

export interface CategoryCreateInput {
  name: string;
  description: string;
  imgUrl: string | null;
}

export interface CategoryUpdateInput extends CategoryCreateInput {}
