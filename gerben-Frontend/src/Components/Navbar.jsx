import { NavLink } from 'react-router-dom';
import { Box, Flex, Link, HStack, Center } from '@chakra-ui/react';
import { IoHome } from "react-icons/io5";
export default function Navbar() {
  return (
    <Box as="nav" bg="gray.100" p={4} boxShadow="md" position="sticky" top={0} zIndex={1}>
      <Center>
        <Flex
          maxW="1200px"
          mx="auto"
          flexDirection={{ base: 'column', sm: 'row' }}
          alignItems={{ base: 'flex-start', sm: 'center' }}
        >
          <HStack spacing={4} mb={{ base: 4, sm: 0 }}>
            <Link as={NavLink} to="/home" px={2} py={1} rounded="md" _hover={{ bg: 'gray.200' }}>
              <IoHome />
            </Link>
            <Link as={NavLink} to="/products" px={2} py={1} rounded="md" _hover={{ bg: 'gray.200' }}>
              Products
            </Link>
            <Link as={NavLink} to="/categories" px={2} py={1} rounded="md" _hover={{ bg: 'gray.200' }}>
              Categories
            </Link>
            <Link as={NavLink} to="/about" px={2} py={1} rounded="md" _hover={{ bg: 'gray.200' }}>
              About us
            </Link>
            <Link as={NavLink} to="/orders" px={2} py={1} rounded="md" _hover={{ bg: 'gray.200' }}>
              Orders
            </Link>

          </HStack>
          <Box flexGrow={1}></Box>
        </Flex>
      </Center>
    </Box>
  );
}
