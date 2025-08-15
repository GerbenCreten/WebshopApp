import useSWR from 'swr';
import { getAll, updateById } from '../../api';
import AsyncData from '../../Components/AsyncData';
import { useEffect } from 'react';
import useSWRMutation from 'swr/mutation';
import { useLocation, useParams } from 'react-router-dom';
import OrderForm from '../../Components/Orders/OrderForm';
import { useAuth } from '../../contexts/auth';

export default function EditOrderStatus() {
  const { id } = useParams();
  const location = useLocation();
  const stateOrder = location.state?.order;
  const { isAdmin, isSeller, user: me } = useAuth();

  // Fallback fetch: as admin we can fetch all orders and find the one by id
  const {
    data: orders = [],
    error: orderError,
    isLoading: orderLoading,
  } = useSWR(stateOrder ? null : 'orders', getAll);

  const { trigger: updateOrder, error: saveError } = useSWRMutation(
    `orders/${id}`,
    updateById,
  );

  useEffect(() => {
    if (stateOrder) {
      // quick log when coming from state
      console.log('Order (state):', stateOrder);
    } else if (orders?.length) {
      const found = orders.find((o) => String(o.id) === String(id));
      console.log('Order (fetched):', found);
    }
  }, [stateOrder, orders, id]);

  const orderData = stateOrder || orders.find((o) => String(o.id) === String(id)) || {};
  const isSellerOfOrder = isSeller && orderData?.orderProducts?.some((op) => op?.product?.user?.id === me?.id);
  const canEdit = isAdmin || isSellerOfOrder;

  return (
    <>
      <AsyncData 
        error={orderError || saveError} 
        loading={orderLoading}
      >
        {canEdit ? (
          <OrderForm 
            updateOrder={updateOrder}
            order={orderData}
          />
        ) : (
          <div style={{ padding: 16 }}>You are not allowed to edit this order.</div>
        )}
      </AsyncData>
    </>
  );
}
