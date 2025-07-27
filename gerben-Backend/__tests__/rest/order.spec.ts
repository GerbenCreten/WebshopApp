import request from 'supertest';
import { prisma } from '../../src/data';
import { setupTestServer } from '../helpers/setupTestServer';
// import { createTestUser } from '../helpers/setupTestServer';
import Role from '../../src/core/roles';
import { hashPassword } from '../../src/core/password';
// import { login } from '../helpers/login';
// import exp from 'node:constants';

describe('Product API', () => {
  let app: any;
  let sellerToken: string;
  let userToken: string;
  let adminToken: string;

  beforeAll(async () => {
    const passwordhash = await hashPassword('wachtwoord');

    const data = {
      user: [
        {
          roles: JSON.stringify([Role.USER, Role.SELLER]),
          email: 'seller@gmail.com',
          password_hash: passwordhash,
          name: 'seller',
          huisnummer: 22,
          straat: 'Nieuwstraat',
          postcode: '1000',
          stad: 'Brussel',
          land: 'België',
        },
        {
          roles: JSON.stringify([Role.USER]),
          email: 'user@gmail.com',
          password_hash: passwordhash,
          name: 'user',
          huisnummer: 5,
          straat: 'Stationsstraat',
          postcode: '3000',
          stad: 'Leuven',
          land: 'België',
        },
        {
          roles: JSON.stringify([Role.ADMIN, Role.USER]),
          email: 'admin@gmail.com',
          password_hash: passwordhash,
          name: 'admin',
          huisnummer: 10,
          straat: 'Hoogstraat',
          postcode: '2000',
          stad: 'Antwerpen',
          land: 'België',
        },      
      ],
      category: [
        {
          id: 1,
          name: 'Electronics',
          description: 'Devices and gadgets',
          imgUrl: 'https://example.com/electronics.jpg',
        },
        {
          id: 2,
          name: 'Books',
          description: 'Various genres of books',
          imgUrl: 'https://example.com/books.jpg',
        },
      ],
      products: [
        {
          id: 1,
          name: 'Smartphone',
          description: 'Latest model smartphone',
          price: 699.99,
          imgUrl: 'https://via.placeholder.com/150',
          category_id: 1,
          user_id: 1,
          unitsInStock: 50,
        },
        {
          id: 2,
          name: 'Laptop',
          description: 'High performance laptop',
          price: 1299.99,
          imgUrl: 'https://via.placeholder.com/150',
          category_id: 1,
          user_id: 1,
          unitsInStock: 30,
        },
        {
          id: 3,
          name: 'T-shirt',
          description: 'Comfortable cotton t-shirt',
          price: 19.99,
          imgUrl: 'https://via.placeholder.com/150',
          category_id: 2,
          user_id: 1,
          unitsInStock: 100,
        },
        {
          id: 4,
          name: 'Blender',
          description: 'Powerful kitchen blender',
          price: 49.99,
          imgUrl: 'https://via.placeholder.com/150',
          category_id: 2,
          user_id: 1,
          unitsInStock: 25,
        }],
    };
    app = await setupTestServer();
    // Create users one by one to ensure they are available for login
    for (const user of data.user) {
      await prisma.user.create({ data: user });
    }
    const loginResponseSeller = await request(app.callback())
      .post('/api/sessions')
      .send({ email: 'seller@gmail.com', password: 'wachtwoord' });
    sellerToken = loginResponseSeller.body.token;

    const loginResponseUser = await request(app.callback())
      .post('/api/sessions')
      .send({ email: 'user@gmail.com', password: 'wachtwoord' });
    userToken = loginResponseUser.body.token;

    const loginResponseAdmin = await request(app.callback())
      .post('/api/sessions')
      .send({ email: 'admin@gmail.com', password: 'wachtwoord' });
    adminToken = loginResponseAdmin.body.token;
    
  }, 20000);
  afterAll(async () => {
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();
    await prisma.category.deleteMany();
    await prisma.order.deleteMany();
  });

  describe('Order API endpoints', () => {
    let createdOrderId: number;
    it('should place an order as user', async () => {
      const res = await request(app.callback())
        .post('/api/orders')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          products: [
            { id: 1, amount: 2 },
            { id: 2, amount: 1 },
          ],
        });
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('id');
      expect(res.body.products.length).toBe(2);
      createdOrderId = res.body.id;
    });

    it('should not place an order with insufficient stock', async () => {
      const res = await request(app.callback())
        .post('/api/orders')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          products: [
            { id: 1, amount: 9999 },
          ],
        });
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('message');
    });

    it('should get user orders (as user)', async () => {
      const res = await request(app.callback())
        .get('/api/orders/me')
        .set('Authorization', `Bearer ${userToken}`);
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('should get all orders as admin', async () => {
      const res = await request(app.callback())
        .get('/api/orders')
        .set('Authorization', `Bearer ${adminToken}`);
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('should get orders by seller id as seller', async () => {
      const res = await request(app.callback())
        .get('/api/orders/seller/me')
        .set('Authorization', `Bearer ${sellerToken}`);
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('should update order status as admin', async () => {
      const res = await request(app.callback())
        .put(`/api/orders/${createdOrderId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ status: 'Shipped', trackAndTraceCode: 'track123' });
      expect([200, 204]).toContain(res.status);
    });

    it('should not allow user to update order status', async () => {
      const res = await request(app.callback())
        .put(`/api/orders/${createdOrderId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ status: 'Delivered' });
      expect(res.status).toBe(403);
    });

    it('should delete order as admin', async () => {
      const res = await request(app.callback())
        .delete(`/api/orders/${createdOrderId}`)
        .set('Authorization', `Bearer ${adminToken}`);
      expect([200, 204]).toContain(res.status);
    });

    it('should not allow user to delete order', async () => {
      // Place a new order to try to delete
      const orderRes = await request(app.callback())
        .post('/api/orders')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ products: [{ id: 1, amount: 1 }] });
      const orderId = orderRes.body.id;
      const res = await request(app.callback())
        .delete(`/api/orders/${orderId}`)
        .set('Authorization', `Bearer ${userToken}`);
      expect(res.status).toBe(403);
    });
  });
});
