import { Box, Button, Container, Flex, Heading, Icon, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { FaShippingFast, FaShieldAlt, FaTags } from 'react-icons/fa';
import { useContext } from 'react';
import { ThemeContext } from '../contexts/Theme.context';

const Feature = ({ icon, title, desc, theme }) => {
  const cardBg = theme === 'dark' ? 'gray.700' : 'white';
  const titleColor = theme === 'dark' ? 'gray.100' : 'gray.800';
  const textColor = theme === 'dark' ? 'gray.300' : 'gray.600';
  const borderColor = theme === 'dark' ? 'whiteAlpha.200' : 'blackAlpha.200';

  return (
    <Box
      p={6}
      bg={cardBg}
      borderRadius="lg"
      boxShadow="md"
      borderWidth="1px"
      borderColor={borderColor}
    >
      <Flex align="center" mb={3} gap={3}>
        <Icon as={icon} boxSize={6} color="blue.400" />
        <Heading as="h3" size="md" color={titleColor}>
          {title}
        </Heading>
      </Flex>
      <Text color={textColor}>{desc}</Text>
    </Box>
  );
};

const Home = () => {
  const { theme } = useContext(ThemeContext);
  const headingColor = theme === 'dark' ? 'gray.100' : 'gray.900';
  const subTextColor = theme === 'dark' ? 'gray.300' : 'gray.600';

  return (
    <Box as="section" py={{ base: 10, md: 16 }}>
      <Container maxW="6xl">
        {/* Hero */}
        <Flex
          align="center"
          justify="center"
          gap={10}
          direction={{ base: 'column', md: 'row' }}
        >
          <Box flex="1" textAlign={{ base: 'center', md: 'left' }}>
            <Heading as="h1" size="2xl" lineHeight="short" color={headingColor}>
              Welcome to The Shop
            </Heading>
            <Text mt={4} fontSize="lg" color={subTextColor}>
              Discover great products, manage your orders, or apply and become a seller.
            </Text>
            <Stack
              direction={{ base: 'column', sm: 'row' }}
              spacing={4}
              mt={8}
              justify={{ base: 'center', md: 'flex-start' }}
            >
              <Button as={RouterLink} to="/products" colorScheme="blue" size="lg">
                Browse Products
              </Button>
              <Button
                as={RouterLink}
                to="/categories"
                variant="outline"
                size="lg"
                color={theme === 'dark' ? 'gray.100' : 'gray.800'}
                borderColor={theme === 'dark' ? 'whiteAlpha.400' : 'blackAlpha.400'}
                _hover={{
                  bg: theme === 'dark' ? 'whiteAlpha.100' : 'blackAlpha.50',
                }}
              >
                Explore Categories
              </Button>
            </Stack>
          </Box>
          {/* Decorative box removed as requested */}
        </Flex>

        {/* Features */}
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mt={16}>
          <Feature
            icon={FaShippingFast}
            title="Fast Delivery"
            desc="Get your orders delivered quickly and reliably."
            theme={theme}
          />
          <Feature
            icon={FaShieldAlt}
            title="Secure"
            desc="Your data and payments are handled securely."
            theme={theme}
          />
          <Feature
            icon={FaTags}
            title="Great Deals"
            desc="Find competitive prices and special offers."
            theme={theme}
          />
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default Home;
