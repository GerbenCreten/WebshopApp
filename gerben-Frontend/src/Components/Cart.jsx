import { useEffect, useState, useContext } from 'react';
import { Box, Text, VStack, Button, Divider } from '@chakra-ui/react';
import { getByIds, placeOrder } from '../api'; // Update the import to use the correct function
import useSWR from 'swr';
import { ThemeContext } from '../contexts/Theme.context'; 

export default function Cart() {
  const { theme } = useContext(ThemeContext);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(cart);
  }, []);

  const fetcher = async () => {
    const response = await getByIds('products/by-ids', { arg: { ids: cartItems } });
    return response.items;
  };

  const { data: products = [], error } = useSWR(
    cartItems.length ? 'products' : null,
    fetcher
  );

  const totalPrice = Array.isArray(products) ? products.reduce((total, product) => total + product.price, 0) : 0;

  const handleBuy = async () => {
    await placeOrder("orders", { arg: { productIds: cartItems } });
    localStorage.removeItem('cart');
    setCartItems([]);
    window.dispatchEvent(new Event('cartUpdated')); // Dispatch the custom event
  };

  if (error) return <Text>Error loading products</Text>;
  if (!products.length) return <Text>No products in cart</Text>;

  return (
    <Box p={5} textColor={theme === 'dark' ? 'white' : 'black'}>
      <VStack spacing={6} align="stretch">
        {products.map(product => (
          <Box key={product.id} p={4} borderWidth="1px" borderRadius="md" shadow="sm" bg={theme === 'dark' ? 'gray.600' : 'white'}>
            <Text fontSize="lg" fontWeight="bold">{product.name}</Text>
            <Text>{product.description}</Text>
            <Text color="teal.600" fontWeight="semibold">Price: ${product.price}</Text>
          </Box>
        ))}
      </VStack>
      <Divider my={6} />
      <Text fontSize="xl" fontWeight="bold" textAlign="left">
        Total Price: ${totalPrice.toFixed(2)}
      </Text>
      <Button colorScheme="teal" size="lg" width="full" onClick={handleBuy}>
        Buy Now
      </Button>
    </Box>
  );
}
