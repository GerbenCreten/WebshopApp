import { CATEGORY_DATA } from '../data/mock_data';

export const getAll = () => {
  return CATEGORY_DATA;
};
export const create = ({name, description, imgUrl }: any) => {
  const maxId = Math.max(...CATEGORY_DATA.map((category) => category.id));
  const newCategory = {
    id: maxId + 1,
    name,
    description,
    imgUrl,
  };
  CATEGORY_DATA.push(newCategory);
  return newCategory;
};
export const getById = (id: number) => {
  return CATEGORY_DATA.find((category) => category.id === id);
};
