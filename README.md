# GroceryMate - Grocery To-Buy List App

A full-stack grocery to-buy list application built with **Spring Boot** and **React** with **MySQL**.

## Tech Stack

- **Backend**: Java 24, Spring Boot 3.4, Spring Data JPA, MySQL
- **Frontend**: React 18, React Router, Axios
- **Build**: Gradle 8.14 (with wrapper)

## Prerequisites

- Java 24+
- Node.js 22+ / npm 10+
- MySQL 8+

## Database Setup

1. Install MySQL and start the server
2. Log in to MySQL and create the database:

```sql
CREATE DATABASE grocerymate;
```

3. Update credentials in `backend/src/main/resources/application.properties` if needed:
```properties
spring.datasource.username=root
spring.datasource.password=root
```

## Live Demo

**http://3.84.243.234:8080**

## Running Locally

### Backend

```bash
cd backend
./gradlew bootRun
```

The API will be available at **http://localhost:8080**. Tables are auto-created and seed data is loaded on first run.

### Frontend (for development)

```bash
cd frontend
npm install
npm start
```

The dev server will open at **http://localhost:3000**.

### Production Build (single JAR)

```bash
cd backend
./gradlew bootJar
java -jar build/libs/grocerymate-1.0.0.jar
```

This serves both API and React frontend at **http://localhost:8080**.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/items` | All grocery items |
| GET | `/api/items?category={cat}` | Filter by category |
| GET | `/api/items/search?q={query}` | Search items by name |
| POST | `/api/items/custom` | Add a custom grocery item |
| GET | `/api/tobuy` | Get the to-buy list |
| POST | `/api/tobuy` | Add item to to-buy list |
| PUT | `/api/tobuy/{id}` | Update quantity or notes |
| DELETE | `/api/tobuy/{id}` | Remove from to-buy list |

## Features

- 8 grocery categories with 65+ predefined Indian items
- Category tab filtering on home page
- Search items across all categories
- Add custom grocery items
- To-buy list with quantity controls and notes
- Duplicate prevention (can't add same item twice)
- Item count badge in navbar
- Real-time sync across devices (auto-polling every 5 seconds)
- Responsive design for mobile and desktop

## Deployment

Deployed on **AWS** (EC2 + RDS MySQL). See [DEPLOY.md](DEPLOY.md) for the full deployment guide.
