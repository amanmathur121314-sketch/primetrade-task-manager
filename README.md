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


Security Features

- Password hashing with bcrypt (10 rounds)
- JWT tokens with expiration
- Rate limiting (100 req/15min)
- Helmet security headers
- Input validation & sanitization
- Role-based access control
- SQL injection prevention via parameterized queries

 Scalability Notes

- **Database**: Connection pooling (max 20 connections)
- **Caching**: Redis can be added for session/token storage
- **Load Balancing**: Deploy behind Nginx with multiple Node instances
- **Microservices**: Auth and Tasks can be split into separate services
- **Database**: Read replicas for GET operations, write master for mutations
- **Containerization**: Docker + Docker Compose setup ready


