import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import {
  FormControl,
  FormLabel,
  Input,
  Button,
  VStack,
  Container,
  FormErrorMessage,
  Card,
  CardBody,
  CardHeader,
  Heading,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router';
import { ThemeContext } from '../../contexts/Theme.context';
// import { AuthContext } from '../../contexts/Auth.context';
import { post } from '../../api';

const validationRules = {
  name: {
    required: 'Name is required',
  },
  email: {
    required: 'Email is required',
    pattern: {
      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
      message: 'Invalid email address',
    },
  },
  password: {
    required: 'Password is required',
    minLength: {
      value: 12,
      message: 'Password must be at least 12 characters',
    },
  },
  huisnummer: {
    required: 'House number is required',
  },
  straat: {
    required: 'Street is required',
  },
  postcode: {
    required: 'Postal code is required',
  },
  stad: {
    required: 'City is required',
  },
  land: {
    required: 'Country is required',
  },
};

export default function RegistrationForm() {
  // const { registerUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isValid },
    reset,
  } = useForm({
    mode: 'onBlur',
  });

  const [apiError, setApiError] = React.useState(null);

  const onSubmit = async (values) => {
    if (!isValid) return;
    setApiError(null);
    try {
      await post('users', { arg: values });
      navigate('/login');
      reset();
    } catch (err) {
      // Try to extract validation errors from backend
      const details = err?.response?.data?.details?.body;
      let foundFieldError = false;
      if (details && typeof details === 'object') {
        Object.entries(details).forEach(([field, fieldErrors]) => {
          if (Array.isArray(fieldErrors) && fieldErrors.length > 0) {
            setError(field, { type: 'server', message: fieldErrors[0].message });
            foundFieldError = true;
          }
        });
      }
      if (!foundFieldError) {
        setApiError(err?.response?.data?.message || 'Registration failed');
      }
    }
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
            Register
          </Heading>
        </CardHeader>
        <CardBody>
          <VStack
            as="form"
            onSubmit={handleSubmit(onSubmit)}
            spacing={4}
            align="stretch"
          >
            {apiError && (
              <div style={{ color: 'red', textAlign: 'center' }}>{apiError}</div>
            )}
            <FormControl isInvalid={!!errors.name}>
              <FormLabel>Name</FormLabel>
              <Input
                {...register('name', validationRules.name)}
                placeholder="Name"
              />
              <FormErrorMessage>{errors.name && errors.name.message}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.email}>
              <FormLabel>Email</FormLabel>
              <Input
                {...register('email', validationRules.email)}
                placeholder="Email"
              />
              <FormErrorMessage>{errors.email && errors.email.message}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.password}>
              <FormLabel>Password</FormLabel>
              <Input
                type="password"
                {...register('password', validationRules.password)}
                placeholder="Password"
              />
              <FormErrorMessage>{errors.password && errors.password.message}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.huisnummer}>
              <FormLabel>House Number</FormLabel>
              <Input
                {...register('huisnummer', validationRules.huisnummer)}
                placeholder="House Number"
              />
              <FormErrorMessage>{errors.huisnummer && errors.huisnummer.message}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.straat}>
              <FormLabel>Street</FormLabel>
              <Input
                {...register('straat', validationRules.straat)}
                placeholder="Street"
              />
              <FormErrorMessage>{errors.straat && errors.straat.message}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.postcode}>
              <FormLabel>Postal Code</FormLabel>
              <Input
                {...register('postcode', validationRules.postcode)}
                placeholder="Postal Code"
              />
              <FormErrorMessage>{errors.postcode && errors.postcode.message}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.stad}>
              <FormLabel>City</FormLabel>
              <Input
                {...register('stad', validationRules.stad)}
                placeholder="City"
              />
              <FormErrorMessage>{errors.stad && errors.stad.message}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={!!errors.land}>
              <FormLabel>Country</FormLabel>
              <Input
                {...register('land', validationRules.land)}
                placeholder="Country"
              />
              <FormErrorMessage>{errors.land && errors.land.message}</FormErrorMessage>
            </FormControl>

            <Button
              type="submit"
              colorScheme="blue"
              size="lg"
              w="full"
              mt={4}
            >
              Register
            </Button>
          </VStack>
        </CardBody>
      </Card>
    </Container>
  );
}
