import { Card, CardHeader, CardBody, Heading, Text, Box } from '@chakra-ui/react'

function Order(props) {
  const { id, status, trackAndTraceCode, user, orderProducts } = props;
  return (
    <Card>
      <CardHeader>
        <Heading size="md">Order #{id}</Heading>
        <Text>Status: {status}</Text>
        <Text>Track & Trace Code: {trackAndTraceCode}</Text>
      </CardHeader>
      <CardBody>
        <Text>User: {user.name}</Text>
        <Text>Address: {`${user.straat} ${user.huisnummer}, ${user.postcode} ${user.stad}, ${user.land}`}</Text>
        <Box>
          {orderProducts.map((item, index) => (
            <Box key={index} border="1px solid gray" padding="10px" margin="5px 0">
              <Text>Product Name: {item.product.name}</Text>
              <Text>Price: €{item.product.price}</Text>
              <Text>Description: {item.product.description}</Text>
              <Text>Seller: {item.product.user.name}</Text>
            </Box>
          ))}
        </Box>
      </CardBody>
    </Card>
  )
}

export default Order;
