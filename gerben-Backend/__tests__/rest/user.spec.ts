import supertest from 'supertest';
import createServer from '../../src/createServer';
import type { Server } from '../../src/createServer';
import { prisma } from '../../src/data';

const data = {
  users: [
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
};

describe('Users', () => {
  let server: Server;
  let request: supertest.Agent;

  beforeAll(async () => {
    server = await createServer();
    request = supertest(server.getApp().callback());
    await prisma.user.deleteMany({});
    await prisma.user.createMany({ data: data.users });
  });

  afterAll(async () => {
    await prisma.user.deleteMany({});
    await server.stop();
  });

  const url = '/api/users';

  describe('GET /api/users', () => {
    it('should 200 and return all users', async () => {
      const response = await request.get(url);
      expect(response.status).toBe(200);
      expect(response.body.items).toHaveLength(3);
      expect(response.body.items).toEqual(data.users);
    });
  });

  describe('GET /api/users/:id', () => {
    it('should 200 and return a user', async () => {
      const response = await request.get(`${url}/1`);
      expect(response.status).toBe(200);
      expect(response.body).toEqual(data.users[0]);
    });

    it('should 404 if user not found', async () => {
      const response = await request.get(`${url}/999`);
      expect(response.status).toBe(404);
    });
  });

  describe('POST /api/users', () => {
    afterAll(async () => {
      await prisma.user.deleteMany({ where: { id: { gt: 3 } } });
    });

    it('should 201 and create a user', async () => {
      const newUser = {
        email: 'david@gmail.com',
        name: 'davidsmith',
        huisnummer: 5,
        straat: 'Stationsstraat',
        postcode: '3000',
        stad: 'Leuven',
        land: 'België',
      };
      const response = await request.post(url).send(newUser);
      expect(response.status).toBe(201);
      expect(response.body).toEqual(expect.objectContaining(newUser));
    });
  });

  describe('DELETE /api/users/:id', () => {
    beforeAll(async () => {
      await prisma.user.create({
        data: {
          id: 4,
          email: 'david@gmail.com',
          name: 'davidsmith',
          huisnummer: 5,
          straat: 'Stationsstraat',
          postcode: '3000',
          stad: 'Leuven',
          land: 'België',
        },
      });
    });

    afterAll(async () => {
      await prisma.user.deleteMany({ where: { id: 4 } });
    });

    it('should 204 and delete a user', async () => {
      const response = await request.delete(`${url}/4`);
      expect(response.status).toBe(204);
      const users = await prisma.user.findMany();
      expect(users).toHaveLength(3);
    });
  });
});
