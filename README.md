# FoodLink – Surplus Food Distribution Platform

FoodLink is an India-focused web application that connects food service providers (restaurants, hotels, canteens) with NGOs to redistribute surplus food efficiently.

## Tech Stack

- **Backend**: Java 17, Spring Boot, Spring Web, Spring Data JPA, Spring Security, JWT, MySQL, springdoc-openapi
- **Frontend**: HTML5, CSS3, vanilla JavaScript, Fetch API (served as static resources by Spring Boot)

## Key Features

- JWT-based authentication and role-based access (DONOR, NGO, ADMIN)
- Donor dashboard for creating and tracking surplus food donations
- NGO dashboard for viewing and accepting available donations, and marking pickups as completed
- Admin dashboard for monitoring users and donations
- Professional dashboard-style UI (navbar + sidebar, cards, badges, urgency indicators)

## Getting Started

### 1. Prerequisites

- Java 17
- Maven
- MySQL running locally (default: `root/your_mysql_password`)

### 2. Configure Database

Update `src/main/resources/application.properties` with your MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/foodlink_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata
spring.datasource.username=root
spring.datasource.password=your_mysql_password
```

The schema and base data (roles) are created via `schema.sql` on application startup.

### 3. Build and Run

```bash
mvn spring-boot:run
```

The app will be available at `http://localhost:8080`.

### 4. Accessing the UI

- Login: `http://localhost:8080/login.html`
- Register: `http://localhost:8080/register.html`
- Donor dashboard: `http://localhost:8080/donor-dashboard.html`
- NGO dashboard: `http://localhost:8080/ngo-dashboard.html`
- Admin dashboard: `http://localhost:8080/admin-dashboard.html`

> Note: Admin users are not auto-seeded; create an ADMIN user manually in the DB by assigning the ADMIN role to a user record.

### 5. API Documentation

Swagger/OpenAPI UI is available at:

- `http://localhost:8080/swagger-ui.html`

### 6. High-Level API Overview

- `POST /api/auth/register` – Register as DONOR or NGO
- `POST /api/auth/login` – Login and receive JWT
- `GET/POST /api/donor/donations` – Donor donation listing and creation
- `GET /api/ngo/donations/available` – NGO view of available donations
- `POST /api/ngo/donations/{donationId}/accept` – NGO accepts donation
- `GET /api/ngo/requests` – NGO view of accepted pickups
- `POST /api/ngo/requests/{requestId}/complete` – Mark pickup completed
- `GET /api/admin/users` – Admin user listing
- `GET /api/admin/donations` – Admin donation listing

