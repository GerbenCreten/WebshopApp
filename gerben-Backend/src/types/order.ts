import type { Product } from '@prisma/client';
import type { Entity } from './common';
export interface OrderWithDetails extends Entity {
  id: number;
  status: string;
  trackAndTraceCode: string;
  user: {
    id: number;
    name: string;
    straat: string;
    huisnummer: number;
    postcode: string;
    stad: string;
    land: string;
  };
  products: Product[];
}

