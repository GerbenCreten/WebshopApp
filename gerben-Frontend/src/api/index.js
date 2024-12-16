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
export const save = async (url, { arg: body }) => {
  await axios.post(`${baseUrl}/${url}`, body);
};
