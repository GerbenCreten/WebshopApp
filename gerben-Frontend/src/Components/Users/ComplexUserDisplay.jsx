import { Card, CardHeader, CardBody, Heading, Text } from '@chakra-ui/react';
import { useContext } from 'react';
import { ThemeContext } from '../../contexts/Theme.context';

const ComplexUserDisplay = ({ user }) => {
  const { theme } = useContext(ThemeContext);

  const parsedRoles = typeof user.roles === 'string' ? JSON.parse(user.roles) : user.roles;

  return (
    <Card key={user.id} bg={theme === 'dark' ? 'gray.700' : 'gray.400'} textColor={theme === 'dark' ? 'white' : 'black'} boxShadow={theme === 'dark' ? 'lg' : 'none'}>
      <CardHeader>
        <Heading size="md">{user.name}</Heading>
      </CardHeader>
      <CardBody>
        <Text>Email: {user.email}</Text>
        <Text>Address: {user.straat} {user.huisnummer}, {user.postcode} {user.stad}, {user.land}</Text>
        <Text>Roles: {Array.isArray(parsedRoles) ? parsedRoles.join(', ') : parsedRoles}</Text>
      </CardBody>
    </Card>
  );
};

export default ComplexUserDisplay;
