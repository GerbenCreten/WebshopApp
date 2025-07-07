import type { Entity } from './common';

export interface SellerApplication extends Entity {
  user: {
    id: number;
    name: string;
    email: string;
  };
  message: string;
  createdAt: string;
}

export interface CreateSellerApplicationRequest {
  message: string;
}

export interface SellerApplicationListResponse {
  items: SellerApplication[];
}
