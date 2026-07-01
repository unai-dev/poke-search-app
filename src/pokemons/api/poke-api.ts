import axios from "axios";

export const pokeAPI = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});
