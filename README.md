# FACTORYFLOW — Manufacturing Management Platform

Full-stack manufacturing operations dashboard built with **React + Vite** and **Java Spring Boot + MySQL (JPA / Hibernate)**.

## Structure

- `frontend/` — React 18, Vite, React Router, Axios, Lucide React, Recharts
- `backend/` — Java 17, Spring Boot 3.3, Spring MVC, Spring Data JPA, Hibernate, MySQL

## 1. MySQL Setup

Start MySQL Server 8.0 and run:

```sql
CREATE DATABASE IF NOT EXISTS factoryflow_db;
```

You can also open `backend/database/schema.sql` in MySQL Workbench.

## 2. Backend Setup (Eclipse or Maven)

Set environment variables for your local MySQL credentials (defaults: `DB_HOST=localhost`, `DB_PORT=3306`, `DB_NAME=factoryflow_db`, `DB_USERNAME=root`, empty password):

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

In **Eclipse**:
1. `File → Import → Maven → Existing Maven Projects`
2. Select `FactoryFlow/backend`
3. Run `FactoryFlowApplication.java` as a Java Application (starts on `http://localhost:8080`).

Or via CLI (when Maven is installed):

```bash
cd backend
mvn spring-boot:run
```

Hibernate creates the `projects` and `notifications` tables automatically (`spring.jpa.hibernate.ddl-auto=update`). When both tables are empty on first boot, `DataInitializer` inserts initial sample rows into MySQL.

## 3. Frontend Setup (VS Code)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests to `http://localhost:8080`.

## REST APIs

- `GET /api/projects`
- `GET /api/projects/{id}`
- `POST /api/projects`
- `PUT /api/projects/{id}`
- `DELETE /api/projects/{id}`
- `GET /api/dashboard`
- `GET /api/notifications`
- `PUT /api/notifications/{id}/read`
