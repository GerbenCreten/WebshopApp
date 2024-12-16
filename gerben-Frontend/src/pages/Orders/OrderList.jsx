import { useState, useContext } from "react";
import useSWR from "swr";
import { getAll } from "../../api";
import { SimpleGrid } from "@chakra-ui/react";
import Order from "../../Components/Orders/Order";
import AsyncData from "../../components/AsyncData";
import { ThemeContext } from '../../contexts/Theme.context';

const OrderList = () => {
    const { theme } = useContext(ThemeContext);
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
        <AsyncData loading={isLoading} error={error}>
        <SimpleGrid spacing={4} templateColumns='repeat(auto-fill, minmax(400px, 1fr))' bg={theme === 'dark' ? 'gray.700' : 'gray.100'} textColor={theme === 'dark' ? 'white' : 'black'}>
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
        </AsyncData>
    );
}
export default OrderList;
