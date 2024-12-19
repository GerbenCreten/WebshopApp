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
  onDelete,
  isAdmin
}) {
  const { theme } = useContext(ThemeContext);

  const handleAddToCart = () => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (!cart.includes(id)) {
      cart.push(id);
      localStorage.setItem('cart', JSON.stringify(cart));
      alert(`Product with id: ${id} added to cart`);
      window.dispatchEvent(new Event('cartUpdated')); // Dispatch the custom event
    } else {
      alert(`Product with id: ${id} is already in the cart`);
    }
  }

  const handleDelete = () => {
    console.log(`Delete clicked for product: ${name} with id: ${id} (type: ${typeof id}, length: ${id.length || 'N/A'})`);
    onDelete(id);
  }
  console.log('Rendering product...');
  return (
    <Card position="relative" bg={theme === 'dark' ? 'gray.700' : 'gray.400'} textColor={theme === 'dark' ? 'white' : 'black'} boxShadow={theme === 'dark' ? 'lg' : 'none'}>
      <CardHeader>
        <Heading size="md" data-cy='product-name'>{name}</Heading>
        {isAdmin &&(<Button 
          as={Link} 
          to={`/products/edit/${id}`} 
          colorScheme="cyan" 
          position="absolute" 
          top="10px" 
          right="10px"
          data-cy="edit-product"
        >
          <IoPencilOutline />
        </Button>)}
      </CardHeader>
      <CardBody>
        <Text data-cy="product-price">€{price}</Text>
        <Text data-cy="product-categoryName">{category.name}</Text>
        <Box 
          border="2px solid black" 
          borderRadius="15px" 
          overflow="hidden" 
          display="block" 
          width="100%" 
          height="300px"
          backgroundColor="white" 
          data-cy="product-image"
        >
          <img 
            src={imgUrl} 
            alt={name} 
            style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
          />
        </Box>
        <Text data-cy="product-seller">{"Seller: " + user.name}</Text>
        <Text mt={2} data-cy="product-description">{description}</Text>
      </CardBody>
      <CardFooter>
        <HStack width="100%">
          <Button variant={'solid'} colorScheme='cyan' width='90%' data-cy="product-addToCart" onClick={handleAddToCart}>
            Add to cart
          </Button>
          {isAdmin && (
      <Button variant={'solid'} colorScheme='red' width='10%' onClick={handleDelete} p={0} data-cy="product-delete">
        <IoTrashOutline />
      </Button>
    )}
        </HStack>
      </CardFooter>
    </Card>
  )
});

export default ProductMemoized;
