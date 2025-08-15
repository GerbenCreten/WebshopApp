import { Card, CardHeader, CardBody, Heading, Text, Box, Button } from '@chakra-ui/react';
import { useContext } from 'react';
import { ThemeContext } from '../../contexts/Theme.context';
import { Link as RouterLink } from 'react-router-dom';
import { IoPencilOutline } from 'react-icons/io5';
import { useAuth } from '../../contexts/auth';

function Order(props) {
  const { theme } = useContext(ThemeContext);
  const { isSeller, user: me, isAdmin } = useAuth();
  const { id, status, trackAndTraceCode, user, orderProducts } = props;
  const isSellerOfOrder = isSeller && orderProducts?.some((op) => op?.product?.user?.id === me?.id);
  return (
    <Card
      bg={theme === 'dark' ? 'gray.700' : 'gray.400'}
      textColor={theme === 'dark' ? 'white' : 'black'}
      boxShadow={theme === 'dark' ? 'lg' : 'none'}
      position="relative"
    >
      <CardHeader>
        <Heading size="md">Order #{id}</Heading>
        {(isAdmin || isSellerOfOrder) && (
          <Button
            as={RouterLink}
            to={`/orders/edit/${id}`}
            state={{ order: props }}
            colorScheme="cyan"
            position="absolute"
            top="10px"
            right="10px"
            data-cy="edit-order"
          >
            <IoPencilOutline />
          </Button>
        )}
        <Text>Status: {status}</Text>
        <Text>Track & Trace Code: {trackAndTraceCode}</Text>
      </CardHeader>
      <CardBody>
        <Text>User: {user.name}</Text>
        <Text>Address: {`${user.straat} ${user.huisnummer}, ${user.postcode} ${user.stad}, ${user.land}`}</Text>
        <Box>
          {orderProducts.length === 0 ? (
            <Text>No products in this order.</Text>
          ) : (
            orderProducts.map((item, index) => (
              <Box key={index} border="1px solid gray" padding="10px" margin="5px 0">
                <Text>Product Name: {item.product.name}</Text>
                <Text>Unit Price: €{item.product.price.toFixed(2)}</Text>
                <Text>Amount: {item.amount}</Text>
                <Text>Total: €{(item.product.price * item.amount).toFixed(2)}</Text>
                <Text>Description: {item.product.description}</Text>
                <Text>Seller: {item.product.user.name}</Text>
              </Box>
            ))
          )}
        </Box>
        {orderProducts.length > 0 && (
          <Box mt={3} fontWeight="bold">
            Total Order Price: €{
              orderProducts.reduce((sum, item) => sum + item.product.price * item.amount, 0).toFixed(2)
            }
          </Box>
        )}
      </CardBody>
    </Card>
  );
}

export default Order;
