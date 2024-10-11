import { PRODUCT_DATA } from "../../api/mock_data";
import Product from "./Product";
import { Card, CardHeader, CardBody, CardFooter, Heading, Text } from '@chakra-ui/react'
import { SimpleGrid } from '@chakra-ui/react';

const ProductList = () => {
    const products = PRODUCT_DATA;
    return (
        <SimpleGrid spacing={4} templateColumns='repeat(auto-fill, minmax(400px, 1fr))'>
            {products
              .sort((a, b) =>
                a.name.toUpperCase().localeCompare(b.name.toUpperCase()),
              )
              .map((p) => (
                <div className='col' key={p.id}>
                  <Product {...p} />
                </div>
              ))}
            </SimpleGrid>
      );
    };
export default ProductList;
