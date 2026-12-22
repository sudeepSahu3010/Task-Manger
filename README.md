# Simple Task Manager

Implementation of the Fullstack Software Engineer Test: Angular frontend + Java/Spring Boot backend + JPA/Hibernate + H2.

The assignment requires a form with required title and optional description, POST/GET `/api/tasks`, H2 persistence, validation/error handling, clean layered backend code, Angular API service, and run instructions. fileciteturn0file0L11-L23

## Project structure

```text
frontend/   Angular application
backend/    Spring Boot REST API
```

## Prerequisites

- Java 17+
- Maven 3.9+
- Node.js 20.19+ recommended
- npm

## Run backend

```bash
cd backend
mvn spring-boot:run
```

API: `http://localhost:8080/api/tasks`

H2 console: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:taskdb`
- User: `sa`
- Password: empty

## Run frontend

```bash
cd frontend
npm install
npm start
```

Open `http://localhost:4200`.

## API examples

Create:

```http
POST /api/tasks
Content-Type: application/json

{"title":"Prepare documentation","description":"Write the project README"}
```

List:

```http
GET /api/tasks
```

## Design notes

- Controller handles HTTP concerns.
- Service contains task business logic.
- Repository handles persistence.
- DTOs prevent exposing JPA entities directly through the API.
- Bean Validation rejects blank titles and oversized input.
- Global exception handling returns a simple JSON error message.
- Angular uses a dedicated `TaskService` for API communication and displays API errors gracefully.

## Scope

The supplied test explicitly prioritizes a small, functional implementation and says production-level polish is not expected within the time limit. fileciteturn0file0L45-L60

## Future improvements

- Add automated backend/controller/service tests and Angular unit tests.
- Add delete/edit functionality if the product scope expands.
- Move the API URL into Angular environment configuration.
- Add pagination when task volume grows.
- Add a production database and migration tooling outside the H2 test setup.
