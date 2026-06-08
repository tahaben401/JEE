# Bibliotheque ENSAM

A full-stack, production-ready Library Management System developed for ENSAM. This repository contains the source code for both the RESTful API backend and the Single-Page Application (SPA) frontend.

**Current Branch:** `develop` - Contains the latest integrations including the complete React 18/Vite frontend SPA and advanced PDF/Excel reporting capabilities.

## Overview

Bibliotheque ENSAM automates book cataloguing, borrowing workflows, and user management. It provides a secure, role-based environment for administrators to manage the library inventory and for users to track their borrowing history.

## Core Features

* **Authentication & Authorization:** Secure stateless JWT-based authentication with role-based access control (Admin/User). Token refresh mechanism is handled transparently.
* **Catalogue Management:** Full CRUD operations for books and categories.
* **Borrowing System:** Transactional recording of book loans, expected return dates, and actual return tracking.
* **Advanced Exports:** Auto-generation of PDF book catalogues and Excel spreadsheets.
* **Dashboard Analytics:** Aggregated metrics for library administrators.

## Technology Stack

### Backend
* **Framework:** Spring Boot 4.0.6 (Java 17)
* **Security:** Spring Security & JJWT (0.12.5)
* **Persistence:** Spring Data JPA with Hibernate
* **Database:** PostgreSQL (Production) / H2 (Testing)
* **Documentation:** Springdoc OpenAPI 3 (Swagger UI)
* **Reporting:** iTextPDF 5.5.13 & Apache POI 5.2.5

### Frontend
* **Core:** React 18.3.1 & Vite 6.0.5
* **State Management:** TanStack Query 5.62.7
* **Routing:** React Router DOM 6.28.1
* **Styling:** Tailwind CSS 4.0.0
* **HTTP Client:** Axios with automated JWT interceptors

### Infrastructure
* **Containerization:** Docker & Docker Compose
* **Health Checks:** Native PostgreSQL pg_isready polling

## Prerequisites

To run this application locally, ensure you have the following installed:
* Java 17+
* Node.js 20+ & npm
* Docker & Docker Compose
* Maven 3.8+

## Getting Started

### 1. Database Setup (Docker)

Start the PostgreSQL database using the provided Docker Compose configuration. Ensure the Docker daemon is running, then execute:

```bash
docker-compose up -d db
```
The database will be exposed on port `5433`.

### 2. Backend Setup

Navigate to the project root directory and run the Spring Boot application using Maven:

```bash
mvn clean install
mvn spring-boot:run
```
The REST API will be available at `http://localhost:8080`.

### 3. Frontend Setup

Navigate to the frontend directory, install dependencies, and start the development server:

```bash
npm install
npm run dev
```
The frontend SPA will be accessible at the URL provided by Vite (typically `http://localhost:5173`).

## API Documentation

When the backend server is running, the interactive OpenAPI documentation (Swagger UI) can be accessed at:
`http://localhost:8080/swagger-ui.html`

## Development Team

This project was engineered for the Academic Year 2024-2025 by:
* Ismail Allouch
* Omar Bouhlal
* Taha Benahmadi
