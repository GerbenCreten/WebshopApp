import supertest from 'supertest'; // 👈 1
import createServer from '../../src/createServer'; // 👈 1
import type { Server } from '../../src/createServer'; // 👈 3

describe('Products', () => {
  let server: Server;
  let request: supertest.Agent;

  beforeAll(async () => {
    server = await createServer(); // 👈 5
    request = supertest(server.getApp().callback()); 
  });

  afterAll(async () => {
    await server.stop();
  });

  const url = '/api/products'; 
  describe('GET /api/products', () => {
    // 👇 2
    it('should 200 and return all products', async () => {
      const response = await request.get(url); // 👈 3
      expect(response.status).toBe(200); // 👈 4
    });
  });
});
