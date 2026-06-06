# Bibliotheque Backend

Spring Boot 4 REST backend for library management.

## Stack

- Spring Boot 4.0.6
- Spring MVC, Spring Security, Spring Data JPA
- JWT authentication and role-based access control
- PostgreSQL runtime database
- Swagger UI / OpenAPI
- PDF and Excel exports

## Run

Install a JDK 17+ and make sure `JAVA_HOME` points to it.

Start PostgreSQL with Docker:

```powershell
docker compose up -d
```

Then run the backend:

```powershell
mvn spring-boot:run
```

The default database settings are:

```text
url: jdbc:postgresql://localhost:5433/bibliotheque_db
username: bibliotheque
password: bibliotheque
```

Swagger UI:

```text
http://localhost:8080/swagger-ui.html
```

Seed admin:

```text
admin@bibliotheque.ma / admin123
```

## Main Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh?refreshToken=...`
- `GET /api/livres`
- `POST /api/livres`
- `GET /api/categories`
- `POST /api/emprunts`
- `PUT /api/emprunts/{id}/retour`
- `GET /api/dashboard/stats`
- `GET /api/export/livres/pdf`
- `GET /api/export/livres/excel`
