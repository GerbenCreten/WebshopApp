//src/Components/Products/Product.jsx
import { Card, CardHeader, CardBody, CardFooter, Heading, Text, Button, Box, HStack } from '@chakra-ui/react'
import { memo } from 'react';
import { IoTrashOutline } from 'react-icons/io5';

const ProductMemoized = memo(function Product({
  id,
  name,
  price,
  category,
  user,
  imgUrl,
  onDelete
}){


  const handleAddToCart = () => {
  }
  const handleDelete = () => {
    console.log(`Delete clicked for product: ${name} with id: ${id} (type: ${typeof id}, length: ${id.length || 'N/A'})`);
    onDelete(id);
  }
  console.log('Rendering product...');
  return (
    <Card >
      <CardHeader>
        <Heading size="md">{name}</Heading>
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
