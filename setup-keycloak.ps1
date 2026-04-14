# Configuration Keycloak pour BookStore
$KEYCLOAK_URL = "http://localhost:8083"
$ADMIN_USER = "admin"
$ADMIN_PASS = "admin"

Write-Host "Configuration de Keycloak pour BookStore..." -ForegroundColor Green

# Obtenir le token d'admin
$tokenResponse = Invoke-WebRequest -Uri "$KEYCLOAK_URL/realms/master/protocol/openid-connect/token" `
  -Method POST `
  -ContentType "application/x-www-form-urlencoded" `
  -Body "username=$ADMIN_USER&password=$ADMIN_PASS&grant_type=password&client_id=admin-cli" `
  -UseBasicParsing

$tokenData = $tokenResponse.Content | ConvertFrom-Json
$TOKEN = $tokenData.access_token

if (-not $TOKEN) {
  Write-Host "Erreur: Impossible d'obtenir le token d'admin" -ForegroundColor Red
  exit 1
}

Write-Host "Token obtenu, création du realm..." -ForegroundColor Yellow

# Créer le realm bookstore-realm
$realmData = @{
  realm = "bookstore-realm"
  enabled = $true
  displayName = "BookStore Realm"
} | ConvertTo-Json

Invoke-WebRequest -Uri "$KEYCLOAK_URL/admin/realms" `
  -Method POST `
  -Headers @{ "Authorization" = "Bearer $TOKEN"; "Content-Type" = "application/json" } `
  -Body $realmData `
  -UseBasicParsing | Out-Null

Write-Host "Realm créé, création du client..." -ForegroundColor Yellow

# Créer le client bookstore-frontend
$clientData = @{
  clientId = "bookstore-frontend"
  enabled = $true
  protocol = "openid-connect"
  publicClient = $true
  redirectUris = @(
    "http://localhost:5173/*",
    "http://localhost:5174/*",
    "http://localhost:5175/*"
  )
  webOrigins = @(
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175"
  )
} | ConvertTo-Json

Invoke-WebRequest -Uri "$KEYCLOAK_URL/admin/realms/bookstore-realm/clients" `
  -Method POST `
  -Headers @{ "Authorization" = "Bearer $TOKEN"; "Content-Type" = "application/json" } `
  -Body $clientData `
  -UseBasicParsing | Out-Null

Write-Host "Client créé avec succès!" -ForegroundColor Green
Write-Host "Configuration terminée. Vous pouvez maintenant utiliser l'application." -ForegroundColor Green