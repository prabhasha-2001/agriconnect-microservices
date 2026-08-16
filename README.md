# AgriConnect – Smart Agriculture Service Platform

AgriConnect is a microservices-based agriculture platform for farmer profiles, crop records,
disease information, market prices, and notifications. A single React client communicates with
five independent Spring Boot microservices through one API Gateway.

The project is designed for the **Service-Oriented Computing – Microservices-Based System
Architecture** coursework and demonstrates OAuth 2.0, API-key security, CORS, rate limiting,
Docker Compose, REST APIs, and OpenAPI/Swagger.

---

## 1. Architecture

```text
                         ┌──────────────────────────┐
                         │     React Client :3000   │
                         └────────────┬─────────────┘
                                      │
                         OAuth 2.0 Authorization Code
                              + PKCE / Access Token
                                      │
                 ┌────────────────────▼────────────────────┐
                 │        OAuth 2.0 Authorization Server   │
                 │              Spring Authorization      │
                 │                 Server :9000            │
                 └────────────────────┬────────────────────┘
                                      │ JWT access token
                                      ▼
                 ┌────────────────────────────────────────┐
                 │          API Gateway :8080              │
                 │ OAuth2 Resource Server / CORS /         │
                 │ Rate Limiting / Routing / API-Key       │
                 │ Injection                               │
                 └──────┬────────┬────────┬────────┬──────┘
                        │        │        │        │
                 X-API-KEY  X-API-KEY X-API-KEY X-API-KEY ...
                        │        │        │        │
             ┌──────────▼─┐ ┌────▼─────┐ ┌──▼───────┐
             │ Farmer     │ │ Crop     │ │ Disease   │
             │ Service    │ │ Service  │ │ Service   │
             │ :8081      │ │ :8082    │ │ :8083     │
             └──────┬─────┘ └────┬─────┘ └────┬──────┘
                    │            │             │
                 MySQL        MySQL          MySQL

             ┌──────────────┐       ┌──────────────────┐
             │ Market       │       │ Notification     │
             │ Service      │       │ Service          │
             │ :8084        │       │ :8085            │
             └──────┬───────┘       └────────┬─────────┘
                    │                         │
                  MySQL                     MySQL
```

### Authentication flow

```text
1. User opens React login page.
2. React generates state + PKCE code_verifier/code_challenge.
3. Browser redirects to Spring Authorization Server /oauth2/authorize.
4. User authenticates with farmer1 / password123.
5. Authorization Server returns an authorization code to React.
6. React exchanges the code + PKCE verifier at /oauth2/token.
7. Authorization Server returns an OAuth 2.0 Bearer access token (JWT format).
8. React sends Authorization: Bearer <access_token> to the Gateway.
9. Gateway validates the access token using the Authorization Server JWK endpoint.
10. Gateway injects the appropriate X-API-KEY before forwarding to a microservice.
11. The microservice independently verifies its API key and processes the request.
```

**Important:** JWT is only the **format of the OAuth 2.0 access token**. Token issuance is now
performed by a dedicated **Spring Authorization Server**, not by the API Gateway.

---

## 2. Objectives

- Apply microservices architecture principles to an agriculture domain.
- Provide five independently deployable Spring Boot microservices.
- Secure user access using OAuth 2.0 Authorization Code + PKCE.
- Validate OAuth 2.0 access tokens at the API Gateway.
- Protect every microservice with an independent API key.
- Demonstrate CORS and rate limiting at the Gateway.
- Containerize the complete ecosystem with Docker Compose.
- Document APIs using OpenAPI 3.0 / Swagger UI.

---

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Backend | Java 17, Spring Boot 3.3, Spring Web, Spring Data JPA |
| OAuth 2.0 | Spring Authorization Server 1.3.3 |
| Gateway | Spring Cloud Gateway, Spring Security OAuth2 Resource Server |
| Access Token | OAuth 2.0 Bearer token, JWT format, RSA signing |
| Database | MySQL 8, database-per-service |
| Service security | Custom `X-API-KEY` header |
| Frontend | React 18, Axios, React Router |
| API docs | springdoc-openapi / Swagger UI |
| Infrastructure | Docker, Docker Compose |

---

## 4. Services

| Component | Port | Responsibility |
|---|---:|---|
| OAuth 2.0 Authorization Server | 9000 | User login, authorization codes, access tokens, JWKs |
| API Gateway | 8080 | OAuth2 resource protection, routing, CORS, rate limiting, API-key injection |
| Farmer Service | 8081 | Farmer registration and profile management |
| Crop Service | 8082 | Crop record management |
| Disease Service | 8083 | Disease catalogue and lookup |
| Market Service | 8084 | Agricultural market price management |
| Notification Service | 8085 | Farmer notifications |
| React Frontend | 3000 | Unified client application |

