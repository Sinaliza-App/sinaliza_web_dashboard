import axios from 'axios';
import { supabase } from './supabase';

// Usamos import.meta.env para Vite. Se não houver, usa localhost.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(
  async (config) => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session?.access_token) {
        config.headers.Authorization = `Bearer ${session.access_token}`;
      }
    } catch (error) {
      console.warn('Não foi possível obter a sessão ativa do Supabase:', error);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
