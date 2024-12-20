import { background, extendTheme } from '@chakra-ui/react';
import { cardTheme } from './Components/Card';

const theme = extendTheme({
  styles: {
    global: {
      body: {
        bg: 'gray.200', 
      },
    },
  },
  components: {
    Card: cardTheme,
  },
});

export default theme;
