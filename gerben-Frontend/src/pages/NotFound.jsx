// src/pages/NotFound.jsx
import { useLocation, useNavigate, Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Heading, Text, Code, Stack } from '@chakra-ui/react';
import { useContext } from 'react';
import { ThemeContext } from '../contexts/Theme.context';

const NotFound = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { theme } = useContext(ThemeContext);

  const headingColor = theme === 'dark' ? 'gray.100' : 'gray.900';
  const textColor = theme === 'dark' ? 'gray.300' : 'gray.600';

  const handleGoBack = () => navigate(-1);

  return (
    <Box as="section" py={{ base: 10, md: 16 }}>
      <Container maxW="3xl">
        <Heading as="h1" size="xl" color={headingColor} mb={4}>
          Pagina niet gevonden
        </Heading>
        <Text color={textColor} fontSize="lg" mb={6}>
          Er is geen pagina met als url <Code colorScheme="red">{pathname}</Code>, probeer iets anders.
        </Text>
        <Stack direction={{ base: 'column', sm: 'row' }} spacing={4}>
          <Button
            onClick={handleGoBack}
            variant="outline"
            color={theme === 'dark' ? 'gray.100' : 'gray.800'}
            borderColor={theme === 'dark' ? 'whiteAlpha.400' : 'blackAlpha.400'}
            _hover={{ bg: theme === 'dark' ? 'whiteAlpha.100' : 'blackAlpha.50' }}
          >
            Ga terug
          </Button>
          <Button as={RouterLink} to="/home" colorScheme="blue">
            Naar home
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default NotFound;
