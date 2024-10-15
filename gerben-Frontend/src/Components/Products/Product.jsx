import { Card, CardHeader, CardBody, CardFooter, Heading, Text, Button } from '@chakra-ui/react'


function Product(props) {
  const handleAddToCart = () => {
    console.log('Add to cart clicked for product:', props.name);
  }
  const { name, price, category, seller } = props;
  return (
    <Card >
      <CardHeader>
        <Heading size="md">{name}</Heading>
      </CardHeader>
      <CardBody>
        <Text>€{price}</Text>
        <Text>{category.name}</Text>
        <Text>{seller.name}</Text>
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
