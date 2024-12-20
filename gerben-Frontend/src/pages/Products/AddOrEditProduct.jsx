import useSWR from "swr";
import { getAll, getById, save } from "../../api";
import AsyncData from "../../Components/AsyncData";
import ProductForm from "../../Components/Products/ProductForm";
import { useEffect, useContext } from "react";
import useSWRMutation from "swr/mutation";
import { useParams } from "react-router";
import { AuthContext } from "../../contexts/Auth.context";

export default function AddOrEditProduct() {
  const { id } = useParams();
  const { isAdmin } = useContext(AuthContext);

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
  } = useSWR(isAdmin ? 'users' : null, getAll); // Only fetch users if admin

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
