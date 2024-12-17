import { Card, CardHeader, CardBody, Heading, Text, Box } from '@chakra-ui/react'
import { useContext } from 'react';
import { ThemeContext } from '../../contexts/Theme.context';

function Order(props) {
  const { theme } = useContext(ThemeContext);
  const { id, status, trackAndTraceCode, user, orderProducts } = props;
  return (
    <Card bg={theme === 'dark' ? 'gray.700' : 'gray.400'}  textColor={theme === 'dark' ? 'white' : 'black'} boxShadow={theme === 'dark' ? 'lg' : 'none'}>
      <CardHeader>
        <Heading size="md">Order #{id}</Heading>
        <Text>Status: {status}</Text>
        <Text>Track & Trace Code: {trackAndTraceCode}</Text>
      </CardHeader>
      <CardBody>
        <Text>User: {user.name}</Text>
        <Text>Address: {`${user.straat} ${user.huisnummer}, ${user.postcode} ${user.stad}, ${user.land}`}</Text>
        <Box>
          {orderProducts.map((item, index) => (
            <Box key={index} border="1px solid gray" padding="10px" margin="5px 0">
              <Text>Product Name: {item.product.name}</Text>
              <Text>Price: €{item.product.price}</Text>
              <Text>Description: {item.product.description}</Text>
              <Text>Seller: {item.product.user.name}</Text>
            </Box>
          ))}
        </Box>
      </CardBody>
    </Card>
  )
}

export default Order;
