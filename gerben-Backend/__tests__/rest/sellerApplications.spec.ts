import request from 'supertest';
import { prisma } from '../../src/data';
import { setupTestServer } from '../helpers/setupTestServer';
import Role from '../../src/core/roles';
import { hashPassword } from '../../src/core/password';

describe.skip('Product API', () => {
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
    // Create users one by one to ensure they are available for login
    for (const user of data.user) {
      await prisma.user.create({ data: user });
    }
  }, 20000);
  afterAll(async () => {
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();
    await prisma.category.deleteMany();
    await prisma.sellerApplication.deleteMany();
  });
  
});

describe('Seller Applications API', () => {
  // Only keep variables that are actually used
  let app: any;
  let applicationId: number;
  let applicationUserId: number;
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
    // Create users one by one to ensure they are available for login
    for (const user of data.user) {
      await prisma.user.create({ data: user });
    }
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
  
  it('should allow a user to create a seller application', async () => {
    const res = await request(app.callback())
      .post('/api/seller-applications')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ message: 'I want to become a seller because I love selling!' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body).toHaveProperty('message', 'I want to become a seller because I love selling!');
    applicationId = res.body.id;
    applicationUserId = res.body.user.id;
  });

  it('should not allow a user to create a seller application with a short message', async () => {
    const res = await request(app.callback())
      .post('/api/seller-applications')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ message: 'Too short' });
    expect(res.status).toBe(400);
  });

  it('should not allow unauthenticated users to create a seller application', async () => {
    const res = await request(app.callback())
      .post('/api/seller-applications')
      .send({ message: 'I want to become a seller because I love selling!' });
    expect(res.status).toBe(401);
  });

  it('should allow admin to get all seller applications', async () => {
    const res = await request(app.callback())
      .get('/api/seller-applications')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.items)).toBe(true);
    expect(res.body.items.length).toBeGreaterThanOrEqual(1);
  });

  it('should not allow non-admin to get all seller applications', async () => {
    const res = await request(app.callback())
      .get('/api/seller-applications')
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.status).toBe(403);
  });

  it('should allow admin to approve a seller application', async () => {
    // First, create a new application to approve
    const createRes = await request(app.callback())
      .post('/api/seller-applications')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ message: 'Please approve me as a seller!' });
    expect(createRes.status).toBe(201);
    const appId = createRes.body.id;
    const userId = createRes.body.user.id;
    // Approve
    const res = await request(app.callback())
      .post('/api/seller-applications/approve')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ appId, userId });
    expect([200, 204]).toContain(res.status);
  });

  it('should allow admin to deny a seller application', async () => {
    // First, create a new application to deny
    const createRes = await request(app.callback())
      .post('/api/seller-applications')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ message: 'Please deny me as a seller!' });
    expect(createRes.status).toBe(201);
    const appId = createRes.body.id;
    // Deny
    const res = await request(app.callback())
      .post('/api/seller-applications/deny')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ appId });
    expect([200, 204]).toContain(res.status);
  });

  it('should not allow non-admin to approve or deny applications', async () => {
    // Try approve
    const resApprove = await request(app.callback())
      .post('/api/seller-applications/approve')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ appId: applicationId, userId: applicationUserId });
    expect(resApprove.status).toBe(403);
    // Try deny
    const resDeny = await request(app.callback())
      .post('/api/seller-applications/deny')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ appId: applicationId });
    expect(resDeny.status).toBe(403);
  });
});
