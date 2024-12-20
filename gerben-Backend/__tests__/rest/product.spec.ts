import type supertest from 'supertest'; // 👈 1
// import createServer from '../../src/createServer'; // 👈 1
// import type { Server } from '../../src/createServer'; // 👈 3
//import product from '../../src/rest/product';
import { prisma } from '../../src/data';
import withServer from '../helpers/withServer'; // 👈 2
import { login, loginAdmin, loginSeller } from '../helpers/login'; // 👈 3
// import testAuthHeader from '../helpers/testAuthHeader';
// import { before } from 'node:test';
// import { after } from 'node:test';
// Test data
const data = {
  products: [
    {
      id: 1,
      name: 'Product 1',
      description: 'Description for product 1',
      price: 10.0,
      imgUrl: 'http://example.com/product1.jpg',
      category_id: 1,
      user_id: 1,
    },
    {
      id: 2,
      name: 'Product 2',
      description: 'Description for product 2',
      price: 20.0,
      imgUrl: 'http://example.com/product2.jpg',
      category_id: 2,
      user_id: 2,
    },
  ],
  // users : [
  //   {
  //     id: 1,
  //     email: 'alice@gmail.com',
  //     name: 'alicesmith',
  //     huisnummer: 1,
  //     straat: 'Kerkstraat',
  //     postcode: '1234AB',
  //     stad: 'Amsterdam',
  //     land: 'Nederland',
  //   },
  //   {
  //     id: 2,
  //     email: 'bob@gmail.com',
  //     name: 'bobsmith',
  //     huisnummer: 10,
  //     straat: 'Hoogstraat',
  //     postcode: '2000',
  //     stad: 'Antwerpen',
  //     land: 'België',
  //   },
  //   {
  //     id: 3,
  //     email: 'charlotte@gmail.com',
  //     name: 'charlottesmith',
  //     huisnummer: 22,
  //     straat: 'Nieuwstraat',
  //     postcode: '1000',
  //     stad: 'Brussel',
  //     land: 'België',
  //   },
  // ],
  categories: [
    {
      id: 1,
      name: 'Electronics',
      description: 'Electronic devices',
      imgUrl: 'https://via.placeholder.com/150',
    },
    {
      id: 2,
      name: 'Clothing',
      description: 'Clothing items',
      imgUrl: 'https://via.placeholder.com/150',
    },
  ],
};
const dataToDelete = {
  products: [1, 2],
  // users: [1, 2, 3],
  categories: [1, 2],
};

