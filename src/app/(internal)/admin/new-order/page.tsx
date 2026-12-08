import NewOrderForm from './NewOrderForm';
import { Center, Container, Heading } from '@chakra-ui/react';

export const metadata = {
  title: 'New Order - Spero',
};

export default function Page() {
  return (
    <Container maxWidth={600}>
      <Center p={10}>
        <Heading as="h1" size="2xl">
          New Order
        </Heading>
      </Center>
      <NewOrderForm />
    </Container>
  );
}
