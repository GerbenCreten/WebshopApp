// __tests__/helpers/withServer.ts
import supertest from 'supertest'; 
import type { Server } from '../../src/createServer';
import createServer from '../../src/createServer';
import { prisma } from '../../src/data'; 
import { hashPassword } from '../../src/core/password';
import Role from '../../src/core/roles'; 

export default function withServer(setter: (s: supertest.Agent) => void): void {
  let server: Server;

  beforeAll(async () => {
    server = await createServer(); 

    const passwordHash = await hashPassword('12345678');
    await prisma.user.createMany({
      data: [
        {
          name: 'Test User',
          email: 'test.user@hogent.be',
          password_hash: passwordHash,
          roles: JSON.stringify([Role.USER]),
          huisnummer: 1,
          straat: 'Teststraat',
          postcode: '1000',
          stad: 'Teststad',
          land: 'Testland',
        },
        {
          name: 'Admin User',
          email: 'admin.user@hogent.be',
          password_hash: passwordHash,
          roles: JSON.stringify([Role.ADMIN, Role.USER]),
          huisnummer: 2,
          straat: 'Adminstraat',
          postcode: '2000',
          stad: 'Adminstad',
          land: 'Adminland',
        },
        {
          name: 'SellerUser',
          email: 'seller.user@hogent.be',
          password_hash: passwordHash,
          roles: JSON.stringify([Role.SELLER, Role.USER]),
          huisnummer: 2,
          straat: 'sellerstraat',
          postcode: '2000',
          stad: 'Adminstad',
          land: 'Adminland',
        },
      ],
    });

    setter(supertest(server.getApp().callback()));
  });

  afterAll(async () => {
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();
    await prisma.category.deleteMany();

    await server.stop();
  });
}
