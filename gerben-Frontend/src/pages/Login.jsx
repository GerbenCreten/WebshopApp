import { useCallback, useContext, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { FormProvider, useForm } from 'react-hook-form';
import {
  FormControl,
  FormLabel,
  Input,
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
import { ThemeContext } from '../contexts/Theme.context';
import { useAuth } from '../contexts/auth';

const validationRules = {
  email: {
    required: 'Email is required',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Invalid email format',
    },
  },
  password: {
    required: 'Password is required',
  },
};

export default function Login() {
  const { search } = useLocation();
  const { error, loading, login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);

  const methods = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });
  const { handleSubmit, reset, register, formState: { errors } } = methods;

  const handleCancel = useCallback(() => {
    reset();
  }, [reset]);

  const handleLogin = useCallback(
    async ({ email, password }) => {
      const loggedIn = await login(email, password);
      if (loggedIn) {
        const params = new URLSearchParams(search);
        navigate({
          pathname: params.get('redirect') || '/',
          replace: true,
        });
      }
    },
    [login, navigate, search],
  );

  const initGoogle = useCallback(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientId || !window.google?.accounts?.id) return;

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: async ({ credential }) => {
        const ok = await loginWithGoogle(credential);
        if (ok) {
          const params = new URLSearchParams(search);
          navigate({ pathname: params.get('redirect') || '/', replace: true });
        }
      },
    });

    const btn = document.getElementById('googleSignInDiv');
    if (btn) {
      window.google.accounts.id.renderButton(btn, { theme: 'outline', size: 'large' });
    }
    window.google.accounts.id.prompt();
  }, [loginWithGoogle, navigate, search]);

  // Initialize on mount
  useEffect(() => {
    initGoogle();
  }, [initGoogle]);

  return (
    <FormProvider {...methods}>
      <Container maxW="container.sm" pt={10}>
        <Card
          variant="outline"
          w="full"
          boxShadow="md"
          bg={theme === 'dark' ? 'gray.700' : 'gray.400'}
          textColor={theme === 'dark' ? 'white' : 'black'}
        >
          <CardHeader>
            <Heading size="lg" textAlign="center">
              Sign In
            </Heading>
          </CardHeader>
          <CardBody>
            <VStack
              as="form"
              onSubmit={handleSubmit(handleLogin)}
              spacing={4}
              align="stretch"
            >
              {error && (
                <Text color="red.500" textAlign="center" data-cy="login-error-message">
                  {error.message}
                </Text>
              )}

              <FormControl isInvalid={!!errors.email}>
                <FormLabel>Email</FormLabel>
                <Input
                  id="email"
                  {...register('email', validationRules.email)}
                  type="email"
                  placeholder="your@email.com"
                  data-cy='email-input'

                />
                <FormErrorMessage>{errors.email && errors.email.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.password}>
                <FormLabel>Password</FormLabel>
                <Input
                  id="password"
                  {...register('password', validationRules.password)}
                  type="password"
                  placeholder="Enter your password"
                  data-cy="password-input"
                />
                <FormErrorMessage>{errors.password && errors.password.message}</FormErrorMessage>
              </FormControl>

              <VStack spacing={2} w="full">
                <Button
                  type="submit"
                  colorScheme="blue"
                  size="lg"
                  w="full"
                  isLoading={loading}
                  data-cy="login-submit-button"
                >
                  Sign In
                </Button>
                <Button
                  type="button"
                  colorScheme="gray"
                  size="lg"
                  w="full"
                  onClick={handleCancel}
                  data-cy="login-cancel-button"
                >
                  Cancel
                </Button>
                <Button
                  as={Link}
                  to="/register"
                  colorScheme="teal"
                  size="lg"
                  w="full"
                  data-cy="register-link-button"
                >
                  Register
                </Button>
                <div id="googleSignInDiv" style={{ width: '100%', display: 'flex', justifyContent: 'center' }} />
              </VStack>
            </VStack>
          </CardBody>
        </Card>
      </Container>
    </FormProvider>
  );
}