---

## 5. API Endpoints

All application requests are sent through the Gateway using `/api/...`.

**Farmer** — `POST /farmers`, `GET /farmers`, `GET /farmers/{id}`, `PUT /farmers/{id}`, `DELETE /farmers/{id}`

**Crop** — `POST /crops`, `GET /crops`, `GET /crops/{id}`, `PUT /crops/{id}`, `DELETE /crops/{id}`, `GET /crops/farmer/{farmerId}`

**Disease** — `POST /diseases`, `GET /diseases`, `GET /diseases/{id}`, `PUT /diseases/{id}`, `DELETE /diseases/{id}`, `GET /diseases/crop/{cropName}`

**Market** — `POST /market-prices`, `GET /market-prices`, `GET /market-prices/{id}`, `PUT /market-prices/{id}`, `DELETE /market-prices/{id}`, `GET /market-prices/crop/{cropName}`, `GET /market-prices/location/{location}`

**Notification** — `POST /notifications`, `GET /notifications`, `GET /notifications/{id}`, `PUT /notifications/{id}`, `DELETE /notifications/{id}`, `GET /notifications/farmer/{farmerId}`, `PUT /notifications/{id}/read`

---

## 6. OAuth 2.0 Security

### Authorization Server

The dedicated `auth-server` is a Spring Authorization Server running on port `9000`.
It exposes standard OAuth 2.0 endpoints including:

- `GET /oauth2/authorize`
- `POST /oauth2/token`
- `GET /oauth2/jwks`
- OIDC metadata/endpoints enabled by the authorization-server configuration

The React client is registered as the public OAuth client:

- Client ID: `agriconnect-web`
- Grant: Authorization Code
- PKCE: Required
- Redirect URI: `http://localhost:3000/oauth/callback`
- Scopes: `openid profile`

The Authorization Server uses RSA keys to sign access tokens. The Gateway obtains the public
key from `/oauth2/jwks` and validates the bearer token before forwarding the request.

### Demo user credentials

- Username: `farmer1`
- Password: `password123`

- Username: `admin`
- Password: `admin123`

These are in-memory coursework accounts and should not be used in production.

### Why JWT still appears

The coursework asks for OAuth 2.0 authentication/authorization. OAuth 2.0 defines the
authorization protocol; it does not require JWT as the only token format. This implementation
uses a **JWT-formatted OAuth 2.0 access token**, signed by the Authorization Server. Therefore:

```text
OAuth 2.0 = authorization protocol / token flow
JWT       = access-token representation
```

The Gateway is an OAuth 2.0 **Resource Server**, while the dedicated `auth-server` is the
OAuth 2.0 **Authorization Server**.

---

## 7. Microservice API-Key Security

Every microservice independently validates an `X-API-KEY` header. The Gateway adds the correct
key when forwarding a request.

| Service | Default API Key |
|---|---|
| Farmer | `AGRI-FARMER-KEY` |
| Crop | `AGRI-CROP-KEY` |
| Disease | `AGRI-DISEASE-KEY` |
| Market | `AGRI-MARKET-KEY` |
| Notification | `AGRI-NOTIFICATION-KEY` |

A direct request to a microservice without the correct API key is rejected.

---

## 8. CORS

CORS is configured at both the React-facing Gateway and OAuth 2.0 token endpoint.
Development origin:

`http://localhost:3000`

Gateway methods: `GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`.

Allowed headers include `Authorization`, `Content-Type`, and `X-API-KEY`.

No wildcard origin is used.

---

## 9. Rate Limiting

The Gateway implements an in-memory fixed-window limiter:

**100 requests per minute per client IP**

Requests above the limit receive `429 Too Many Requests`.

This is intentionally simple for a single-instance coursework deployment. Redis would be a
better choice for a multi-instance production Gateway.

---

## 10. Database Architecture

The system uses database-per-service isolation:

- `agri_farmer_db`
- `agri_crop_db`
- `agri_disease_db`
- `agri_market_db`
- `agri_notification_db`

There are no cross-database foreign keys. Cross-service identifiers such as `farmer_id` are
handled at the application level.

---

## 11. Docker Compose

The root `docker-compose.yml` starts:

- OAuth 2.0 Authorization Server
- API Gateway
- 5 Spring Boot microservices
- 5 MySQL databases
- React frontend

Run the complete system with:

```bash
cp .env.example .env
docker compose up --build
```

Frontend: `http://localhost:3000`

Gateway: `http://localhost:8080`

OAuth 2.0 Authorization Server: `http://localhost:9000`

---

## 12. Swagger UI

