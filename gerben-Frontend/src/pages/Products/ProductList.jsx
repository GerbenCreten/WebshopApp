//src/Components/Products/ProductList.jsx
import { useCallback, useState } from "react";
import { PRODUCT_DATA } from "../../api/mock_data";
import Product from "../../Components/Products/Product";
import { Card, CardHeader, CardBody, CardFooter, Heading, Text, Button, DarkMode } from '@chakra-ui/react'
import { SimpleGrid } from '@chakra-ui/react';
import { deletebyId, getAll } from "../../api";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import AsyncData from "../../components/AsyncData";
import { Link } from "react-router-dom";
import { useContext } from 'react'; 
import { ThemeContext } from '../../contexts/Theme.context'; 
import { AuthContext } from "../../contexts/Auth.context";

const ProductList = () => {
  const { theme } = useContext(ThemeContext);
  const { isAdmin, isSeller } = useContext(AuthContext);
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
  const handleDeleteProduct = useCallback(
    async (id) => {
      await deleteProduct(id);
      alert('Transaction is removed');
    },
    [deleteProduct],
  );

  const handleAddProduct = () => {
    // Logic to add a new product
    console.log('Add Product button clicked');
  };

  // Ensure productsData is an array and handle its structure correctly
  const products = Array.isArray(productsData.items) ? productsData.items : [];

  console.log('rendering products...')
  console.log("isadmin: ", isAdmin);

  return (
      <AsyncData loading={isLoading} error={error || deleteError} >
        <SimpleGrid spacing={4} templateColumns='repeat(auto-fill, minmax(400px, 1fr))' textColor={theme === 'dark' ? 'white' : 'black'} >
          {products.map((p) => (
            <div className='col' key={p.id} data-cy="product-list">
              <Product {...p} onDelete={
                //log the id of the product to be deleted
                (id) => {
                  console.log(`Delete clicked for product with id: ${id}`);
                  handleDeleteProduct(id);
                }
              } isAdmin={isAdmin} /> {/* Remove the updateCartCount prop */}
            </div>
          ))}
                 {isAdmin || isSeller && (
          <Link to={"/products/add"}>
            <Button colorScheme="teal" size="md" data-cy="add-product">
              Add Product
            </Button>
          </Link>
        )}
        </SimpleGrid>
      </AsyncData>
  );
};
export default ProductList;
