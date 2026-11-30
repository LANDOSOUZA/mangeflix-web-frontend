import axios from "axios";

// IMPORTANTE: endereço do backend Django. Em desenvolvimento local, o
// backend roda em 127.0.0.1:8000 (python manage.py runserver). Ao publicar
// (ex.: AWS), troque pela URL/IP real do backend em produção.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api",
});

// Anexa o token JWT salvo no login em toda requisição autenticada.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Se o token expirar (401), limpa a sessão e manda o usuário de volta
// pro login.
api.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    if (erro.response && erro.response.status === 401) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(erro);
  }
);

export default api;

/**
 * Extrai a primeira mensagem de erro de uma resposta de erro do DRF,
 * que normalmente vem no formato {"campo": ["mensagem"]}.
 */
export function extrairMensagemDeErro(erro) {
  const dados = erro?.response?.data;
  if (!dados) return "Não foi possível conectar ao servidor.";
  if (typeof dados.detail === "string") return dados.detail;
  const primeiraChave = Object.keys(dados)[0];
  const valor = dados[primeiraChave];
  if (Array.isArray(valor)) return String(valor[0]);
  return String(valor ?? "Ocorreu um erro inesperado.");
}
