import { useCallback, useContext, useEffect, useState } from 'react';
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

  // Prefer backend error message if present (Axios error shape)
  const displayError = error?.response?.data?.message || error?.message;

  const methods = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });
  const { handleSubmit, reset, register, formState: { errors } } = methods;

  const [googlePending, setGooglePending] = useState(null); // string | null
  const [googleError, setGoogleError] = useState(null);

  const profileForm = useForm({
    defaultValues: {
      name: '',
      straat: '',
      huisnummer: '',
      postcode: '',
      stad: '',
      land: '',
    },
    mode: 'onBlur',
  });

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

  const submitProfile = useCallback(async (values) => {
    if (!googlePending) return;

    const res = await loginWithGoogle(googlePending, {
      name: values.name,
      straat: values.straat,
      huisnummer: Number(values.huisnummer),
      postcode: values.postcode,
      stad: values.stad,
      land: values.land,
    });

    if (res.ok) {
      const params = new URLSearchParams(search);
      navigate({ pathname: params.get('redirect') || '/', replace: true });
    } else if (res.error) {
      setGoogleError(res.error);
    }
  }, [googlePending, loginWithGoogle, navigate, search]);

  const initGoogle = useCallback(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientId || !window.google?.accounts?.id) return;

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: async ({ credential }) => {
        setGoogleError(null);
        const res = await loginWithGoogle(credential);
        if (res.ok) {
          const params = new URLSearchParams(search);
          navigate({ pathname: params.get('redirect') || '/', replace: true });
        } else if (res.needsProfile) {
          setGooglePending(credential);
        } else if (res.error) {
          setGooglePending(null);
          setGoogleError(res.error);
        }
      },
    });

    const btn = document.getElementById('googleSignInDiv');
    if (btn) {
      window.google.accounts.id.renderButton(
        btn,
        { theme: 'outline', size: 'large', width: 320 },
      );
    }
    window.google.accounts.id.prompt();
  }, [loginWithGoogle, navigate, search]);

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
                <Text
                  color="red.500"
                  textAlign="center"
                  data-cy="login-error-message"
                >
                  {displayError}
                </Text>
              )}

              {googleError && (
                <Text color="red.500" textAlign="center">
                  {googleError}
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
                <FormErrorMessage>
                  {errors.email && errors.email.message}
                </FormErrorMessage>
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
                <FormErrorMessage>
                  {errors.password && errors.password.message}
                </FormErrorMessage>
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
                <div
                  id="googleSignInDiv"
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                />

                {googlePending && (
                  <VStack w="full" spacing={2} align="stretch" mt={2}>
                    <Text textAlign="center">
                      Complete your profile to finish Google sign‑in
                    </Text>

                    <FormControl isInvalid={!!profileForm.formState.errors.name}>
                      <FormLabel>Name</FormLabel>
                      <Input
                        {...profileForm.register('name', { required: 'Name is required' })}
                      />
                      <FormErrorMessage>
                        {profileForm.formState.errors.name?.message}
                      </FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={!!profileForm.formState.errors.straat}>
                      <FormLabel>Straat</FormLabel>
                      <Input
                        {...profileForm.register('straat', { required: 'Straat is required' })}
                      />
                      <FormErrorMessage>
                        {profileForm.formState.errors.straat?.message}
                      </FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={!!profileForm.formState.errors.huisnummer}>
                      <FormLabel>Huisnummer</FormLabel>
                      <Input
                        type="number"
                        {...profileForm.register('huisnummer', {
                          required: 'Huisnummer is required',
                          valueAsNumber: true,
                          validate: (v) => Number.isInteger(Number(v)) || 'Must be an integer',
                        })}
                      />
                      <FormErrorMessage>
                        {profileForm.formState.errors.huisnummer?.message}
                      </FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={!!profileForm.formState.errors.postcode}>
                      <FormLabel>Postcode</FormLabel>
                      <Input
                        {...profileForm.register('postcode', { required: 'Postcode is required' })}
                      />
                      <FormErrorMessage>
                        {profileForm.formState.errors.postcode?.message}
                      </FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={!!profileForm.formState.errors.stad}>
                      <FormLabel>Stad</FormLabel>
                      <Input
                        {...profileForm.register('stad', { required: 'Stad is required' })}
                      />
                      <FormErrorMessage>
                        {profileForm.formState.errors.stad?.message}
                      </FormErrorMessage>
                    </FormControl>

                    <FormControl isInvalid={!!profileForm.formState.errors.land}>
                      <FormLabel>Land</FormLabel>
                      <Input
                        {...profileForm.register('land', { required: 'Land is required' })}
                      />
                      <FormErrorMessage>
                        {profileForm.formState.errors.land?.message}
                      </FormErrorMessage>
                    </FormControl>

                    <Button
                      colorScheme="blue"
                      onClick={profileForm.handleSubmit(submitProfile)}
                    >
                      Submit
                    </Button>
                  </VStack>
                )}
              </VStack>
            </VStack>
          </CardBody>
        </Card>
      </Container>
    </FormProvider>
  );
}
