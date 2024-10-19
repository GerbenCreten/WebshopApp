import Category from "../../Components/Categories/Category";
import { Card, CardHeader, CardBody, CardFooter, Heading, Text } from '@chakra-ui/react'
import { CATEGORY_DATA } from "../../api/mock_data";
import { SimpleGrid } from '@chakra-ui/react';
import { getAll } from "../../api";

const CategoryList = () => {

  useEffect(() => {
    // 👇 4
    const fetchTransactions = async () => {
      const data = await ;
      console.log(data);
    };

    fetchTransactions();
  }, []);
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
