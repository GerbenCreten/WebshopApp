//src/api/index.js
import axios from 'axios';

const baseUrl = import.meta.env.VITE_API_URL;

export async function getAll(url) {
  try{
  const { data } = await axios.get(`${baseUrl}/${url}`); // 👈 3
  return data;
} catch (error) {
  console.error('Error:', error);
  throw error;}
}
export const deletebyId = async (url, {arg: id}) => {
  await axios.delete(`${baseUrl}/${url}/${id}`);
}
export const getById = async (url) => {
  const { data } = await axios.get(`${baseUrl}/${url}`);
  return data;
};
export const updateById = async (url, { arg: body }) => {
  const { id, ...values } = body;
  await axios.put(`${baseUrl}/${url}/${id}`, values);
};
export async function save(url, { arg: { id, ...data } }) {
  await axios({
    method: id ? 'PUT' : 'POST',
    url: `${baseUrl}/${url}/${id ?? ''}`,
    data,
  })
};
