import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { ThemeContext } from '../../contexts/Theme.context';
import { post } from '../../api';
import {
  Card, CardHeader, CardBody, Heading, Text, Textarea, Button,
  FormControl, FormLabel, FormErrorMessage, Container,
} from '@chakra-ui/react';

export default function SellerApplicationForm() {
  const { theme } = useContext(ThemeContext);
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful }, reset } = useForm();

  const onSubmit = async (data) => {
    await post('seller-applications', { arg: data });
    reset();
  };

  return (
    <Container maxW="container.sm" pt={10}>
      <Card bg={theme === 'dark' ? 'gray.700' : 'gray.400'} textColor={theme === 'dark' ? 'white' : 'black'}>
        <CardHeader>
          <Heading size="lg" textAlign="center" textColor={theme === 'dark' ? 'white' : 'black'}>Apply to Become a Seller</Heading>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FormControl isInvalid={!!errors.message} mb={4}>
              <FormLabel textColor={theme === 'dark' ? 'white' : 'black'}>Motivation Message</FormLabel>
              <Textarea
                {...register('message', { required: 'Message is required', minLength: { value: 10, message: 'Minimum 10 characters' }, maxLength: { value: 1000, message: 'Maximum 1000 characters' } })}
                placeholder="Why do you want to become a seller?"
                rows={5}
                textColor={theme === 'dark' ? 'white' : 'black'}
                bg={theme === 'dark' ? 'gray.800' : 'white'}
              />
              <FormErrorMessage>{errors.message && errors.message.message}</FormErrorMessage>
            </FormControl>
            <Button type="submit" colorScheme="blue" isLoading={isSubmitting} 
              isDisabled={isSubmitSuccessful} w="full">
              Submit Application
            </Button>
            {isSubmitSuccessful && <Text color="green.400" mt={3}>Application submitted!</Text>}
          </form>
        </CardBody>
      </Card>
    </Container>
  );
}
