import axios from "axios";
import keycloak from "../auth/keycloak"; // Vérifie que le chemin est correct

const http = axios.create({
  baseURL: "http://localhost:5000",
});

// Cet intercepteur est la "clé" : il ajoute le Token automatiquement
http.interceptors.request.use(
  (config) => {
    if (keycloak && keycloak.token) {
      // On ajoute l'autorisation dans les headers de la requête
      config.headers.Authorization = `Bearer ${keycloak.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default http;