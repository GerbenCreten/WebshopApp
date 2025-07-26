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
    };
    app = await setupTestServer();
    await prisma.user.createMany({
      data: data.user,
    });
    const loginResponseSeller = await request(app)
      .post('/api/sessions')
      .send({ email: 'seller@gmail.com', password: 'wachtwoord' });
    sellerToken = loginResponseSeller.body.token;

    const loginResponseUser = await request(app)
      .post('/api/sessions')
      .send({ email: 'user@gmail.com', password: 'wachtwoord' });
    userToken = loginResponseUser.body.token;

    const loginResponseAdmin = await request(app)
      .post('/api/sessions')
      .send({ email: 'admin@gmail.com', password: 'wachtwoord' });
    adminToken = loginResponseAdmin.body.token;
    
  });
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
});
