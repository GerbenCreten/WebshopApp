import { PRODUCT_DATA } from '../data/mock_data';

export const getAll = () => {
  return PRODUCT_DATA;
};
// export const create = ({name, price, imgUrl, category_id, seller_id}: any) => {
//   const maxId = Math.max(...PRODUCT_DATA.map((product) => product.id));
  
//   const newProduct = {
//     id: maxId + 1,
//     name,
//     price,
//     description,
//     imgUrl,
//   };
//   PRODUCT_DATA.push(newProduct);
//   return newProduct;
// };
export const getById = (id: number) => {
  return PRODUCT_DATA.find((product) => product.id === id);
};
export const getByCategory = (categoryId: number) => {
  return PRODUCT_DATA.filter((product) => product.category.id === categoryId);
};
