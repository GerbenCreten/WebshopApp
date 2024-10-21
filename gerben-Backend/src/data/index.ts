import { PrismaClient } from '@prisma/client';
import { getLogger } from '../core/logging';

export const prisma = new PrismaClient();

export async function initializeData(): Promise<void> {
  getLogger().info('Initializing connection to the db');
    
  await prisma.$connect();

  getLogger().info('Connection to the db has been established');
}

export async function shutDownData(): Promise<void> {
  getLogger().info('Closing connection to the db');
    
  await prisma.$disconnect();
    
  getLogger().info('Connection to the db has been closed');
}

