import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import KeycloakProvider from "./auth/KeycloakProvider.jsx";

// On retire StrictMode pour éviter la double initialisation de Keycloak
ReactDOM.createRoot(document.getElementById("root")).render(
  <KeycloakProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </KeycloakProvider>
);