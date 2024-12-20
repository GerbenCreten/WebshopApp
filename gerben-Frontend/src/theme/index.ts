import { background, extendTheme } from '@chakra-ui/react';
import { Card } from './components/Card';

const theme = extendTheme({
  styles: {
    global: {
      body: {
        bg: 'gray.200', 
      },
    },
  },
  components: {
    Card: Card,
  },
});

export default theme;
