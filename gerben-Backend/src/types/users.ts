import type { Prisma } from '@prisma/client';
import type { Entity, ListResponse } from './common';

export interface User extends Entity {
  roles: Prisma.JsonValue;
  password_hash: string;
  name: string;
  email: string;
  huisnummer: number;
  straat: string;
  postcode: string;
  stad: string;
  land: string;
}

export interface UserCreateInput {
  name: string;
  password: string;
  email: string;
  huisnummer: number;
  straat: string;
  postcode: string;
  stad: string;
  land: string;
}
export interface LoginRequest {
  email: string;
  password: string;
}
export interface GetUserRequest {
  id: number | 'me'; // 👈
}
export interface LoginResponse {
  token: string;
}
export interface RegisterUserRequest{
  name: string;
  password: string;
  email: string;
  huisnummer: number;
  straat: string;
  postcode: string;
  stad: string;
  land: string;
}
export interface UserUpdateInput
  extends Pick<UserCreateInput, 'name' | 'email' | 'huisnummer' | 'straat' | 'land' | 'postcode' | 'stad'> {}
export interface PublicUser extends Pick<User, 'id' | 'name' | 'email'> {}
export interface UserDetailed extends Pick<User, 'id' | 'name' |
 'email' | 'roles' | 'huisnummer' | 'straat' | 'stad' | 'postcode' | 'land'> {}
export interface PublicUserRoles extends Pick<User, 'id' | 'roles'> {}

export interface UserUpdateInput extends UserCreateInput {}

export interface CreateUserRequest extends UserCreateInput {}
export interface UpdateUserRequest extends UserUpdateInput {}

export interface GetAllUsersResponse extends ListResponse<User> {}
export interface GetUserByIdResponse extends User {}
export interface CreateUserResponse extends GetUserByIdResponse {}
export interface UpdateUserResponse extends GetUserByIdResponse {}
