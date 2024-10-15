const PRODUCT_DATA = [
  {
    id: 1,
    name: 'Racefiets 2000',
    price: 100,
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
  
const CATEGORY_DATA = [
  {
    id: 1,
    name: 'Fietsen',
  },
  {
    id: 2,
    name: 'Accessoires',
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
  
export { PRODUCT_DATA, CATEGORY_DATA, SELLER_DATA };
  