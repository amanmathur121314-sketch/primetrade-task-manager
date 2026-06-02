# Primetrade Backend Assignment - Complete Project

## Project: Primetrade Task Manager

### Complete File Structure

```
primetrade-backend/
├── README.md
├── DEPLOYMENT.md
├── docker-compose.yml
├── Primetrade-API.postman_collection.json
├── backend/
│   ├── package.json
│   ├── .env.example
│   ├── .gitignore
│   ├── Dockerfile
│   ├── database/
│   │   └── schema.sql
│   └── src/
│       ├── server.js
│       ├── config/
│       │   ├── database.js
│       │   └── jwt.js
│       ├── controllers/
│       │   ├── userController.js
│       │   └── taskController.js
│       ├── middleware/
│       │   ├── auth.js
│       │   ├── errorHandler.js
│       │   └── validate.js
│       ├── routes/
│       │   ├── userRoutes.js
│       │   └── taskRoutes.js
│       └── validators/
│           ├── userValidator.js
│           └── taskValidator.js
└── frontend/
    ├── package.json
    ├── .gitignore
    ├── Dockerfile
    ├── nginx.conf
    └── src/
        ├── index.js
        ├── App.js
        ├── context/
        │   └── AuthContext.js
        ├── services/
        │   └── api.js
        ├── components/
        │   ├── Navbar.js
        │   └── ProtectedRoute.js
        └── pages/
            ├── Login.js
            ├── Register.js
            └── Dashboard.js
```

### Features Implemented

#### Backend
1. User Registration with bcrypt password hashing
2. User Login with JWT token generation
3. JWT Authentication middleware
4. Role-Based Access Control (User/Admin)
5. CRUD APIs for Tasks
6. PostgreSQL database integration with connection pooling
7. Input validation using Joi
8. Centralized error handling
9. API versioning (/api/v1)
10. Swagger documentation at /api-docs
11. Rate limiting (100 requests per 15 minutes)
12. Helmet security headers
13. CORS enabled
14. Request logging with Morgan

#### Frontend
1. React 18 with functional components
2. React Router v6 for navigation
3. Login Page with form validation
4. Register Page with role selection
5. Dashboard with Task CRUD UI
6. JWT stored in localStorage
7. API error handling and loading states
8. Protected routes
9. Task statistics display
10. Modal-based task creation/editing

### Security Measures
- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens with 24h expiration
- Rate limiting to prevent brute force
- SQL injection prevention via parameterized queries
- Input validation on all endpoints
- Role-based authorization checks
- Secure error messages (no stack traces in production)

### API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/v1/auth/register | No | Register user |
| POST | /api/v1/auth/login | No | Login user |
| GET | /api/v1/auth/profile | Yes | Get profile |
| GET | /api/v1/auth/users | Admin | List all users |
| POST | /api/v1/tasks | Yes | Create task |
| GET | /api/v1/tasks | Yes | List tasks |
| GET | /api/v1/tasks/stats | Yes | Task stats |
| GET | /api/v1/tasks/:id | Yes | Get task |
| PUT | /api/v1/tasks/:id | Yes | Update task |
| DELETE | /api/v1/tasks/:id | Yes | Delete task |
| GET | /health | No | Health check |

### Default Admin Credentials
- Email: admin@primetrade.ai
- Password: admin123

### How to Run

```bash
# 1. Setup database
psql -U postgres -c "CREATE DATABASE primetrade_db;"
psql -U postgres -d primetrade_db -f backend/database/schema.sql

# 2. Start backend
cd backend
cp .env.example .env
npm install
npm run dev

# 3. Start frontend (new terminal)
cd frontend
npm install
npm start

# 4. Open browser
# Frontend: http://localhost:3000
# API Docs: http://localhost:5000/api-docs
```

### Docker Deployment
```bash
docker-compose up -d
```

### Scalability Notes
- Connection pooling configured (max 20 connections)
- Ready for Redis caching integration
- Can be split into microservices (auth service + task service)
- Nginx load balancing ready
- Database read replicas supported
