import { useContext, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  FormControl,
  FormLabel,
  Input,
  Select,
  Button,
  VStack,
  Container,
  FormErrorMessage,
  Card,
  CardBody,
  CardHeader,
  Heading,
  Text,
  Box,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router';
import { ThemeContext } from '../../contexts/Theme.context';
import { useAuth } from '../../contexts/auth';

const EMPTY_ORDER = {
  id: 0,
  status: '',
  trackAndTraceCode: '',
  user: {
    id: 0,
    name: '',
    straat: '',
    huisnummer: '',
    postcode: '',
    stad: '',
    land: '',
  },
  orderProducts: [],
};

export default function OrderForm({ order = EMPTY_ORDER, updateOrder }) {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const { isAdmin } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm({
    mode: 'onBlur',
    defaultValues: order,
  });

  useEffect(() => {
    reset(order);
  }, [order, reset]);

  const onSubmit = async (values) => {
    if (!isValid) return;
    const { id, status, trackAndTraceCode } = values;
    await updateOrder(
      { id, status, trackAndTraceCode },
      {
        throwOnError: false,
        onSuccess: () => {
          navigate(isAdmin ? '/orders/all' : '/orders');
        },
      },
    );

  };

  return (
    <Container maxW="container.md" pt={10}>
      <Card 
        variant="outline" 
        w="full" 
        boxShadow="md"
        bg={theme === 'dark' ? 'gray.700' : 'gray.400'} 
        textColor={theme === 'dark' ? 'white' : 'black'}
      >
        <CardHeader>
          <Heading size="lg" textAlign="center">
            Update Order
          </Heading>
        </CardHeader>
        <CardBody>
          <VStack
            as="form"
            onSubmit={handleSubmit(onSubmit)}
            spacing={4}
            align="stretch"
          >
            <FormControl isInvalid={!!errors.status}>
              <FormLabel>Status</FormLabel>
              <Select
                {...register('status', { required: 'Status is required' })}
                placeholder="-- Select a status --"
              >
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </Select>
              <FormErrorMessage>{errors.status && errors.status.message}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.trackAndTraceCode}>
              <FormLabel>Track & Trace Code</FormLabel>
              <Input
                {...register('trackAndTraceCode', {
                  maxLength: {
                    value: 255,
                    message: 'Max length is 255 characters',
                  },
                })}
                placeholder="Track & Trace Code"
              />
              <FormErrorMessage>
                {errors.trackAndTraceCode && errors.trackAndTraceCode.message}
              </FormErrorMessage>
            </FormControl>

            <Box>
              <Text>User: {order.user?.name}</Text>
              <Text>
                Address: {`
                  ${order.user?.straat} ${order.user?.huisnummer},
                  ${order.user?.postcode} ${order.user?.stad},
                  ${order.user?.land}`}
              </Text>
              {order.orderProducts?.map((item, index) => (
                <Box key={index} border="1px solid gray" padding="10px" margin="5px 0">
                  <Text>Product Name: {item.product?.name}</Text>
                  <Text>Price: €{item.product?.price}</Text>
                  <Text>Description: {item.product?.description}</Text>
                  <Text>Seller: {item.product?.user?.name}</Text>
                </Box>
              ))}
            </Box>

            <Button
              type="submit"
              colorScheme="blue"
              size="lg"
              w="full"
              mt={4}
            >
              Update Order
            </Button>
          </VStack>
        </CardBody>
      </Card>
    </Container>
  );
}
