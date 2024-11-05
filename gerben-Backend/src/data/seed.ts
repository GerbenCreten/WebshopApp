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
  await prisma.category.createMany({
    data: [
      {
        categoryID: 1,
        categoryName: 'Electronics',
        description: 'Electronic devices',
        imgUrl: 'https://via.placeholder.com/150',

      },
      {
        categoryID: 2,
        categoryName: 'Clothing',
        description: 'Clothing items',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        categoryID: 3,
        categoryName: 'Books',
        description: 'Books and literature',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        categoryID: 4,
        categoryName: 'Home Appliances',
        description: 'Appliances for home use',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        categoryID: 5,
        categoryName: 'Toys',
        description: 'Toys and games',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        categoryID: 6,
        categoryName: 'Sports',
        description: 'Sporting goods',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        categoryID: 7,
        categoryName: 'Beauty',
        description: 'Beauty and personal care products',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        categoryID: 8,
        categoryName: 'Automotive',
        description: 'Automotive parts and accessories',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        categoryID: 9,
        categoryName: 'Furniture',
        description: 'Home and office furniture',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        categoryID: 10,
        categoryName: 'Garden',
        description: 'Garden tools and accessories',
        imgUrl: 'https://via.placeholder.com/150',
      },
    ],
  });
  await prisma.product.createMany({
    data: [
      {
        productID: 1,
        name: 'Smartphone',
        description: 'Latest model smartphone',
        price: 699.99,
        imgUrl: 'https://via.placeholder.com/150',
        categoryID: 1,
        sellerID: 1,
      },
      {
        productID: 2,
        name: 'Laptop',
        description: 'High performance laptop',
        price: 1299.99,
        imgUrl: 'https://via.placeholder.com/150',
        categoryID: 1,
        sellerID: 2,
      },
      {
        productID: 3,
        name: 'T-shirt',
        description: 'Comfortable cotton t-shirt',
        price: 19.99,
        imgUrl: 'https://via.placeholder.com/150',
        categoryID: 2,
        sellerID: 3,
      },
      {
        productID: 4,
        name: 'Blender',
        description: 'Powerful kitchen blender',
        price: 49.99,
        imgUrl: 'https://via.placeholder.com/150',
        categoryID: 4,
        sellerID: 4,
      },
      {
        productID: 5,
        name: 'Novel',
        description: 'Bestselling fiction novel',
        price: 14.99,
        imgUrl: 'https://via.placeholder.com/150',
        categoryID: 3,
        sellerID: 1,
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
