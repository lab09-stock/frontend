import axios from "axios";

const api = axios.create({
  // Mesma origem: o Next repassa /auth/* e /users/* para a API de autenticação (next.config.ts).
  // Assim o cookie HttpOnly do refresh token funciona no navegador.
  baseURL: "",
  // Valor alto porque o Render pode demorar para "acordar" o servidor
  timeout: 60000,
});

export default api;
