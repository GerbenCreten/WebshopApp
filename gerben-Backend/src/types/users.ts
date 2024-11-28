import type { Entity, ListResponse } from './common';

export interface User extends Entity {
  role: string;
  name: string;
  email: string;
  huisnummer: number;
  straat: string;
  postcode: string;
  stad: string;
  land: string;
}

export interface UserCreateInput {
  role: string;
  name: string;
  email: string;
  huisnummer: number;
  straat: string;
  postcode: string;
  stad: string;
  land: string;
}
export type ProductWithDetails = {
  id: number;
  name: string;
  description: string;
  price: number;
  imgUrl: string;
  category: {
    id: number;
    name: string;
  };
  user: {
    id: number;
    name: string;
  };
};
export interface UserUpdateInput extends UserCreateInput {}

export interface CreateUserRequest extends UserCreateInput {}
export interface UpdateUserRequest extends UserUpdateInput {}

export interface GetAllUsersResponse extends ListResponse<User> {}
export interface GetUserByIdResponse extends User {}
export interface CreateUserResponse extends GetUserByIdResponse {}
export interface UpdateUserResponse extends GetUserByIdResponse {}
