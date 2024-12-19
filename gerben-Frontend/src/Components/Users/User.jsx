import { Card, CardHeader, CardBody, Heading, Text, Button } from '@chakra-ui/react';
import { useContext } from 'react';
import { ThemeContext } from '../../contexts/Theme.context';

const User = ({ id, name, email, straat, huisnummer, postcode, stad, land, roles }) => {
  const { theme } = useContext(ThemeContext);

  const handleAddSellerRole = () => {
    // Empty function to add seller role
  };

  const handleRemoveSellerRole = () => {
    // Empty function to remove seller role
  };

  const parsedRoles = typeof roles === 'string' ? JSON.parse(roles) : roles;
  const isSeller = Array.isArray(parsedRoles) ? parsedRoles.includes('seller') : parsedRoles === 'seller';
  console.log('user ' +  name + " is seller?:"+  isSeller);

  return (
    <Card key={id} bg={theme === 'dark' ? 'gray.700' : 'gray.400'} textColor={theme === 'dark' ? 'white' : 'black'} boxShadow={theme === 'dark' ? 'lg' : 'none'}>
      <CardHeader>
        <Heading size="md">{name}</Heading>
      </CardHeader>
      <CardBody>
        <Text>Email: {email}</Text>
        <Text>Address: {straat} {huisnummer}, {postcode} {stad}, {land}</Text>
        <Text>Roles: {Array.isArray(parsedRoles) ? parsedRoles.join(', ') : parsedRoles}</Text>
        {isSeller ? (
          <Button colorScheme="red" onClick={handleRemoveSellerRole} mt={4}>
            Remove Seller Role
          </Button>
        ) : (
          <Button colorScheme="green" onClick={handleAddSellerRole} mt={4}>
            Make Seller
          </Button>
        )}
      </CardBody>
    </Card>
  );
};

export default User;
