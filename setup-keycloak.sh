#!/bin/bash

# Configuration Keycloak pour BookStore
KEYCLOAK_URL="http://localhost:8083"
ADMIN_USER="admin"
ADMIN_PASS="admin"

echo "Configuration de Keycloak pour BookStore..."

# Obtenir le token d'admin
TOKEN=$(curl -s -X POST "${KEYCLOAK_URL}/realms/master/protocol/openid-connect/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=${ADMIN_USER}" \
  -d "password=${ADMIN_PASS}" \
  -d "grant_type=password" \
  -d "client_id=admin-cli" | jq -r '.access_token')

if [ "$TOKEN" = "null" ] || [ -z "$TOKEN" ]; then
  echo "Erreur: Impossible d'obtenir le token d'admin"
  exit 1
fi

echo "Token obtenu, création du realm..."

# Créer le realm bookstore-realm
curl -s -X POST "${KEYCLOAK_URL}/admin/realms" \
  -H "Authorization: Bearer ${TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "realm": "bookstore-realm",
    "enabled": true,
    "displayName": "BookStore Realm"
  }'

echo "Realm créé, création du client..."

# Créer le client bookstore-frontend
curl -s -X POST "${KEYCLOAK_URL}/admin/realms/bookstore-realm/clients" \
  -H "Authorization: Bearer ${TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "clientId": "bookstore-frontend",
    "enabled": true,
    "protocol": "openid-connect",
    "publicClient": true,
    "redirectUris": [
      "http://localhost:5173/*",
      "http://localhost:5174/*",
      "http://localhost:5175/*"
    ],
    "webOrigins": [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5175"
    ]
  }'

echo "Client créé avec succès!"
echo "Configuration terminée. Vous pouvez maintenant utiliser l'application."