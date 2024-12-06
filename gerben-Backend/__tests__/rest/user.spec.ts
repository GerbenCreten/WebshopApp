import supertest from 'supertest';
import createServer from '../../src/createServer'; // 👈 1
import type { Server } from '../../src/createServer';
import { prisma } from '../../src/data';

const data = {
  users : [
    {
      id: 1,
      email: 'alice@gmail.com',
      role: 'user',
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
      role: 'user',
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
      role: 'seller',
      name: 'charlottesmith',
      huisnummer: 22,
      straat: 'Nieuwstraat',
      postcode: '1000',
      stad: 'Brussel',
      land: 'België',
    },
  ],
};

const dataToDelete = {
  users: [1, 2, 3],
};

describe('Users', () => {
  let server: Server;
  let request: supertest.Agent;
  beforeAll(async () => {
    server = await createServer();
    request = supertest(server.getApp().callback());
  });

  afterAll(async () => {
    await server.stop();
  });
  
  const url = '/api/users'; 

  describe('GET /api/users', () => {
    beforeAll(async () => {
      await prisma.user.createMany({data : data.users});
    });
    afterAll(async () => {
      await prisma.user.deleteMany({where: {id: {in: dataToDelete.users}}});
    });
    it('should 200 and return all users', async () => {
      const response = await request.get(url); 
      expect(response.status).toBe(200); 
      expect(response.body.items).toHaveLength(3);
      
      expect(response.body.items).toEqual([
        {
          id: 1,
          email: 'alice@gmail.com',
          role: 'user',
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
          role: 'user',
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
          role: 'seller',
          name: 'charlottesmith',
          huisnummer: 22,
          straat: 'Nieuwstraat',
          postcode: '1000',
          stad: 'Brussel',
          land: 'België',
        }]);
    });
  });
});
