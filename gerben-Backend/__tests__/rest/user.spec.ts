import request from 'supertest';
import { prisma } from '../../src/data';
import { setupTestServer } from '../helpers/setupTestServer';
import Role from '../../src/core/roles';
import { hashPassword } from '../../src/core/password';

describe('User API', () => {
  let app: any;
  let userToken: string;
  let adminToken: string;
  let userId: number;
  let adminId: number;

  beforeAll(async () => {
    const passwordhash = await hashPassword('wachtwoord');
    const users = [
      {
        id: 1,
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
        id: 2,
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
      {
        id: 3,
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
    ];
    
    app = await setupTestServer();
    
    await prisma.user.createMany({ data: users });
    
    const loginUser = await request(app.callback())
      .post('/api/sessions')
      .send({ email: 'user@gmail.com', password: 'wachtwoord' });
    userToken = loginUser.body.token;
    userId = 1;
    
    const loginAdmin = await request(app.callback())
      .post('/api/sessions')
      .send({ email: 'admin@gmail.com', password: 'wachtwoord' });
    adminToken = loginAdmin.body.token;
    adminId = 2;
    // sellerToken and sellerId are not used in these tests
  }, 20000);

  afterAll(async () => {
    await prisma.orderProduct.deleteMany();
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.sellerApplication.deleteMany();
    await prisma.user.deleteMany();
    await prisma.category.deleteMany();
    await prisma.$disconnect();
  }, 15000); 

  it('admin can get all users', async () => {
    const res = await request(app.callback())
      .get('/api/users')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.items)).toBe(true);
    expect(res.body.items.length).toBeGreaterThanOrEqual(3);
  });

  it('user cannot get all users', async () => {
    const res = await request(app.callback())
      .get('/api/users')
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.status).toBe(403);
  });

  it('user can get own info', async () => {
    const res = await request(app.callback())
      .get(`/api/users/${userId}`)
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('email', 'user@gmail.com');
  });

  it('admin can get any user', async () => {
    const res = await request(app.callback())
      .get(`/api/users/${userId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('email', 'user@gmail.com');
  });

  it('user cannot get another user', async () => {
    const res = await request(app.callback())
      .get(`/api/users/${adminId}`)
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.status).toBe(403);
  });

  it('user can delete own account', async () => {
    // create a new user for deletion
    const passwordhash = await hashPassword('deletepass');
    const delUser = await prisma.user.create({
      data: {
        roles: JSON.stringify([Role.USER]),
        email: 'delete@gmail.com',
        password_hash: passwordhash,
        name: 'delete',
        huisnummer: 1,
        straat: 'straat',
        postcode: '1000',
        stad: 'stad',
        land: 'land',
      },
    });
    const loginDel = await request(app.callback())
      .post('/api/sessions')
      .send({ email: 'delete@gmail.com', password: 'deletepass' });
    const delToken = loginDel.body.token;
    const res = await request(app.callback())
      .delete(`/api/users/${delUser.id}`)
      .set('Authorization', `Bearer ${delToken}`);
    expect([200, 204]).toContain(res.status);
  });

  it('user cannot delete another user', async () => {
    const res = await request(app.callback())
      .delete(`/api/users/${adminId}`)
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.status).toBe(403);
  });

  it('admin gets 404 for non-existing user', async () => {
    const res = await request(app.callback())
      .get('/api/users/9999')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(404);
  });

  it('registers a new user', async () => {
    const res = await request(app.callback())
      .post('/api/users')
      .send({
        name: 'newuser',
        email: 'newuser@gmail.com',
        password: '123456789101112',
        huisnummer: 3,
        straat: 'Nieuwstraat',
        postcode: '3000',
        stad: 'Nieuwstad',
        land: 'Nieuwland',
      });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});
