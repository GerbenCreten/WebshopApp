import useSWR from "swr";
import { getAll, save } from "../../api";
import AsyncData from "../../components/AsyncData";
import ProductForm from "../../Components/Products/ProductForm";
import { useEffect } from "react";
import useSWRMutation from "swr/mutation";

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
  const { trigger: saveProduct, error: saveError } = useSWRMutation(
    'products',
    save,
  );
  const categories = Array.isArray(categoriesData.items) ? categoriesData.items : [];
  const users = Array.isArray(usersData.items) ? usersData.items : [];

  useEffect(() => {
    console.log('Categories:', categories);
    console.log('Users:', users);
  }, [categories, users]);

  return (
    <>
      <h1>Add product</h1>
      <AsyncData error={categoriesError || usersError || saveError} loading={categoriesLoading || usersLoading }>
        <ProductForm categories={categories} users={users} saveProduct={saveProduct}/>
      </AsyncData>
    </>
  );
}
