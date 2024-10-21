import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const CATEGORY_DATA = [
    {
      id: 1,
      name: 'Fietsen',
      description: 'Alle soorten fietsen',
      imgUrl: 'https://iili.io/2JOOMzB.webp',
    },
    {
      id: 2,
      name: 'Accessoires',
      description: 'Alle soorten accessoires',
      imgUrl: 'https://iili.io/2JO8YQV.webp',
    },
  ];

  const SELLER_DATA = [
    {
      id: 1,
      name: 'Fietsenwinkel A',
    },
    {
      id: 2,
      name: 'Fietsenwinkel B',
    },
    {
      id: 3,
      name: 'Fietsenwinkel C',
    },
  ];

  const PRODUCT_DATA = [
    {
      id: 1,
      name: 'Racefiets 2000',
      price: 100,
      imgUrl: 'https://iili.io/2JOyu8G.jpg',
      category: {
        id: 1,
        name: 'Fietsen',
      },
      seller: {
        id: 1,
        name: 'Fietsenwinkel A',
      },
    },
    {
      id: 2,
      name: 'Mountainbike 3000',
      price: 200,
      imgUrl: 'https://iili.io/2JOQLYl.webp',
      category: {
        id: 2,
        name: 'Fietsen',
      },
      seller: {
        id: 1,
        name: 'Fietsenwinkel B',
      },
    },
    {
      id: 3,
      name: 'Fietsbel',
      price: 10,
      imgUrl: 'https://iili.io/2JO8YQV.webp',
      category: {
        id: 3,
        name: 'Accessoires',
      },
      seller: {
        id: 1,
        name: 'Fietsenwinkel C',
      },
    },
    {
      id: 4,
      name: 'Fietslamp',
      price: 20,
      imgUrl: 'https://iili.io/2JOPlDu.jpg',
      category: {
        id: 3,
        name: 'Accessoires',
      },
      seller: {
        id: 1,
        name: 'Fietsenwinkel A',
      },
    },
    {
      id: 5,
      name: 'Fietspomp',
      price: 30,
      imgUrl: 'https://iili.io/2JO4FWv.jpg',
      category: {
        id: 3,
        name: 'Accessoires',
      },
      seller: {
        id: 1,
        name: 'Fietsenwinkel B',
      },
    },
    {
      id: 6,
      name: 'Fietszadel',
      price: 40,
      imgUrl: 'https://iili.io/2JOgE37.jpg',
      category: {
        id: 3,
        name: 'Accessoires',
      },
      seller: {
        id: 1,
        name: 'Fietsenwinkel C',
      },
    },
  ];

  // Seed categories
  for (const category of CATEGORY_DATA) {
    await prisma.category.create({
      data: {
        categoryID: category.id,
        categoryName: category.name,
        description: category.description,
        imgUrl: category.imgUrl,
        categoryDescription: category.description,
      },
    });
  }

  // Seed sellers
  for (const seller of SELLER_DATA) {
    await prisma.user.create({
      data: {
        userID: seller.id,
        firstName: seller.name,
        lastName: '',
        role: 'seller',
        wachtwoord: '',
        huisnummer: '',
        straat: '',
        stad: '',
        land: '',
      },
    });
  }

  // Seed products
  for (const product of PRODUCT_DATA) {
    await prisma.product.create({
      data: {
        productID: product.id,
        name: product.name,
        description: '',
        price: product.price,
        imgUrl: product.imgUrl,
        categoryID: product.category.id,
        sellerID: product.seller.id,
      },
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
