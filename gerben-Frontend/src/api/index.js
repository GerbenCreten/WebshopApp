import axios from 'axios';

const baseUrl = import.meta.env.VITE_API_URL;

// 👇 2
export async function getAll(url) {
  const { data } = await axios.get(`${baseUrl}/${url}`); // 👈 3

  return data.items;
}
