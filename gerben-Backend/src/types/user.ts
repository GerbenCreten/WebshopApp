import type { Entity, ListResponse } from './common';

export interface User extends Entity {
  userID: number;
  role: string;
  firstName: string;
  lastName: string;
  email: string;
  huisnummer: number;
  straat: string;
  postcode: string;
  stad: string;
  land: string;
}

export interface UserCreateInput {
  role: string;
  firstName: string;
  lastName: string;
  email: string;
  huisnummer: number;
  straat: string;
  postcode: string;
  stad: string;
  land: string;
}

export interface UserUpdateInput extends UserCreateInput {}

export interface CreateUserRequest extends UserCreateInput {}
export interface UpdateUserRequest extends UserUpdateInput {}

export interface GetAllUsersResponse extends ListResponse<User> {}
export interface GetUserByIdResponse extends User {}
export interface CreateUserResponse extends GetUserByIdResponse {}
export interface UpdateUserResponse extends GetUserByIdResponse {}
