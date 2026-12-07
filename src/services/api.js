import axios from 'axios';

// Usa a variável de ambiente da Vercel, ou localhost se estiver rodando local
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL,
});

export default api;