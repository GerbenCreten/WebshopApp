// src/components/Error.jsx
import { isAxiosError } from 'axios';
import { Alert, AlertIcon, AlertTitle, AlertDescription } from '@chakra-ui/react';

export default function Error({ error }) {
  if (isAxiosError(error)) {
    return (
      <Alert status='error'>
        <AlertIcon />
        <div>
          <AlertTitle>Oops, something went wrong</AlertTitle>
          <AlertDescription>
            {error?.response?.data?.message || error.message}
            {error?.response?.data?.details && (
              <>
                :
                <br />
                {JSON.stringify(error.response.data.details)}
              </>
            )}
          </AlertDescription>
        </div>
      </Alert>
    );
  }

  if (error) {
    return (
      <Alert status='error'>
        <AlertIcon />
        <div>
          <AlertTitle>An unexpected error occurred</AlertTitle>
          <AlertDescription>
            {error.message || JSON.stringify(error)}
          </AlertDescription>
        </div>
      </Alert>
    );
  }

  return null; 
}
