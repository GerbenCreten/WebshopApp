import type { Entity, ListResponse } from './common';

export interface Category extends Entity {
  categoryID: number;
  name: string;
  description: string;
  imgUrl: string | null;

}

export interface CategoryCreateInput {
  name: string;
  description: string;
  imgUrl: string | null;
}

export interface CategoryUpdateInput extends CategoryCreateInput {}

export interface CreateCategoryRequest extends CategoryCreateInput {}
export interface CreateCategoryRequest extends CategoryCreateInput {}
export interface UpdateCategoryRequest extends CategoryUpdateInput {}

export interface GetAllCategoriesResponse extends ListResponse<Category> {}
export interface GetCategoryByIdResponse extends Category {}
export interface CreateCategoryResponse extends GetCategoryByIdResponse {}
export interface UpdateCategoryResponse extends GetCategoryByIdResponse {}

