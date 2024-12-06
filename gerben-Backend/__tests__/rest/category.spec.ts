import supertest from 'supertest'; // 👈 1
import createServer from '../../src/createServer'; // 👈 1
import type { Server } from '../../src/createServer';
import { prisma } from '../../src/data';

const data = {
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
    {
      id: 3,
      name: 'Books',
      description: 'Books and literature',
      imgUrl: 'https://via.placeholder.com/150',
    }],
};
const dataToDelete = {
  categories: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
};

describe('Categories', () => {
  let server: Server;
  let request: supertest.Agent;
  const url = '/api/categories'; 

  beforeAll(async () => {
    server = await createServer();
    request = supertest(server.getApp().callback());
  });
  afterAll(async () => {
    await server.stop();
  });

  describe('GET /api/categories', () => {
    beforeAll(async () => {
      await prisma.category.deleteMany({});
      await prisma.category.createMany({data : data.categories});
    });
    
    afterAll(async () => {
      await prisma.category.deleteMany({where : {id : {in : dataToDelete.categories}}});
    });
    
    it('should 200 and return all categories', async () => {
      const response = await request.get(url); 
      expect(response.status).toBe(200); 
      expect(response.body.items).toHaveLength(3);
        
      expect(response.body.items).toEqual([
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
        {
          id: 3,
          name: 'Books',
          description: 'Books and literature',
          imgUrl: 'https://via.placeholder.com/150',
        },
      ]);
    });

  });

  describe('GET /api/categories/:id', () => {
    beforeAll(async () => {
      await prisma.category.createMany({data : data.categories});
    });
    
    afterAll(async () => {
      await prisma.category.deleteMany({where : {id : {in : dataToDelete.categories}}});
    });
    it('should 200 and return the category', async () => {
      const response = await request.get(`${url}/1`);
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        id: 1,
        name: 'Electronics',
        description: 'Electronic devices',
        imgUrl: 'https://via.placeholder.com/150',
      });
    });
    it('should 404 if the category does not exist', async () => {
      const response = await request.get(`${url}/4`);
      expect(response.body).toEqual(expect.objectContaining({
        message: 'No category with this id exists',
        code: 'NOT_FOUND',
      }));
    });
  });
  
  describe('POST /api/categories', () => {
    afterAll(async () => {
      await prisma.category.deleteMany({where : {id : {in : dataToDelete.categories}}});
    });
    it('should 201 and return the created category', async () => {
      const newCategory = {
        id: 4,
        name: 'New Category',
        description: 'New Category Description',
        imgUrl: 'https://via.placeholder.com/150',
      };
      const response = await request.post(url).send(newCategory);
      expect(response.status).toBe(201);
      expect(response.body).toEqual({
        ...newCategory,
      });
    });
    //TODO: add test for invalid input
  });

  // delete
  describe('DELETE /api/categories/:id', () => {
    beforeAll(async () => {
      await prisma.category.createMany({data : data.categories});
    });
    afterAll(async () => {
      await prisma.category.deleteMany({where : {id : {in : dataToDelete.categories}}});
    });
    it('should 204 and delete the category', async () => {
      const response = await request.delete(`${url}/1`);
      expect(response.status).toBe(204);
      const categories = await prisma.category.findMany();
      expect(categories).toHaveLength(2); 
    });
    it('should 404 if the category does not exist', async () => {
      const response = await request.delete(`${url}/400`);
      expect(response.body).toEqual(expect.objectContaining({
        message: 'No category with this id exists',
        code: 'NOT_FOUND',
      }));
    });
  });
});

