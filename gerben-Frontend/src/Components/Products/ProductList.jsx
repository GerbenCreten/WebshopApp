import { useState } from "react";
import { PRODUCT_DATA } from "../../api/mock_data";
import Product from "./Product";
import { Card, CardHeader, CardBody, CardFooter, Heading, Text } from '@chakra-ui/react'
import { SimpleGrid } from '@chakra-ui/react';
import { getAll } from "../../api";
import useSWR from "swr";

const ProductList = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true); // 👈 1

  const {
    data: productsData = [],
    isLoading,
    error,
  } = useSWR('products', getAll);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading products</div>;

  console.log('Raw products data:', productsData); // 👈 Add this line for debugging

  // Ensure productsData is an array and handle its structure correctly
  const products = Array.isArray(productsData.items) ? productsData.items : [];
  console.log('Products data:', productsData); // 👈 Update this line for debugging
  console.log('Products:', products); // 👈 Update this line for debugging

  return (
    <SimpleGrid spacing={4} templateColumns='repeat(auto-fill, minmax(400px, 1fr))'>
      {products.map((p) => (
        <div className='col' key={p.id}>
          <Product {...p} />
        </div>
      ))}
    </SimpleGrid>
  );
};
export default ProductList;
