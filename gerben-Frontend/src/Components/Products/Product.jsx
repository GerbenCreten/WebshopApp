import { Card, CardHeader, CardBody, CardFooter, Heading, Text, Button, Box } from '@chakra-ui/react'


function Product(props) {
  const handleAddToCart = () => {
    console.log('Add to cart clicked for product:', props.name);
  }
  const { name, price, category, user, imgUrl } = props;
  return (
    <Card >
      <CardHeader>
        <Heading size="md">{name}</Heading>
      </CardHeader>
      <CardBody>
        <Text>€{price}</Text>
        <Text>{category.name}</Text>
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
        <Text>{"Seller: " + user.name}</Text>
      </CardBody>
      <CardFooter>
      <Button variant={'solid'} colorScheme='cyan' width='100%' onClick={handleAddToCart}>
        Add to cart
      </Button>
      </CardFooter>
    </Card>
  )
}

export default Product;
