import { CATEGORY_DATA } from "../../api/mock_data";
import Category from "./Category";
import { Card, CardHeader, CardBody, CardFooter, Heading, Text } from '@chakra-ui/react'
import { SimpleGrid } from '@chakra-ui/react';

const CategoryList = () => {
    const categories = CATEGORY_DATA;
    return (
        <SimpleGrid spacing={4} templateColumns='repeat(auto-fill, minmax(400px, 1fr))'>
            {categories
              .sort((a, b) =>
                a.name.toUpperCase().localeCompare(b.name.toUpperCase()),
              )
              .map((c) => (
                <div className='col' key={c.id}>
                  <Category {...c} />
                </div>
              ))}
            </SimpleGrid>
      );
    };
export default CategoryList;
