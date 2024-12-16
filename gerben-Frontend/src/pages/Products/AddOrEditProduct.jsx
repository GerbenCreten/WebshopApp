import useSWR from "swr";
import { getAll, getById, save } from "../../api";
import AsyncData from "../../components/AsyncData";
import ProductForm from "../../Components/Products/ProductForm";
import { useEffect } from "react";
import useSWRMutation from "swr/mutation";
import { useParams } from "react-router";

export default function AddOrEditProduct() {
  const { id } = useParams();
  const {
    data: categoriesData = {},
    error: categoriesError,
    isLoading: categoriesLoading,
  } = useSWR('categories', getAll);
  const {
    data: product = {},
    error: productError,
    isLoading: productLoading,
  } = useSWR(id ? `products/${id}` : null, getById);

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
      <AsyncData 
      error={categoriesError || usersError || saveError || productError} 
      loading={categoriesLoading || usersLoading || productLoading}>
        <ProductForm 
          categories={categories} 
          users={users} 
          saveProduct={saveProduct}
          product={product}/>
      </AsyncData>
    </>
  );
}
