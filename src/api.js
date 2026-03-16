import axios from 'axios';

const API = axios.create({
  baseURL: 'https://mobilehub-backend.onrender.com' // Aapka Render wala link
});

export default API;