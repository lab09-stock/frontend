import axios from "axios";

const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ||
    "https://lab09-stock-springboot.onrender.com",
  // Valor alto porque o Render pode demorar para "acordar" o servidor
  timeout: 60000,
});

export default api;
