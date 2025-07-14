import { useContext } from 'react';
import useSWR from 'swr';
import { getAll } from '../../api';
import { AuthContext } from '../../contexts/Auth.context';
import { ThemeContext } from '../../contexts/Theme.context';
import { Card, CardHeader, CardBody, Heading, Text, SimpleGrid, Container } from '@chakra-ui/react';

export default function SellerApplicationsAdminList() {
  const { isAdmin } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);
  const { data = {}, isLoading, error } = useSWR(isAdmin ? 'seller-applications' : null, getAll);
  const applications = data.items || [];

  if (!isAdmin) return <Text textColor={theme === 'dark' ? 'white' : 'black'}>You are not authorized to view this page.</Text>;
  if (isLoading) return <Text textColor={theme === 'dark' ? 'white' : 'black'}>Loading...</Text>;
  if (error) return <Text color="red.400">Failed to load applications.</Text>;

  return (
    <Container maxW="container.lg" pt={10}>
      <Heading size="lg" mb={6} textColor={theme === 'dark' ? 'white' : 'black'}>Seller Applications</Heading>
      <SimpleGrid spacing={4}
        templateColumns='repeat(auto-fill, minmax(400px, 1fr))'
        textColor={theme === 'dark' ? 'white' : 'black'}>
        {(applications.length === 0) ? (
          <Text textColor={theme === 'dark' ? 'white' : 'black'}>No applications found.</Text>
        ) : (
          applications.map((app) => (
            <Card key={app.id}
              bg={theme === 'dark' ? 'gray.700' : 'gray.400'}
              boxShadow={theme === 'dark' ? 'lg' : 'none'}
              textColor={theme === 'dark' ? 'white' : 'black'}>
              <CardHeader>
                <Heading size="md" textColor={theme === 'dark' ? 'white' : 'black'}>{app.user.name} ({app.user.email})</Heading>
              </CardHeader>
              <CardBody>
                <Text textColor={theme === 'dark' ? 'white' : 'black'}><b>Message:</b> {app.message}</Text>
                <Text mt={2} fontSize="sm" color="gray.500">
                  Submitted: {new Date(app.createdAt).toLocaleString()}
                </Text>
              </CardBody>
            </Card>
          ))
        )}
      </SimpleGrid>
    </Container>
  );
}
