//src/Components/Products/Product.jsx
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Heading,
  Text,
  Button,
  Box,
  HStack,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
} from '@chakra-ui/react';
import { memo, useContext, useState } from 'react';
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
  isAdmin,
  unitsInStock,
}) {
  const { theme } = useContext(ThemeContext);
  const [amount, setAmount] = useState(1);

  const handleAddToCart = () => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existingItem = cart.find((item) => item.id === id);
    if (!existingItem) {
      cart.push({ id, amount });
      alert(`Product with id: ${id} (amount: ${amount}) added to cart`);
    } else {
      existingItem.amount += amount;
      alert(`Product with id: ${id} amount updated to: ${existingItem.amount}`);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleDelete = () => {
    onDelete(id);
  };
  return (
    <Card 
      position="relative" 
      bg={theme === 'dark' ? 'gray.700' : 'gray.400'} 
      textColor={theme === 'dark' ? 'white' : 'black'} 
      boxShadow={theme === 'dark' ? 'lg' : 'none'}
    >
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
        <Text data-cy="product-category">{category.name}</Text>
        <Text data-cy="product-units-in-stock" color={theme === 'dark' ? 'White' : 'black'}>
          Amount left: {typeof unitsInStock !== 'undefined' ? unitsInStock : 'N/A'}
        </Text>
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
        <Text data-cy="product-seller">{'Seller: ' + user.name}</Text>
        <Text mt={2} data-cy="product-description">{description}</Text>
      </CardBody>
      <CardFooter>
        <HStack width="100%">
          <NumberInput
            min={1}
            value={amount}
            onChange={(valueString, valueNumber) => setAmount(valueNumber || 1)}
            width="90px"
            mr={2}
            data-cy="amount-selector"
            size="md"
            clampValueOnBlur={true}
            focusBorderColor={theme === 'dark' ? 'cyan.400' : 'cyan.600'}
          >
            <NumberInputField
              bg={theme === 'dark' ? 'gray.800' : 'white'}
              color={theme === 'dark' ? 'white' : 'black'}
              borderColor={theme === 'dark' ? 'cyan.400' : 'gray.300'}
            />
            <NumberInputStepper>
              <NumberIncrementStepper
                bg={theme === 'dark' ? 'cyan.700' : 'cyan.200'}
                color={theme === 'dark' ? 'white' : 'black'}
                _active={{ bg: theme === 'dark' ? 'cyan.500' : 'cyan.400' }}
                _hover={{ bg: theme === 'dark' ? 'cyan.600' : 'cyan.300' }}
                borderColor={theme === 'dark' ? 'cyan.400' : 'gray.300'}
              />
              <NumberDecrementStepper
                bg={theme === 'dark' ? 'cyan.700' : 'cyan.200'}
                color={theme === 'dark' ? 'white' : 'black'}
                _active={{ bg: theme === 'dark' ? 'cyan.500' : 'cyan.400' }}
                _hover={{ bg: theme === 'dark' ? 'cyan.600' : 'cyan.300' }}
                borderColor={theme === 'dark' ? 'cyan.400' : 'gray.300'}
              />
            </NumberInputStepper>
          </NumberInput>
          <Button
            variant={'solid'}
            colorScheme='cyan'
            width='80%'
            data-cy="add-to-cart-button"
            onClick={handleAddToCart}
          >
            Add to cart
          </Button>
          {isAdmin && (
            <Button
              variant={'solid'}
              colorScheme='red'
              width='10%'
              onClick={handleDelete}
              p={0}
              data-cy="delete-product-button"
            >
              <IoTrashOutline />
            </Button>
          )}
        </HStack>
      </CardFooter>
    </Card>
  );
});

export default ProductMemoized;
