import useSWR from "swr";
import { getById } from "../../api";
import { useContext } from "react";
import { ThemeContext } from "@emotion/react";
import ComplexUserDisplay from "../../Components/Users/ComplexUserDisplay";


export default function UserComplex() {
    const { theme } = useContext(ThemeContext)

    const {
        data: user = {},
        isLoading,
        error,
    } = useSWR('users/me/complex', getById);
    return (
        <>
            <ComplexUserDisplay user={user} isLoading={isLoading} error={error} />
        </>
    )
}
