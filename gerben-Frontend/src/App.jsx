
import theme from './theme';
import {
  ChakraProvider,
  Box,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Heading,
  Center,
} from '@chakra-ui/react';


function App() {
  return (
    <ChakraProvider theme={theme}>
       </ChakraProvider>
  );
}

export default App;