| Service | Swagger UI |
|---|---|
| Farmer | `http://localhost:8081/swagger-ui/index.html` |
| Crop | `http://localhost:8082/swagger-ui/index.html` |
| Disease | `http://localhost:8083/swagger-ui/index.html` |
| Market | `http://localhost:8084/swagger-ui/index.html` |
| Notification | `http://localhost:8085/swagger-ui/index.html` |

For direct microservice Swagger testing, provide the service-specific `X-API-KEY` header.

---

## 13. Postman Testing

A Postman collection is included in `docs/postman/AgriConnect.postman_collection.json`.
For non-browser API testing, the collection uses the OAuth 2.0 **Client Credentials** grant with
the dedicated coursework client:

- Client ID: `agriconnect-postman`
- Client Secret: `agriconnect-postman-secret`
- Token endpoint: `http://localhost:9000/oauth2/token`
- Scope: `api`

The collection automatically stores the returned access token and sends it as a Bearer token
to the Gateway.

For the actual React user flow, use Authorization Code + PKCE as described above.

---

## 14. Example OAuth 2.0 Token Request for Postman

```bash
curl -X POST http://localhost:9000/oauth2/token \
  -u "agriconnect-postman:agriconnect-postman-secret" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=client_credentials&scope=api"
```

The response contains an OAuth 2.0 `access_token`. Use it at the Gateway:

```bash
curl http://localhost:8080/api/farmers \
  -H "Authorization: Bearer <ACCESS_TOKEN>"
```

The Gateway validates the access token and injects the Farmer service API key before forwarding
the request.

---

## 15. Folder Structure

```text
agriconnect/
├── auth-server/
├── api-gateway/
├── farmer-service/
├── crop-service/
├── disease-service/
├── market-service/
├── notification-service/
├── frontend/
├── docs/
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## 16. Environment Variables

Root `.env.example` contains:

```text
DB_PASSWORD
FARMER_API_KEY
CROP_API_KEY
DISEASE_API_KEY
MARKET_API_KEY
NOTIFICATION_API_KEY
AUTH_SERVER_ISSUER
REACT_APP_GATEWAY_URL
```

The React application defaults to:

- Gateway: `http://localhost:8080`
- OAuth 2.0 Authorization Server: `http://localhost:9000`

---

## 17. Testing Checklist

Before submission, verify:

1. `docker compose up --build` starts all containers.
2. React redirects to the OAuth 2.0 Authorization Server.
3. `farmer1 / password123` successfully authenticates.
4. Authorization Code + PKCE returns an access token.
5. Gateway rejects requests with no bearer token (`401`).
6. Gateway rejects invalid/expired bearer tokens (`401`).
7. Gateway validates tokens using the Authorization Server JWK endpoint.
8. Gateway injects the correct `X-API-KEY` for each downstream service.
9. Direct microservice requests without API keys are rejected.
10. CORS permits the React origin and rejects unintended origins.
11. More than 100 requests/minute from one IP produces `429`.
12. Every Swagger UI opens successfully.
13. The unified React client demonstrates all five services.

---

## 18. Screenshots for the Report

Add screenshots of:

- OAuth 2.0 login page
- React dashboard after successful OAuth login
- Farmer CRUD
- Crop management
- Disease lookup
- Market prices
- Notifications
- Swagger UI for each microservice
- Docker Compose running containers
- API-key rejection test
- Gateway `401` test for missing/invalid access token
- Rate-limit `429` test

---

## 19. Individual Contribution Matrix

Complete this section with the actual group members before submission.

| Student | Role | Microservice / Component | Responsibilities |
|---|---|---|---|
| Student 1 | Gateway/Auth Lead | API Gateway + OAuth 2.0 | Gateway, resource-server security, CORS, rate limiting |
| Student 2 | Member | Farmer Service | Farmer REST API, database, API key |
| Student 3 | Member | Crop Service | Crop REST API, database, API key |
| Student 4 | Member | Disease/Market Service | Domain API, database, API key |
| Student 5 | Member | Notification/Frontend | Notification API, React integration |

Update the matrix to match the **real individual ownership and Git commit history**.

---

## 20. Academic Note

The OAuth 2.0 implementation has been upgraded from the previous custom Gateway-issued JWT
approach to a dedicated **Spring Authorization Server**. The Gateway no longer creates access
tokens. It acts as an OAuth 2.0 Resource Server and validates access tokens issued by the
Authorization Server.

This makes the security architecture align directly with the coursework requirement:

```text
React Client
    ↓
OAuth 2.0 Authorization Server
    ↓ access token
API Gateway / Resource Server
    ↓ API key
Individual Microservice
```

## 21. License

Coursework project — for academic submission only.
