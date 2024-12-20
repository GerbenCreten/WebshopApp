import { Card, CardHeader, CardBody, CardFooter, Heading, Text, Box } from '@chakra-ui/react';
import { NavLink } from 'react-router-dom'; 
import { useContext } from 'react';
import { ThemeContext } from '../../contexts/Theme.context';

function Category(props) {
  const { theme } = useContext(ThemeContext);
  const { id, name, description, imgUrl } = props;
  return (
    <NavLink to={`/categories/${id}/products`}>
      <Card bg={theme === 'dark' ? 'gray.700' : 'gray.400'}  textColor={theme === 'dark' ? 'white' : 'black'} boxShadow={theme === 'dark' ? 'lg' : 'none'}>
        <CardHeader>
          <Heading size="md" data-cy="category-name">{name}</Heading>
        </CardHeader>
        <CardBody>
          <Text data-cy="category-description">{description}</Text>
          <Box 
            border="2px solid black" 
            borderRadius="15px" 
            overflow="hidden" 
            display="block" 
            width="100%" 
            height="300px"
            backgroundColor="white" 
          >
            <img 
              src={imgUrl} 
              alt={name} 
              style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
              data-cy="category-image"
            />
          </Box>
        </CardBody>
        <CardFooter>
        </CardFooter>
      </Card>
    </NavLink>
  );
}

export default Category;
