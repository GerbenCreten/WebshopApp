import useSWR from "swr";
import { getById, updateById } from "../../api";
import AsyncData from "../../components/AsyncData";
import { useEffect } from "react";
import useSWRMutation from "swr/mutation";
import { useParams } from "react-router";
import OrderForm from "../../Components/Orders/OrderForm";

export default function EditOrderStatus() {
  const { id } = useParams();

  const {
    data: orderData = {},
    error: orderError,
    isLoading: orderLoading,
  } = useSWR(`orders/admin/${id}`, getById);

  const { trigger: updateOrder, error: saveError } = useSWRMutation(
    `orders/${id}`,
    updateById,
  );

  useEffect(() => {
    console.log('Order:', orderData);
  }, [orderData]);

  return (
    <>
      <AsyncData 
        error={orderError || saveError} 
        loading={orderLoading}
      >
        <OrderForm 
          updateOrder={updateOrder}
          order={orderData}
        />
      </AsyncData>
    </>
  );
}
