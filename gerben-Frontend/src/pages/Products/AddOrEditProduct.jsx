import useSWR from "swr";
import { getAll } from "../../api";
import AsyncData from "../../components/AsyncData";
import ProductForm from "../../Components/Products/ProductForm";
import { useEffect } from "react";

export default function AddOrEditProduct() {
  const {
    data: categoriesData = {},
    error: categoriesError,
    isLoading: categoriesLoading,
  } = useSWR('categories', getAll);

  const {
    data: usersData = {},
    error: usersError,
    isLoading: usersLoading,
  } = useSWR('users', getAll);

  const categories = Array.isArray(categoriesData.items) ? categoriesData.items : [];
  const users = Array.isArray(usersData.items) ? usersData.items : [];

  useEffect(() => {
    console.log('Categories:', categories);
    console.log('Users:', users);
  }, [categories, users]);

  return (
    <>
      <h1>Add transaction</h1>
      <AsyncData error={categoriesError || usersError} loading={categoriesLoading || usersLoading}>
        <ProductForm categories={categories} users={users} />
      </AsyncData>
    </>
  );
}
