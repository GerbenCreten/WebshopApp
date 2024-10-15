import { Card, CardHeader, CardBody, CardFooter, Heading, Text, Button } from '@chakra-ui/react'


function category(props) {
  const { name, description, imgUrl } = props;
  return (
    <Card >
      <CardHeader>
        <Heading size="md">{name}</Heading>
      </CardHeader>
      <CardBody>
        <Text>{category.name}</Text>
        <Text>{seller.description}</Text>
      </CardBody>
      <CardFooter>
      </CardFooter>
    </Card>
  )
}

export default Product;
