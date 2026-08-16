# AgriConnect – Smart Agriculture Platform

AgriConnect is a microservices-based agriculture management system that helps farmers manage profiles, crops, disease information, market prices, and notifications through a single React web application.

## Architecture

```text
React Client (3000)
        │
        ▼
OAuth 2.0 Authorization Server (9000)
        │
        ▼
API Gateway (8080)
        │
 ┌──────┼──────┬──────┬──────┬──────┐
 ▼      ▼      ▼      ▼      ▼
Farmer Crop Disease Market Notification
8081   8082   8083   8084     8085
```

## Features

- Farmer profile management
- Crop record management
- Disease lookup
- Market price tracking
- Notifications management
- OAuth 2.0 authentication with PKCE
- JWT access tokens
- API Gateway security
- API key protection for microservices
- CORS support
- Rate limiting
- Swagger API documentation
- Docker Compose deployment

## Technology Stack

- Java 17
- Spring Boot 3
- Spring Authorization Server
- Spring Cloud Gateway
- React 18
- MySQL 8
- Swagger/OpenAPI
- Docker & Docker Compose

## Services

| Service | Port | Description |
|----------|------|-------------|
| Authorization Server | 9000 | OAuth 2.0 authentication |
| API Gateway | 8080 | Request routing and security |
| Farmer Service | 8081 | Farmer management |
| Crop Service | 8082 | Crop management |
| Disease Service | 8083 | Disease information |
| Market Service | 8084 | Market price management |
| Notification Service | 8085 | Notification management |
| React Frontend | 3000 | User interface |

## Authentication Flow

1. User logs in from the React application.
2. Authorization Server authenticates the user.
3. JWT access token is generated.
4. React sends the token to the API Gateway.
5. Gateway validates the token.
6. Gateway forwards requests to the appropriate microservice.
7. Microservices validate API keys and process requests.

## Demo Accounts

### Farmer User

```text
Username: farmer1
Password: password123
```

### Admin User

```text
Username: admin
Password: admin123
```

## Security

### OAuth 2.0

- Authorization Code Flow + PKCE
- JWT access tokens
- RSA token signing
- Gateway token validation


### API Keys

Each microservice requires an API key for service-to-service communication.

| Service | Environment Variable |
|---|---|
| Farmer | `FARMER_API_KEY` |
| Crop | `CROP_API_KEY` |
| Disease | `DISEASE_API_KEY` |
| Market | `MARKET_API_KEY` |
| Notification | `NOTIFICATION_API_KEY` |

> **Note:** Actual API keys are not included in this repository. Configure them using environment variables or a `.env` file.

## Database Architecture

Each microservice has its own database:

- agri_farmer_db
- agri_crop_db
- agri_disease_db
- agri_market_db
- agri_notification_db

## Run the Application

```bash
cp .env.example .env
docker compose up --build
```

## Application URLs

| Component | URL |
|-----------|-----|
| Frontend | http://localhost:3000 |
| API Gateway | http://localhost:8080 |
| Authorization Server | http://localhost:9000 |

## Swagger URLs

| Service | Swagger UI |
|----------|------------|
| Farmer | http://localhost:8081/swagger-ui/index.html |
| Crop | http://localhost:8082/swagger-ui/index.html |
| Disease | http://localhost:8083/swagger-ui/index.html |
| Market | http://localhost:8084/swagger-ui/index.html |
| Notification | http://localhost:8085/swagger-ui/index.html |

## Project Structure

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
└── README.md
```

## Environment Variables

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

## Summary

AgriConnect demonstrates a secure microservices architecture using Spring Boot, React, OAuth 2.0, JWT, API Gateway, MySQL, and Docker. The system provides a single platform for managing agricultural data while ensuring security, scalability, and service independence.