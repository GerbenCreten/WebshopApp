import { Card, CardHeader, CardBody, CardFooter, Heading, Text } from '@chakra-ui/react'

function Product(props) {
  const { name, price, description, seller } = props;
  return (
    <Card bg={'gray.800'} color={'white'}>
      <CardHeader>
        <Heading size="md">{name}</Heading>
      </CardHeader>
      <CardBody>
        <Text>€{price}</Text>
        <Text>{description.name}</Text>
      </CardBody>
      <CardFooter>
        <Text>{seller.name}</Text>
      </CardFooter>
    </Card>
  )
}

export default Product;
