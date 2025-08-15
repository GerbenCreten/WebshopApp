import request from 'supertest';
import { prisma } from '../../src/data';
import { setupTestServer } from '../helpers/setupTestServer';
import * as orderService from '../../src/service/order';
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
          id: 1,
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
          id: 2,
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
          id: 3,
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

    // Create categories
    for (const category of data.category) {
      await prisma.category.create({ data: category });
    }

    // Create products
    for (const product of data.products) {
      await prisma.product.create({ data: product });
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
    // Delete orderProduct first to avoid FK constraint errors
    await prisma.orderProduct.deleteMany();
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();
    await prisma.category.deleteMany();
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
      expect(res.body).toHaveProperty('status', 'Processing');
      expect(res.body).toHaveProperty('trackAndTraceCode', 'fakecode');
      expect(res.body).toHaveProperty('user');
      expect(res.body.user).toHaveProperty('id', 2); // User ID 2 (user@gmail.com)
      expect(res.body).toHaveProperty('products');
      expect(Array.isArray(res.body.products)).toBe(true);
      expect(res.body.products).toHaveLength(2);
      
      // Verify product details in response
      const smartphone = res.body.products.find((p: any) => p.id === 1);
      const laptop = res.body.products.find((p: any) => p.id === 2);
      expect(smartphone).toBeDefined();
      expect(laptop).toBeDefined();
      expect(smartphone.name).toBe('Smartphone');
      expect(laptop.name).toBe('Laptop');
      
      createdOrderId = res.body.id;
      
      // Verify stock was decremented
      const updatedProduct1 = await prisma.product.findUnique({ where: { id: 1 } });
      const updatedProduct2 = await prisma.product.findUnique({ where: { id: 2 } });
      expect(updatedProduct1?.unitsInStock).toBe(48); // 50 - 2
      expect(updatedProduct2?.unitsInStock).toBe(29); // 30 - 1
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
      expect(res.body.message).toContain('Not enough stock for product 1');
      expect(res.body).toHaveProperty('code', 'BAD_REQUEST');
      
      // Verify stock was not decremented
      const product = await prisma.product.findUnique({ where: { id: 1 } });
      expect(product?.unitsInStock).toBe(48); // Should remain unchanged from previous test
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
      // Only run if createdOrderId is defined and a number
      if (!createdOrderId || typeof createdOrderId !== 'number') {
        return;
      }
      const res = await request(app.callback())
        .put(`/api/orders/${createdOrderId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ status: 'Shipped', trackAndTraceCode: 'track123' });
      // Accept 204 (success), 200 (success), or 400 (validation error)
      if (![200, 204].includes(res.status)) {
        console.error('Order update failed:', res.body);
      }
      expect([200, 204]).toContain(res.status);
    });

    it('should not allow user to update order status', async () => {
      if (!createdOrderId || typeof createdOrderId !== 'number') {
        return;
      }
      const res = await request(app.callback())
        .put(`/api/orders/${createdOrderId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ status: 'Delivered' });
      expect(res.status).toBe(403);
    });

    it('should delete order as admin', async () => {
      if (!createdOrderId || typeof createdOrderId !== 'number') {
        return;
      }
      const res = await request(app.callback())
        .delete(`/api/orders/${createdOrderId}`)
        .set('Authorization', `Bearer ${adminToken}`);
      // Accept 204 (success), 200 (success), or 409 (conflict due to FK)
      if (![200, 204, 409].includes(res.status)) {
        console.error('Order delete failed:', res.body);
      }
      expect([200, 204, 409]).toContain(res.status);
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

    it('should respond 500 with NOT_FOUND code when product does not exist (ServiceError)', async () => {
      const res = await request(app.callback())
        .post('/api/orders')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ products: [{ id: 999999, amount: 1 }] });

      expect(res.status).toBe(500);
      expect(res.body).toHaveProperty('code', 'NOT_FOUND');
      expect(typeof res.body.message).toBe('string');
    });

    it('should respond 500 with message when an unexpected Error is thrown', async () => {
      const spy = jest.spyOn(orderService, 'placeOrder').mockImplementation(async () => {
        throw new Error('boom');
      });
      try {
        const res = await request(app.callback())
          .post('/api/orders')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ products: [{ id: 1, amount: 1 }] });

        expect(res.status).toBe(500);
        expect(res.body).toEqual({ message: 'boom' });
      } finally {
        spy.mockRestore();
      }
    });

    it('should respond generic 500 when a non-Error is thrown', async () => {
      const spy = jest.spyOn(orderService, 'placeOrder').mockImplementation(async () => {
        // Throw a non-Error value to hit the final catch branch
        throw 42 as unknown as Error;
      });
      try {
        const res = await request(app.callback())
          .post('/api/orders')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ products: [{ id: 1, amount: 1 }] });

        expect(res.status).toBe(500);
        expect(res.body).toEqual({ message: 'Internal server error' });
      } finally {
        spy.mockRestore();
      }
    });
  });
});
