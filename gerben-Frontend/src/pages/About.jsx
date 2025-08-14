import React, { useContext } from 'react';
import { Box, Heading, Text, Container } from '@chakra-ui/react';
import { ThemeContext } from '../contexts/Theme.context';

const About = () => {
  const { theme } = useContext(ThemeContext);
  const headingColor = theme === 'dark' ? 'gray.100' : 'gray.900';
  const textColor = theme === 'dark' ? 'gray.300' : 'gray.600';

  return (
    <Box as="section" py={{ base: 10, md: 16 }}>
      <Container maxW="6xl">
        <Heading as="h1" size="xl" mb={4} color={headingColor}>
          About Us
        </Heading>
        <Text fontSize="lg" color={textColor}>
          Buy and sell products on the website
        </Text>
      </Container>
    </Box>
  );
};

export default About;
