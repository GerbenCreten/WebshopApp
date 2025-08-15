import { useState, useContext, useEffect } from 'react';
import useSWR from 'swr';
import { getAll } from '../../api';
import { SimpleGrid, HStack, Button } from '@chakra-ui/react';
import Order from '../../Components/Orders/Order';
import AsyncData from '../../Components/AsyncData';
import { ThemeContext } from '../../contexts/Theme.context';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/auth';

const OrderList = () => {
  const { theme } = useContext(ThemeContext);
  const location = useLocation();
  const { isSeller, isAdmin } = useAuth();
  const [endpoint, setEndpoint] = useState('orders/me');
  const [sellerView, setSellerView] = useState(false); // toggle between buyer vs seller orders
  const [adminView, setAdminView] = useState(false); // toggle for admins to view all orders

  useEffect(() => {
    if (location.pathname === '/orders/all' && isAdmin) {
      setAdminView(true);
      setEndpoint('orders');
      return;
    }

    if (isAdmin && adminView) {
      setEndpoint('orders');
    } else if (isSeller && sellerView) {
      setEndpoint('orders/seller/me');
    } else {
      setEndpoint('orders/me');
    }
  }, [location.pathname, isSeller, sellerView, isAdmin, adminView]);

  const {
    data: ordersData = [],
    isLoading,
    error,
  } = useSWR(endpoint, getAll); // Updated to use dynamic endpoint

  const orders = ordersData || []; // Removed .items

  return (
    <AsyncData loading={isLoading} error={error}>
      {isAdmin && (
        <HStack mb={4}>
          <Button
            size="sm"
            colorScheme={!adminView ? 'blue' : 'gray'}
            onClick={() => setAdminView(false)}
            data-cy="admin-my-orders"
          >
            My orders
          </Button>
          <Button
            size="sm"
            colorScheme={adminView ? 'blue' : 'gray'}
            onClick={() => setAdminView(true)}
            data-cy="admin-all-orders"
          >
            All orders (admin)
          </Button>
        </HStack>
      )}
      {isSeller && !adminView && (
        <HStack mb={4}>
          <Button
            size="sm"
            colorScheme={!sellerView ? 'blue' : 'gray'}
            onClick={() => setSellerView(false)}
            data-cy="buyer-orders"
          >
            My orders (buyer)
          </Button>
          <Button
            size="sm"
            colorScheme={sellerView ? 'blue' : 'gray'}
            onClick={() => setSellerView(true)}
            data-cy="seller-orders"
          >
            Orders to fulfill (seller)
          </Button>
        </HStack>
      )}
      <SimpleGrid
        spacing={4}
        templateColumns='repeat(auto-fill, minmax(400px, 1fr))'
        textColor={theme === 'dark' ? 'white' : 'black'}
      >
        {orders
          .sort((a, b) =>
            a.user.name.toUpperCase().localeCompare(b.user.name.toUpperCase()),
          )
          .map((o) => (
            <div className='col' key={o.id}>
              <Order {...o} isAdmin={isAdmin} />
            </div>
          ))}
      </SimpleGrid>
    </AsyncData>
  );
};
export default OrderList;
