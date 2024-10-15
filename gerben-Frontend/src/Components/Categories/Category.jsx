import { Card, CardHeader, CardBody, CardFooter, Heading, Text, Box } from '@chakra-ui/react';
import { NavLink } from 'react-router-dom'; 

function Category(props) {
  const { id, name, description, imgUrl } = props;
  return (
    <NavLink to={`/categories/${id}/products`}>
    <Card>
      <CardHeader>
        <Heading size="md">{name}</Heading>
      </CardHeader>
      <CardBody>
        <Text>{description}</Text>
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
