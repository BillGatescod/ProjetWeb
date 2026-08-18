import axios from "axios";

// Client HTTP central — toutes les requêtes vers l'API Python passent par ici.
// Le proxy /api est redirigé vers le back-end (voir vite.config.ts).
const apiClient = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Injecte automatiquement le token JWT (stocké après connexion) sur chaque requête.
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Si le token est expiré/invalide (401), on déconnecte automatiquement l'utilisateur.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("utilisateur");
      window.location.href = "/connexion";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
