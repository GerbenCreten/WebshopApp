//src/Components/Products/ProductList.jsx
import { useState } from "react";
import { PRODUCT_DATA } from "../../api/mock_data";
import Product from "./Product";
import { Card, CardHeader, CardBody, CardFooter, Heading, Text } from '@chakra-ui/react'
import { SimpleGrid } from '@chakra-ui/react';
import { deletebyId, getAll } from "../../api";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";

const ProductList = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true); // 👈 1

  const {
    data: productsData = [],
    isLoading,
    error,
  } = useSWR('products', getAll);

  const { trigger: deleteProduct, error: deleteError } = useSWRMutation(
    'products',
    deletebyId,
  );
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading products</div>;


  // Ensure productsData is an array and handle its structure correctly
  const products = Array.isArray(productsData.items) ? productsData.items : [];


  return (
    <SimpleGrid spacing={4} templateColumns='repeat(auto-fill, minmax(400px, 1fr))'>
      {products.map((p) => (
        <div className='col' key={p.id}>
          <Product {...p}  onDelete={
            //log the id of the product to be deleted
            (id) => {
              console.log(`Delete clicked for product with id: ${id}`);
              deleteProduct(id);
            }
          }/>
        </div>
      ))}
    </SimpleGrid>
  );
};
export default ProductList;
