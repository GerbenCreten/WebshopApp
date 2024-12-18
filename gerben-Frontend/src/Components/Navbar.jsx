import { NavLink } from 'react-router-dom';
import { Box, Flex, Link, HStack, Center, theme } from '@chakra-ui/react';
import { IoHome } from "react-icons/io5";
import { themes, ThemeContext } from '../contexts/Theme.context';
import { useContext } from 'react';
import { IoMoonSharp, IoSunny } from 'react-icons/io5'; // 👈 4
import { useAuth } from '../contexts/auth';


export default function Navbar() {
  const { isAuthed } = useAuth();
  const { theme, toggleTheme } = useContext(ThemeContext); // 👈 2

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
            { isAuthed ? (
              <Link as={NavLink} data-cy="logout" to="/logout" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
                Logout
              </Link>
            ) : (
              <Link as={NavLink} data-cy="login" to="/login" px={2} py={1} rounded="md" _hover={{ bg: theme === 'dark' ? 'gray.600' : 'gray.200' }}>
                Login
              </Link>
            )}
            <button
          className='btn btn-secondary'
          type='button'
          onClick={toggleTheme}
        >
          {theme === themes.dark ? <IoSunny /> : <IoMoonSharp />}
        </button>
          </HStack>
          <Box flexGrow={1}></Box>
        </Flex>
      </Center>
    </Box>
  );
}
