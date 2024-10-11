const PRODUCT_DATA = [
  {
    id: 1,
    name: 'Racefiets 2000',
    price: 100,
    description: {
      id: 1,
      name: 'Fietsen',
    },
    seller: {
      id: 1,
      name: 'Fietsenwinkel A',
    }
  },
  {
    id: 2,
    name: 'Mountainbike 3000',
    price: 200,
    description: {
      id: 2,
      name: 'Fietsen',
    },
    seller: {
      id: 1,
      name: 'Fietsenwinkel B',
    }
  },
  {
    id: 3,
    name: 'Fietsbel',
    price: 10,
    description: {
      id: 3,
      name: 'Accessoires',
    },
    seller: {
      id: 1,
      name: 'Fietsenwinkel C',
    }
  },
  {
    id: 4,
    name: 'Fietslamp',
    price: 20,
    description: {
      id: 3,
      name: 'Accessoires',
    },
    seller: {
      id: 1,
      name: 'Fietsenwinkel A',
    }
  },
];

const DESCRIPTION_DATA = [
  {
    id: 1,
    name: 'Fietsen',
  },
  {
    id: 2,
    name: 'Accessoires',
  }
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
  }
];

export { PRODUCT_DATA, DESCRIPTION_DATA, SELLER_DATA };
