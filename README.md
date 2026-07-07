# Task Management Application

A full-stack Task Manager where users can create tasks, set priorities, update
status, filter, and view a dashboard summary. Built to practice **CRUD, DTOs,
React hooks, and REST API consumption**.

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React (useState, useEffect, forms)  |
| Backend   | Spring Boot, REST API, DTOs         |
| Database  | MySQL                               |

## Features

- Add task with **title, description, due date, priority**
- Mark task as **completed / pending** (one-click toggle)
- **Edit** and **delete** tasks
- **Filter** tasks by status and/or priority
- **Dashboard** showing task summary (total, completed, pending, high priority)
- Proper **exception handling** with a global handler and validation errors

---

## Project Structure

```
task-management-app/
├── backend/          # Spring Boot + MySQL REST API
│   └── src/main/java/com/example/taskmanager/
│       ├── controller/   # REST endpoints
│       ├── service/      # Business logic
│       ├── repository/   # Spring Data JPA
│       ├── model/        # Entity + enums (Priority, Status)
│       ├── dto/          # Request / Response / Summary DTOs
│       ├── exception/    # Global exception handling
│       └── config/       # CORS config
└── frontend/         # React app
    └── src/
        ├── api/          # API consumption layer (fetch)
        └── components/   # Dashboard, TaskForm, TaskList, TaskItem, FilterBar
```

---

## Getting Started

### Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 16+ and npm
- MySQL 8+ running locally

### 1. Database

You do **not** need to create the schema manually — the connection string uses
`createDatabaseIfNotExist=true`. Just make sure MySQL is running.

Update credentials if needed in
`backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=root
```

### 2. Backend (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```

The API starts on **http://localhost:8080**.

### 3. Frontend (React)

```bash
cd frontend
npm install
npm start
```

The app opens on **http://localhost:3000**.

---

## REST API

Base URL: `http://localhost:8080/api/tasks`

| Method | Endpoint              | Description                          |
|--------|-----------------------|--------------------------------------|
| GET    | `/`                   | List tasks (filter: `?status=&priority=`) |
| GET    | `/{id}`               | Get one task                         |
| GET    | `/summary`            | Dashboard summary counts             |
| POST   | `/`                   | Create task                          |
| PUT    | `/{id}`               | Update task                          |
| PATCH  | `/{id}/toggle`        | Toggle completed / pending           |
| DELETE | `/{id}`               | Delete task                          |

### Example: create a task

```bash
curl -X POST http://localhost:8080/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Finish assignment",
    "description": "Complete the task manager project",
    "dueDate": "2026-07-15",
    "priority": "HIGH",
    "status": "PENDING"
  }'
```

Enums:
- `priority`: `LOW`, `MEDIUM`, `HIGH`
- `status`: `PENDING`, `COMPLETED`

---

## Exception Handling

- `ResourceNotFoundException` → **404** with a JSON error body
- Bean validation failures (e.g. missing title) → **400** with per-field messages
- Any other error → **500** with a structured `ErrorResponse`

All handled centrally in `GlobalExceptionHandler`.
