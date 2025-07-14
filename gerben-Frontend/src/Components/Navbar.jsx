import { NavLink } from 'react-router-dom';
import { Box, Flex, Link, HStack, Center, theme, Text } from '@chakra-ui/react';
import { IoHome, IoCart } from 'react-icons/io5'; // Removed MdAccountCircle
import { MdAccountCircle } from 'react-icons/md'; // Corrected import for MdAccountCircle
import { themes, ThemeContext } from '../contexts/Theme.context';
import { useContext, useEffect, useState } from 'react';
import { IoMoonSharp, IoSunny } from 'react-icons/io5'; // 👈 4
import { useAuth } from '../contexts/auth';
import { getById } from '../api';
import useSWR from 'swr';

export default function Navbar() {
  const { isAuthed } = useAuth();
  const { theme, toggleTheme } = useContext(ThemeContext); // 👈 2
  const [cartCount, setCartCount] = useState(0); // Added state for cart count

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      setCartCount(cart.length);
    };

    updateCartCount();

    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  const {
    data: userRoles = [],
    isLoading,
    error,
  } = useSWR(isAuthed ? 'users/me/roles' : null, getById);

  const roles = userRoles.roles ? JSON.parse(userRoles.roles) : [];
  const isAdmin = roles.includes('admin');
  const isSeller = roles.includes('seller');

  return (
    <Box as="nav" bg={theme === 'dark' ? 'gray.700' : 'gray.400'} textColor={theme === 'dark' ? 'white' : 'black'} p={4} boxShadow="md" position="sticky" top={0} zIndex={1}>
      <Center>
        <Flex
          maxW="1200px"
          mx="auto"
          flexDirection={{ base: 'column', sm: 'row' }}
          alignItems={{ base: 'flex-start', sm: 'center' }}
        >
          <HStack spacing={4} mb={{ base: 4, sm: 0 }}>
            <Link as={NavLink} data-cy="home" to="/home" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
              <IoHome />
            </Link>
            <Link as={NavLink} data-cy="products" to="/products" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
              Products
            </Link>
            <Link as={NavLink} data-cy="categories" to="/categories" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
              Categories
            </Link>
            <Link as={NavLink} data-cy="about" to="/about" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
              About us
            </Link>
            <Link as={NavLink} data-cy="orders" to="/orders" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
              Orders
            </Link>
            {/* Seller Applications links */}
            {isAuthed && !isSeller && !isAdmin && (
              <Link as={NavLink} data-cy="seller-applications" to="/seller-applications" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
                Become a Seller
              </Link>
            )}
            {isAdmin && (
              <Link as={NavLink} data-cy="admin-seller-applications" to="/seller-applications/admin" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
                Seller Applications
              </Link>
            )}
            {isAdmin && (
              <Link as={NavLink} data-cy="users" to="/users" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
                Users
              </Link>
            )}    
            {isAdmin && (
              <Link as={NavLink} data-cy="all-orders" to="/orders/all" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
                All Orders
              </Link>)}
            { isAuthed ? (
              <Link as={NavLink} data-cy="logout" to="/logout" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
                Logout
              </Link>
            ) : (
              <Link as={NavLink} data-cy="login" to="/login" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
                Login
              </Link>
            )}
            { isAuthed && (
              <Text data-cy="user-roles" px={2} py={1} rounded="md">
                Roles: {roles.join(', ')}
              </Text>
            )}
         
          </HStack>
          <Box flexGrow={1}></Box>
          <HStack spacing={4}>
            <Link as={NavLink} data-cy="cart" to="/cart" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
              <IoCart />
              <Text as="span" ml={1} data-cy="cart-count">{cartCount}</Text>
            </Link>
            <button
              className='btn btn-secondary'
              type='button'
              onClick={toggleTheme}
            >
              {theme === themes.dark ? <IoSunny /> : <IoMoonSharp />}
            </button>
            { isAuthed && (
              <Link as={NavLink} data-cy="myAccount" to="/users/me/complex" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
                <MdAccountCircle />
              
              </Link>
            )}
          </HStack>
        </Flex>
      </Center>
    </Box>
  );
}
