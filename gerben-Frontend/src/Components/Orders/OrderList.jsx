import { useState } from "react";
import useSWR from "swr";
import { getAll } from "../../api";
import { SimpleGrid } from "@chakra-ui/react";
import Order from "./Order";

const OrderList = () => {
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(true); 

    const {
        data: ordersData = [],
        isLoading,
        error,
    } = useSWR('orders/3', getAll); // Updated endpoint

    const orders = ordersData || []; // Removed .items

    console.log('Orders data:', orders);
    return (
        <SimpleGrid spacing={4} templateColumns='repeat(auto-fill, minmax(400px, 1fr))'>
            {orders
                .sort((a, b) =>
                    a.user.name.toUpperCase().localeCompare(b.user.name.toUpperCase()), // Updated sorting
                )
                .map((o) => (
                    <div className='col' key={o.id}>
                        <Order {...o} />
                    </div>
                ))}
        </SimpleGrid>
    );
}
export default OrderList;
