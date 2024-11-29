import supertest from 'supertest'; // 👈 1
import createServer from '../../src/createServer'; // 👈 1
import type { Server } from '../../src/createServer'; // 👈 3
//import product from '../../src/rest/product';
import { prisma } from '../../src/data';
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
  users : [
    {
      id: 1,
      email: 'alice@gmail.com',
      name: 'alicesmith',
      huisnummer: 1,
      straat: 'Kerkstraat',
      postcode: '1234AB',
      stad: 'Amsterdam',
      land: 'Nederland',
    },
    {
      id: 2,
      email: 'bob@gmail.com',
      name: 'bobsmith',
      huisnummer: 10,
      straat: 'Hoogstraat',
      postcode: '2000',
      stad: 'Antwerpen',
      land: 'België',
    },
    {
      id: 3,
      email: 'charlotte@gmail.com',
      name: 'charlottesmith',
      huisnummer: 22,
      straat: 'Nieuwstraat',
      postcode: '1000',
      stad: 'Brussel',
      land: 'België',
    },
  ],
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
  users: [1, 2, 3],
  categories: [1, 2],
};

describe('Products', () => {
  let server: Server;
  let request: supertest.Agent;

  beforeAll(async () => {
    server = await createServer(); // 👈 5
    request = supertest(server.getApp().callback()); 
    await prisma.user.createMany({data : data.users});
    await prisma.category.createMany({data : data.categories});
    await prisma.product.createMany({data : data.products});

  });

  afterAll(async () => {
    await prisma.product.deleteMany({where : {id : {in : dataToDelete.products}}});
    await prisma.user.deleteMany({where : {id : {in : dataToDelete.users}}});
    await prisma.category.deleteMany({where : {id : {in : dataToDelete.categories}}});
    await server.stop();

  });

  const url = '/api/products'; 
  describe('GET /api/products', () => {
    it('should 200 and return all products', async () => {
      const response = await request.get(url); 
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
            name: 'alicesmith',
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
            name: 'bobsmith',
          },
        },
      
      ]);
    });
  });
});