describe('Products', () => {
  let request: supertest.Agent;
  let authHeader: string;
  let adminAuthHeader: string;
  let sellerAuthHeader: string; 
  withServer((r) => (request = r));

  beforeAll(async () => {
    await prisma.category.createMany({data : data.categories});
    authHeader = await login(request);
    adminAuthHeader = await loginAdmin(request);
    sellerAuthHeader = await loginSeller(request);
  });
  afterAll(async () => {
    await prisma.category.deleteMany({where : {id : {in : dataToDelete.categories}}});
  });
  const url = '/api/products'; 
  // getall
  describe('GET /api/products', () => {
    beforeAll(async () => {
      await prisma.product.createMany({data : data.products});
  
    });
  
    afterAll(async () => {
      await prisma.product.deleteMany({where : {id : {in : dataToDelete.products}}});
    });
    it('should 200 and return all products', async () => {
      const response = await request.get(url).set('Authorization', authHeader);
      expect(response.status).toBe(200); 
      expect(response.body.items).toHaveLength(2);
      
      expect(response.body.items).toEqual([
        {
          id: 1,
          name: 'Product 1',
          description: 'Description for product 1',
          price: 10.0,
          imgUrl: 'http://example.com/product1.jpg',
          category: {
            id: 1,
            name: 'Electronics',
          },
          user: {
            id: 1,
            name: 'Test User',
          },
        },
        {
          id: 2,
          name: 'Product 2',
          description: 'Description for product 2',
          price: 20.0,
          imgUrl: 'http://example.com/product2.jpg',
          category: {
            id: 2,
            name: 'Clothing',
          },
          user: {
            id: 2,
            name: 'Admin User',
          },
        },    
      ]);
    });
  });
  // get by id
  describe('GET /api/products/:id', () => {
    beforeAll(async () => {
      await prisma.product.createMany({data : data.products});
  
    });
  
    afterAll(async () => {
      await prisma.product.deleteMany({where : {id : {in : dataToDelete.products}}});

    });
    it('should 200 and return a product', async () => {
      
      const response = await request.get(`${url}/1`).set('Authorization', authHeader); 
      expect(response.status).toBe(200); 
      expect(response.body).toEqual({
        id: 1,
        name: 'Product 1',
        description: 'Description for product 1',
        price: 10.0,
        imgUrl: 'http://example.com/product1.jpg',
        category: {
          id: 1,
          name: 'Electronics',
        },
        user: {
          id: 1,
          name: 'Test User',
        },
      });
    });
    it('should 404 if product not found', async () => {
      const response = await request.get(`${url}/999`).set('Authorization', authHeader);
      expect(response.body).toEqual(expect.objectContaining({
        message: 'No product with this id exists',
        code: 'NOT_FOUND',
      }));
    });

    //post
    describe('POST /api/products', () => {

      afterAll(async () => {
        await prisma.product.deleteMany({});
      });
      it('should 201 and create a product', async () => {
        const newProduct = {
          id: 10,
          name: 'Product 3',
          description: 'Description for product 3',
          price: 30.0,
          imgUrl: 'http://example.com/product3.jpg',
          category_id: 1,
        };
        const response = await request.post(url).send(newProduct).set('Authorization', sellerAuthHeader);; 
        expect(response.status).toBe(201); 
        expect(response.body).toEqual({
          id: 10,
          name: 'Product 3',
          description: 'Description for product 3',
          price: 30.0,
          imgUrl: 'http://example.com/product3.jpg',
          category_id: 1,
          user_id: 3,
        });
      });

      it('should 201 and create a product without an ID', async () => {
        const newProduct = {
          name: 'Product 4',
          description: 'Description for product 4',
          price: 40.0,
          imgUrl: 'http://example.com/product4.jpg',
          category_id: 1,
          user_id: 1,
        };
        const response = await request.post(url).send(newProduct).set('Authorization', adminAuthHeader);; 
        expect(response.status).toBe(201); 
        expect(response.body).toEqual({
          id: expect.any(Number),
          name: 'Product 4',
          description: 'Description for product 4',
          price: 40.0,
          imgUrl: 'http://example.com/product4.jpg',
          category_id: 1,
          user_id: 1,
        });
      });
    });

    // put
    describe('PUT /api/products/:id', () => {
      beforeAll(async () => {
        await prisma.product.createMany({data : data.products});
    
      });
    
      afterAll(async () => {
        await prisma.product.deleteMany({where : {id : {in : dataToDelete.products}}});
      });
      it('should 200 and update a product', async () => {
        const updatedProduct = {
          name: 'Product 1 Updated',
          description: 'Description for product 1 updated',
          price: 15.0,
          imgUrl: 'http://example.com/product1-updated.jpg',
          category_id: 2,
          user_id: 2,
        };
        const response = await request.put(`${url}/1`).send(updatedProduct).set('Authorization', adminAuthHeader);; 
        expect(response.status).toBe(200); 
        expect(response.body).toEqual({
          id: 1,
          name: 'Product 1 Updated',
          description: 'Description for product 1 updated',
          price: 15.0,
          imgUrl: 'http://example.com/product1-updated.jpg',
          category_id: 2,
          user_id: 2,
        });
      });
    });
    //delete
    describe('DELETE /api/products/:id', () => {
      beforeAll(async () => {
        await prisma.product.createMany({data : data.products});
    
      });
    
      afterAll(async () => {
        await prisma.product.deleteMany({where : {id : {in : dataToDelete.products}}});
      });
      it('should 204 and delete a product', async () => {
        const response = await request.delete(`${url}/1`).set('Authorization', authHeader);; 
        expect(response.status).toBe(204); 
      });
    });
  });
  describe('DELETE /api/products/:id', () => {
    beforeAll(async () => {
      await prisma.product.createMany({data : data.products});
  
    });
  
    afterAll(async () => {
      await prisma.product.deleteMany({});
    });
    it('should 204 and delete a product', async () => {
      const response = await request.delete(`${url}/1`).set('Authorization', adminAuthHeader);; 
      expect(response.status).toBe(204); 
    });
    it('should 404 if product not found', async () => {
      const response = await request.delete(`${url}/999`).set('Authorization', adminAuthHeader);; 
      expect(response.body).toEqual(expect.objectContaining({
        message: 'No product with this id exists',
        code: 'NOT_FOUND',
      }));
    });
  });
  //TODO: invoertesten
});
