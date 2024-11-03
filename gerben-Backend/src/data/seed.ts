import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.user.createMany({
    data: [
      {
        userID: 1,
        email: 'alice@gmail.com',
        firstName: 'Alice',
        lastName: 'Smith',
        huisnummer: 1,
        straat: 'Kerkstraat',
        postcode: '1234AB',
        stad: 'Amsterdam',
        land: 'Nederland',
      },
      {
        userID: 2,
        email: 'bob@gmail.com',
        firstName: 'Bob',
        lastName: 'Peeters',
        huisnummer: 10,
        straat: 'Hoogstraat',
        postcode: '2000',
        stad: 'Antwerpen',
        land: 'België',
      },
      {
        userID: 3,
        email: 'charlotte@gmail.com',
        firstName: 'Charlotte',
        lastName: 'Dubois',
        huisnummer: 22,
        straat: 'Nieuwstraat',
        postcode: '1000',
        stad: 'Brussel',
        land: 'België',
      },
      {
        userID: 4,
        email: 'david@gmail.com',
        firstName: 'David',
        lastName: 'Vermeulen',
        huisnummer: 5,
        straat: 'Stationsstraat',
        postcode: '3000',
        stad: 'Leuven',
        land: 'België',
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
