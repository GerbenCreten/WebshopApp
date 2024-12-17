//src/Components/Products/Product.jsx
import { Card, CardHeader, CardBody, CardFooter, Heading, Text, Button, Box, HStack } from '@chakra-ui/react'
import { memo, useContext } from 'react';
import { IoPencilOutline, IoTrashOutline } from 'react-icons/io5';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../../contexts/Theme.context';

const ProductMemoized = memo(function Product({
  id,
  name,
  price,
  category,
  user,
  imgUrl,
  description,
  onDelete
}) {
  const { theme } = useContext(ThemeContext);

  const handleAddToCart = () => {
  }
  const handleDelete = () => {
    console.log(`Delete clicked for product: ${name} with id: ${id} (type: ${typeof id}, length: ${id.length || 'N/A'})`);
    onDelete(id);
  }
  console.log('Rendering product...');
  return (
    <Card position="relative" bg={theme === 'dark' ? 'gray.700' : 'gray.400'} textColor={theme === 'dark' ? 'white' : 'black'} boxShadow={theme === 'dark' ? 'lg' : 'none'}>
      <CardHeader>
        <Heading size="md">{name}</Heading>
        <Button 
          as={Link} 
          to={`/products/edit/${id}`} 
          colorScheme="cyan" 
          position="absolute" 
          top="10px" 
          right="10px"
        >
          <IoPencilOutline />
        </Button>
      </CardHeader>
      <CardBody>
        <Text>€{price}</Text>
        <Text>{category.name}</Text>
        <Box 
          border="2px solid black" 
          borderRadius="15px" 
          overflow="hidden" 
          display="block" 
          width="100%" 
          height="300px"
          backgroundColor="white" 
        >
          <img 
            src={imgUrl} 
            alt={name} 
            style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
          />
        </Box>
        <Text>{"Seller: " + user.name}</Text>
        <Text mt={2}>{description}</Text>
      </CardBody>
      <CardFooter>
        <HStack width="100%">
          <Button variant={'solid'} colorScheme='cyan' width='90%' onClick={handleAddToCart}>
            Add to cart
          </Button>
          <Button variant={'solid'} colorScheme='red' width='10%' onClick={handleDelete} p={0}>
            <IoTrashOutline />
          </Button>
        </HStack>
      </CardFooter>
    </Card>
  )
});

export default ProductMemoized;
