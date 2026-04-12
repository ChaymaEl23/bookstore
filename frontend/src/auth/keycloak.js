import Keycloak from "keycloak-js";

// On crée l'instance une seule fois à l'extérieur
const keycloakConfig = {
  url: "http://localhost:8080",
  realm: "bookstore-realm",
  clientId: "bookstore-frontend",
};

const keycloak = new Keycloak(keycloakConfig);

export default keycloak;