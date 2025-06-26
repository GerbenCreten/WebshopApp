import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../core/password';
import Role from '../core/roles';

const prisma = new PrismaClient();

async function main() {
  const password_hash = await hashPassword('12345678');
  await prisma.user.createMany({
    data: [
      {
        id: 1,
        password_hash: password_hash,
        roles: JSON.stringify([Role.USER]),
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
        password_hash: password_hash,
        roles: JSON.stringify([Role.USER, Role.ADMIN]),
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
        password_hash: password_hash,
        roles: JSON.stringify([Role.USER, Role.SELLER]),
        email: 'charlotte@gmail.com',
        name: 'charlottesmith',
        huisnummer: 22,
        straat: 'Nieuwstraat',
        postcode: '1000',
        stad: 'Brussel',
        land: 'België',
      },
      {
        id: 4,
        password_hash: password_hash,
        roles: JSON.stringify([Role.USER]),
        email: 'david@gmail.com',
        name: 'davidsmith',
        huisnummer: 5,
        straat: 'Stationsstraat',
        postcode: '3000',
        stad: 'Leuven',
        land: 'België',
      },
      {
        id: 5,
        password_hash: password_hash,
        roles: JSON.stringify([Role.USER , Role.ADMIN]),
        email: 'gerb@gmail.com',
        name: 'gerben',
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
      {
        id: 4,
        name: 'Home Appliances',
        description: 'Appliances for home use',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        id: 5,
        name: 'Toys',
        description: 'Toys and games',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        id: 6,
        name: 'Sports',
        description: 'Sporting goods',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        id: 7,
        name: 'Beauty',
        description: 'Beauty and personal care products',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        id: 8,
        name: 'Automotive',
        description: 'Automotive parts and accessories',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        id: 9,
        name: 'Furniture',
        description: 'Home and office furniture',
        imgUrl: 'https://via.placeholder.com/150',
      },
      {
        id: 10,
        name: 'Garden',
        description: 'Garden tools and accessories',
        imgUrl: 'https://via.placeholder.com/150',
      },
    ],
  });
  await prisma.product.createMany({
    data: [
      {
        id: 1,
        name: 'Smartphone',
        description: 'Latest model smartphone',
        price: 699.99,
        imgUrl: 'https://via.placeholder.com/150',
        category_id: 1,
        user_id: 1,
        unitsInStock: 50,
      },
      {
        id: 2,
        name: 'Laptop',
        description: 'High performance laptop',
        price: 1299.99,
        imgUrl: 'https://via.placeholder.com/150',
        category_id: 1,
        user_id: 2,
        unitsInStock: 30,
      },
      {
        id: 3,
        name: 'T-shirt',
        description: 'Comfortable cotton t-shirt',
        price: 19.99,
        imgUrl: 'https://via.placeholder.com/150',
        category_id: 2,
        user_id: 3,
        unitsInStock: 100,
      },
      {
        id: 4,
        name: 'Blender',
        description: 'Powerful kitchen blender',
        price: 49.99,
        imgUrl: 'https://via.placeholder.com/150',
        category_id: 4,
        user_id: 4,
        unitsInStock: 25,
      },
      {
        id: 5,
        name: 'Novel',
        description: 'Bestselling fiction novel',
        price: 14.99,
        imgUrl: 'https://via.placeholder.com/150',
        category_id: 3,
        user_id: 1,
        unitsInStock: 75,
      },
    ],
  });

  await prisma.order.createMany({
    data: [
      {
        id: 1,
        status: 'Shipped',
        trackAndTraceCode: '1234567890',
        user_id: 1,
      },
      {
        id: 2,
        status: 'Delivered',
        trackAndTraceCode: '0987654321',
        user_id: 2,
      },
      {
        id: 3,
        status: 'Processing',
        trackAndTraceCode: '1357924680',
        user_id: 3,
      },
      {
        id: 4,
        status: 'Delivered',
        trackAndTraceCode: '2468013579',
        user_id: 4,
      },
      {
        id: 5,
        status: 'Shipped',
        trackAndTraceCode: '9876543210',
        user_id: 1,
      },
    ],
  });

  await prisma.orderProduct.createMany({
    data: [
      {
        order_id: 1,
        amount: 1,
        product_id: 1,
      },
      {
        order_id: 1,
        amount: 4,

        product_id: 2,
      },
      {
        order_id: 2,
        amount: 4,

        product_id: 3,
      },
      {
        order_id: 3,
        amount: 4,

        product_id: 4,
      },
      {
        order_id: 4,
        amount: 1,

        product_id: 5,
      },
      {
        order_id: 5,
        amount: 2,

        product_id: 5,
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
