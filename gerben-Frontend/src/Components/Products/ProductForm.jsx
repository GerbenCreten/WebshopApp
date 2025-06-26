//src/Components/Products/ProductForm.jsx
import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { 
  FormControl, 
  FormLabel, 
  Input, 
  Select, 
  Button, 
  VStack, 
  Container, 
  Text, 
  FormErrorMessage,
  Card,
  CardBody,
  CardHeader,
  Heading,
} from '@chakra-ui/react';
import { ThemeContext } from '../../contexts/Theme.context';
import { AuthContext } from '../../contexts/Auth.context';
import { color } from 'framer-motion';

const validationRules = {
  name: {
    required: 'Name is required',
  },
  user_id: {
    required: 'User is required',
    min: { value: 1, message: 'min 1' },
  },
  category_id: {
    required: 'Category is required',
    min: { value: 1, message: 'min 1' },
  },
  description: {
    required: 'Description is required',      
  },
  price: {
    required: 'Price is required',
    min: { value: 0.01, message: 'min 0.01' },
  },
  unitsInStock: {
    required: 'Units in stock is required',
    min: { value: 0, message: 'Cannot be negative' },
  },
};

const EMPTY_PRODUCT = {
  user: {
    id: '',
    name: '',
  },
  category: {
    id: '',
    name: '',
  },
  description: '',
  imgUrl: '',
  price: 0.0,
  unitsInStock: 0,
};

export default function ProductForm({ 
  categories = [], 
  users = [], 
  product = EMPTY_PRODUCT, 
  saveProduct, 
}) {
  const { isAdmin, isSeller, user } = useContext(AuthContext); // Add user to context
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isValid }, 
    reset, 
  } = useForm({
    mode: 'onBlur',
    defaultValues: {
      name: product?.name,
      category_id: product?.category?.id,
      price: product?.price,
      imgUrl: product?.imgUrl,
      description: product?.description,
      user_id: isAdmin ? product?.user?.id : user?.id, // Set user ID for non-admins
    },
  });

  const onSubmit = async (values) => {
    if(!isValid) return;
    await saveProduct({
      id: product?.id,
      ...values,
    },
    {
      throwOnError: false,
      onSuccess: () => {
        navigate('/products');
      },
    });
    reset(); 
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
            {product?.id ? 'Edit Product' : 'Add New Product'}
          </Heading>
        </CardHeader>
        <CardBody>
          <VStack 
            as="form" 
            onSubmit={handleSubmit(onSubmit)} 
            spacing={4} 
            align="stretch"
          >
            <FormControl isInvalid={!!errors.name}>
              <FormLabel>Name</FormLabel>
              <Input
                {...register('name', validationRules.name)}
                placeholder='Product Name'
                required
                data-cy="product-name-input"
                _placeholder={{ color: 'gray.500' }}
              />
              <FormErrorMessage data-cy="product-name-error">{errors.name && errors.name.message}</FormErrorMessage>
            </FormControl>

            {isAdmin ? (
              <FormControl isInvalid={!!errors.user_id}>
                <FormLabel>User</FormLabel>
                <Select
                  {...register('user_id', validationRules.user_id)}
                  placeholder='-- Select a user --'
                  required
                  data-cy="product-user-input"
                  _placeholder={{ color: 'gray.500' }}
                >
                  {users.map(({ id, name }) => (
                    <option key={id} value={id} style={{ color: 'black'}}>
                      {name}
                    </option>
                  ))}
                </Select>
                <FormErrorMessage>{errors.user_id && errors.user_id.message}</FormErrorMessage>
              </FormControl>
            ) : (
              user && (
                <>
                  <Input type="hidden" {...register('user_id')} value={user.id} />
                  <FormControl>
                    <FormLabel>User</FormLabel>
                    <Text p={2} borderRadius="md" data-cy="product-user-display">
                      {user.name}
                    </Text>
                  </FormControl>
                </>
              )
            )}

            <FormControl isInvalid={!!errors.category_id}>
              <FormLabel>Category</FormLabel>
              <Select
                {...register('category_id', validationRules.category_id)}
                placeholder='-- Select a category --'
                required
                data-cy="product-category-input"
                _placeholder={{ color: 'gray.500' }}
              >
                {categories.map(({ id, name }) => (
                  <option key={id} value={id} style={{ color: 'black'}}>
                    {name}
                  </option>
                ))}
              </Select>
              <FormErrorMessage>{errors.category_id && errors.category_id.message}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.description}>
              <FormLabel>Description</FormLabel>
              <Input
                {...register('description', validationRules.description)}
                placeholder='Product Description'
                required
                data-cy="product-description-input"
                _placeholder={{ color: 'gray.500' }}
              />
              <FormErrorMessage>{errors.description && errors.description.message}</FormErrorMessage>
            </FormControl>

            <FormControl>
              <FormLabel>Image URL</FormLabel>
              <Input
                {...register('imgUrl')}
                placeholder='Image URL (Optional)'
                data-cy="product-img-input"
                _placeholder={{ color: 'gray.500' }}
              />
            </FormControl>

            <FormControl isInvalid={!!errors.price}>
              <FormLabel>Price</FormLabel>
              <Input
                {...register('price', validationRules.price)}
                type='number'
                step='0.01'
                placeholder='Price'
                required
                data-cy="product-price-input"
                _placeholder={{ color: 'gray.500' }}
              />
              <FormErrorMessage>{errors.price && errors.price.message}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.unitsInStock}>
              <FormLabel>Units In Stock</FormLabel>
              <Input
                {...register('unitsInStock', {
                  required: 'Units in stock is required',
                  min: { value: 0, message: 'Cannot be negative' },
                })}
                type='number'
                step='1'
                min='0'
                placeholder='Units in stock'
                required
                data-cy="product-units-in-stock-input"
                _placeholder={{ color: 'gray.500' }}
              />
              <FormErrorMessage>{errors.unitsInStock && errors.unitsInStock.message}</FormErrorMessage>
            </FormControl>

            <Button 
              type='submit' 
              colorScheme='blue' 
              size="lg" 
              w="full"
              mt={4}
              data-cy="save-product"
            >
              {product?.id ? 'Save Product' : 'Add Product'}
            </Button>
          </VStack>
        </CardBody>
      </Card>
    </Container>
  );
}
