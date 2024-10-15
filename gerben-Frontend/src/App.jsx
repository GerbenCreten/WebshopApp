import Products from "./Components/Products/Product";
import ProductList from "./Components/Products/ProductList";
import { CategoryList} from "./Components/Categories/CategoryList";
import { PRODUCT_DATA } from "./api/mock_data";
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
       <ProductList/>
       <CategoryList/>
       </ChakraProvider>
  );
}

export default App;
