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
    // Create categories
    for (const category of data.category) {
      await prisma.category.create({ data: category });
    }
    // Create products
    await prisma.product.createMany({
      data: data.products,
    });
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
  });
  describe('test logins', () => {
    it('should login as seller', async () => {
      expect(sellerToken).toBeDefined();
      expect(userToken).toBeDefined();
      expect(adminToken).toBeDefined();
      console.log('Seller Token:', sellerToken);
      console.log('User Token:', userToken);
      console.log('Admin Token:', adminToken);
    });
  });
  describe('Product API endpoints', () => {
    it('should get all products', async () => {
      const res = await request(app.callback())
        .get('/api/products')
        .set('Authorization', `Bearer ${userToken}`);
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.items)).toBe(true);
      expect(res.body.items.length).toBeGreaterThanOrEqual(4);
    });

    it('should get a product by id', async () => {
      const res = await request(app.callback())
        .get('/api/products/1')
        .set('Authorization', `Bearer ${userToken}`);
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('id', 1);
      expect(res.body).toHaveProperty('name', 'Smartphone');
    });

    it('should return 404 for non-existing product', async () => {
      const res = await request(app.callback())
        .get('/api/products/9999')
        .set('Authorization', `Bearer ${userToken}`);
      expect(res.status).toBe(404);
    });

    it('should create a product as seller', async () => {
      const newProduct = {
        name: 'Headphones',
        description: 'Noise cancelling',
        price: 199.99,
        imgUrl: 'https://via.placeholder.com/150',
        category_id: 1,
        user_id: 1,
        unitsInStock: 10,
      };
      const res = await request(app.callback())
        .post('/api/products')
        .set('Authorization', `Bearer ${sellerToken}`)
        .send(newProduct);
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('id');
      expect(res.body).toHaveProperty('name', 'Headphones');
    });

    it('should not allow user to create a product', async () => {
      const newProduct = {
        name: 'Tablet',
        description: 'Android tablet',
        price: 299.99,
        imgUrl: 'https://via.placeholder.com/150',
        category_id: 1,
        unitsInStock: 5,
      };
      const res = await request(app.callback())
        .post('/api/products')
        .set('Authorization', `Bearer ${userToken}`)
        .send(newProduct);
      expect(res.status).toBe(403);
    });

    it('should update a product as seller', async () => {
      const res = await request(app.callback())
        .put('/api/products/1')
        .set('Authorization', `Bearer ${sellerToken}`)
        .send({
          name: 'Smartphone Pro',
          description: 'Latest model smartphone',
          price: 699.99,
          imgUrl: 'https://via.placeholder.com/150',
          category_id: 1,
          user_id: 1,
          unitsInStock: 50,
        });
      expect([200, 204]).toContain(res.status);
    });

    it('should not allow user to update a product', async () => {
      const res = await request(app.callback())
        .put('/api/products/1')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ name: 'Hacked' });
      expect(res.status).toBe(403);
    });

    it('should delete a product as seller', async () => {
      // First, create a product to delete
      const createRes = await request(app.callback())
        .post('/api/products')
        .set('Authorization', `Bearer ${sellerToken}`)
        .send({
          name: 'ToDelete',
          description: 'To be deleted',
          price: 10,
          imgUrl: 'https://via.placeholder.com/150',
          category_id: 1,
          user_id: 1,
          unitsInStock: 1,
        });
      const productId = createRes.body.id;
      const res = await request(app.callback())
        .delete(`/api/products/${productId}`)
        .set('Authorization', `Bearer ${sellerToken}`);
      expect([200, 204]).toContain(res.status);
    });

    it('should not allow user to delete a product', async () => {
      const res = await request(app.callback())
        .delete('/api/products/1')
        .set('Authorization', `Bearer ${userToken}`);
      expect(res.status).toBe(403);
    });

    it('should return 400 for invalid product creation', async () => {
      const res = await request(app.callback())
        .post('/api/products')
        .set('Authorization', `Bearer ${sellerToken}`)
        .send({});
      expect(res.status).toBe(400);
    });
  });
});
