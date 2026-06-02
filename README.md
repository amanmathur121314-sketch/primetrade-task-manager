# Primetrade Task Manager API

Backend API built for Primetrade.ai internship assignment. Node.js + Express + PostgreSQL with JWT auth and role-based access.

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.x
- **Database**: PostgreSQL 14+
- **Auth**: JWT + bcryptjs
- **Validation**: Joi
- **Docs**: Swagger UI
- **Security**: Helmet, CORS, Rate Limiting
- **Frontend**: React 18 + React Router v6

## Project Structure

```
backend/
  src/
    config/         # Database & JWT config
    controllers/    # Business logic
    middleware/     # Auth, validation, error handling
    models/         # (using raw SQL with pg pool)
    routes/         # API route definitions
    validators/     # Joi schemas
    server.js       # Entry point
  database/
    schema.sql      # PostgreSQL schema
frontend/
  src/
    components/     # Reusable UI components
    pages/          # Route-level pages
    services/       # API calls
    context/        # React context (auth)
    App.js          # Router setup
```

## Quick Start

### 1. Database Setup

```bash
# Create database
psql -U postgres -c "CREATE DATABASE primetrade_db;"

# Run schema
psql -U postgres -d primetrade_db -f backend/database/schema.sql
```

### 2. Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your DB credentials

npm install
npm run dev
```

Server runs on `http://localhost:5000`
API docs at `http://localhost:5000/api-docs`

### 3. Frontend

```bash
cd frontend
npm install
npm start
```

App runs on `http://localhost:3000`

## Default Credentials

| Role  | Email                | Password  |
|-------|----------------------|-----------|
| Admin | admin@primetrade.ai  | admin123  |

## API Endpoints

### Auth
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login
- `GET /api/v1/auth/profile` - Get profile (auth required)
- `GET /api/v1/auth/users` - List all users (admin only)

### Tasks
- `POST /api/v1/tasks` - Create task
- `GET /api/v1/tasks` - List tasks (user sees own, admin sees all)
- `GET /api/v1/tasks/stats` - Task statistics
- `GET /api/v1/tasks/:id` - Get single task
- `PUT /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task

## Environment Variables

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=primetrade_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=24h
ADMIN_REGISTRATION_KEY=admin_secret_2024
```

## Security Features

- Password hashing with bcrypt (10 rounds)
- JWT tokens with expiration
- Rate limiting (100 req/15min)
- Helmet security headers
- Input validation & sanitization
- Role-based access control
- SQL injection prevention via parameterized queries

## Scalability Notes

- **Database**: Connection pooling (max 20 connections)
- **Caching**: Redis can be added for session/token storage
- **Load Balancing**: Deploy behind Nginx with multiple Node instances
- **Microservices**: Auth and Tasks can be split into separate services
- **Database**: Read replicas for GET operations, write master for mutations
- **Containerization**: Docker + Docker Compose setup ready

## Author

Built for Primetrade.ai Backend Developer Internship assignment.
