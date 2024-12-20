import { useState, useContext, useEffect } from "react";
import useSWR from "swr";
import { getAll } from "../../api";
import { SimpleGrid } from "@chakra-ui/react";
import Order from "../../Components/Orders/Order";
import AsyncData from "../../Components/AsyncData";
import { ThemeContext } from '../../contexts/Theme.context';
import { useLocation } from 'react-router-dom';

const OrderList = () => {
    const { theme } = useContext(ThemeContext);
    const location = useLocation();
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(true); 
    const [endpoint, setEndpoint] = useState('orders/me');
    const [isAdmin, setIsAdmin] = useState(false); // Added state for isAdmin

    useEffect(() => {
        if (location.pathname === '/orders/all') {
            setIsAdmin(true); // Set isAdmin to true
            setEndpoint('orders');
        } else {
            setIsAdmin(false); // Set isAdmin to false
            setEndpoint('orders/me');
        }
    }, [location.pathname]);

    const {
        data: ordersData = [],
        isLoading,
        error,
    } = useSWR(endpoint, getAll); // Updated to use dynamic endpoint

    const orders = ordersData || []; // Removed .items

    return (
        <AsyncData loading={isLoading} error={error}>
        <SimpleGrid spacing={4} templateColumns='repeat(auto-fill, minmax(400px, 1fr))'  textColor={theme === 'dark' ? 'white' : 'black'}>
            {orders
                .sort((a, b) =>
                    a.user.name.toUpperCase().localeCompare(b.user.name.toUpperCase()), // Updated sorting
                )
                .map((o) => (
                    <div className='col' key={o.id}>
                        <Order {...o} isAdmin={isAdmin} /> {/* Pass isAdmin prop */}
                    </div>
                ))}
        </SimpleGrid>
        </AsyncData>
    );
}
export default OrderList;
