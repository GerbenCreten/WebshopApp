//src/api/index.js
import axiosRoot from 'axios';
import { JWT_TOKEN_KEY } from '../contexts/Auth.context';

const baseUrl = import.meta.env.VITE_API_URL;

export const axios = axiosRoot.create({
  baseURL: baseUrl,
});

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem(JWT_TOKEN_KEY);

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

export async function getAll(url) {
  console.log('Fetching URL:', `${baseUrl}/${url}`);
  try {
    const { data } = await axios.get(`${baseUrl}/${url}`);
    console.log('API Response:', data); // 👈 Log the response
    return data;
  } catch (error) {
    console.error('Error fetching data from:', url, error);
    throw error;
  }
}


export const deletebyId = async (url, {arg: id}) => {
  await axios.delete(`${baseUrl}/${url}/${id}`);
}
export const getById = async (url) => {
  const { data } = await axios.get(`${baseUrl}/${url}`);
  return data;
};
export const getByIds = async (url, { arg: ids }) => {
  const { data } = await axios.post(`${baseUrl}/${url}`, ids);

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
export async function placeOrder(url, { arg }) {
  await axios.post(`${baseUrl}/${url}`, arg);
}
export const post = async (url, { arg } = {}) => {
  const { data } = await axios.post(`${baseUrl}/${url}`, arg);

  return data;
};
