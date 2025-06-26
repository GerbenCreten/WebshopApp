import { useEffect, useState, useContext } from 'react';
import { Box, Text, VStack, Button, Divider } from '@chakra-ui/react';
import { getByIds, placeOrder } from '../api';
import useSWR from 'swr';
import { ThemeContext } from '../contexts/Theme.context'; 
import { toast } from 'react-toastify';

export default function Cart() {
  const { theme } = useContext(ThemeContext);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(cart);
  }, []);

  const productCounts = cartItems.reduce((acc, item) => {
    if (item && typeof item.id !== 'undefined') {
      acc[item.id] = (acc[item.id] || 0) + (item.amount || 1);
    }
    return acc;
  }, {});

  const uniqueCartItemIds = Object.keys(productCounts)
    .map(Number)
    .filter((id) => !isNaN(id));

  const fetcher = async () => {
    const response = await getByIds('products/by-ids', { arg: { ids: uniqueCartItemIds } });
    return response.items;
  };

  const { data: products = [], error } = useSWR(
    uniqueCartItemIds.length ? 'products' : null,
    fetcher,
  );

  const totalPrice = Array.isArray(products) ? products.reduce((total, product) => {
    const count = productCounts[product.id] || 0;
    return total + (product.price * count);
  }, 0) : 0;

  const handleBuy = async () => {
    try {
      await placeOrder('orders', { arg: { products: cartItems } });
      localStorage.removeItem('cart');
      setCartItems([]);
      window.dispatchEvent(new Event('cartUpdated'));
      toast.success('Order placed successfully!');
    } catch (err) {
      let msg = 'Failed to place order.';
      if (err?.response?.data?.message) {
        msg = err.response.data.message;
      } else if (err?.message) {
        msg = err.message;
      }
      toast.error(msg);
    }
  };

  const handleIncrease = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, amount: (item.amount || 1) + 1 } : item,
    );
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleDecrease = (id) => {
    const updatedCart = cartItems.map((item) => (
      item.id === id ? { ...item, amount: Math.max((item.amount || 1) - 1, 1) } : item
    ));
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleDelete = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  if (error) return <Text>Error loading products</Text>;
  if (!products.length) return <Text>No products in cart</Text>;

  return (
    <Box p={5} textColor={theme === 'dark' ? 'white' : 'black'}>
      <VStack spacing={6} align="stretch">
        {products.map((product) => (
          <Box 
            key={product.id} 
            p={4} 
            borderWidth="1px" 
            borderRadius="md" 
            shadow="sm" 
            bg={theme === 'dark' ? 'gray.600' : 'white'}
          >
            <Text fontSize="lg" fontWeight="bold">{product.name}</Text>
            <Text>Quantity: {productCounts[product.id]}</Text>
            <Text>Unit price: ${product.price.toFixed(2)}</Text>
            <Text>Total: ${(product.price * productCounts[product.id]).toFixed(2)}</Text>
            <Text>{product.description}</Text>
            <Box mt={2} display="flex" alignItems="center" gap={2}>
              <Button size="sm" onClick={() => handleDecrease(product.id)}>-</Button>
              <Button size="sm" onClick={() => handleIncrease(product.id)}>+</Button>
              <Button size="sm" colorScheme="red" onClick={() => handleDelete(product.id)}>Delete</Button>
            </Box>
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
