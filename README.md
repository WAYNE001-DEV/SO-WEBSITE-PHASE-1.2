# SO. Stay Original: platform starter

React (Vite) frontend + Spring Boot backend, built from the *SO Master Website Blueprint* (V1.1, including SO FARMING).
Black-and-white design system, modular monolith, `/api/v1` REST API, Flyway migrations.

```
so-platform/
  frontend/   React + React Router + CSS3        (http://localhost:5173)
  backend/    Java 21 + Spring Boot 3.3          (http://localhost:8080)
  database/  infra/  docs/  tests/  .vscode/
```

## Prerequisites
- VS Code with the recommended extensions (it will offer to install them)
- Node.js 20+ (`node -v`)
- JDK 21 (`java -version`) and Maven 3.9+ (`mvn -v`)

## Run it (development, no database install needed)
Dev uses an in-memory H2 database, so data resets on every backend restart.

1. Unzip, then in VS Code: **File > Open Folder > so-platform**.
2. Open two terminals (**Terminal > New Terminal**).
3. Terminal 1, backend:
   ```
   cd backend
   mvn spring-boot:run
   ```
   Wait for "Started SoApplication". Check http://localhost:8080/api/v1/ventures and API docs at http://localhost:8080/swagger-ui.html
4. Terminal 2, frontend:
   ```
   cd frontend
   npm install
   npm run dev
   ```
5. Open http://localhost:5173

Shortcut: **Terminal > Run Task > Run everything**.

The frontend works without the backend for browsing; enquiries, accounts and SO Easy need the backend running.

## Run tests
```
cd backend && mvn test
```

## Run with PostgreSQL via Docker
```
docker compose -f infra/docker/docker-compose.yml up --build
```
Open http://localhost:8081. Change the passwords and `SO_JWT_SECRET` in any real environment.

## Configuration
Copy `.env.example`; never commit real secrets. In production set `SO_JWT_SECRET` (32+ chars), DB variables and `SO_CORS_ORIGINS`.

## Troubleshooting
- Port 8080 or 5173 busy: stop the other process, or change `server.port` / the Vite port.
- `mvn` not found: install Maven, or use the VS Code "Extension Pack for Java", which can run the app from `SoApplication.java` (Run button).
- Wrong Java: `mvn -v` must report Java 21.

## SO FARMING
Open http://localhost:5173/ventures/so-farming . Partner portal: /account/farming/partner (sign in first).

## What is and is not built
See `docs/ROADMAP.md`. Legal pages are templates and must be replaced before launch. SO Easy is budgeting only.
