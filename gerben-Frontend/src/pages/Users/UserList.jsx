import { ThemeContext } from "@emotion/react"
import { useContext } from "react"
import { AuthContext } from "../../contexts/Auth.context"
import useSWR from "swr"
import { getAll } from "../../api"
import { Card, CardHeader, CardBody, Heading, Text, SimpleGrid } from '@chakra-ui/react';
import User from '../../Components/Users/User';

const UserList = () => {
    const { theme } = useContext(ThemeContext)
    const { isAdmin } = useContext(AuthContext)

    const apiUrl = 'users';

    const {
        data: response = {},
        isLoading,
        error,
        mutate: reloadUsers, // Add mutate function to reload users
    } = useSWR(apiUrl, getAll);

    const userData = response.items || [];

    return (
        <div>
            <h1>Users</h1>
            <SimpleGrid spacing={4} templateColumns='repeat(auto-fill, minmax(400px, 1fr))' textColor={theme === 'dark' ? 'white' : 'black'}>
                {Array.isArray(userData) ? (
                    userData.map((user) => (
                        <User key={user.id} {...user} reloadUsers={reloadUsers} />
                    ))
                ) : (
                    <p>No users found.</p>
                )}
            </SimpleGrid>
        </div>
    )
}
export default UserList;
