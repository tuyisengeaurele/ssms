# Local Development Setup

## Prerequisites

- Node.js >= 18
- PostgreSQL >= 14
- Git

## 1. Clone & Install

```bash
git clone https://github.com/tuyisengeaurele/ssms.git
cd ssms

# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

## 2. Configure Environment

### Backend — `backend/.env`
```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/ssms_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV=development
FRONTEND_URL="http://localhost:5173"
```

### Frontend — `frontend/.env`
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## 3. Create PostgreSQL Database

```sql
CREATE DATABASE ssms_db;
```

## 4. Run Prisma Migrations

```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

## 5. Start Development Servers

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

Backend: http://localhost:5000  
Frontend: http://localhost:5173

## 6. Test API

```bash
# Health check
curl http://localhost:5000/api/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Admin","email":"admin@ssms.rw","password":"Admin1234","role":"ADMIN"}'
```

## Role-Based Access

| Role | Dashboard URL |
|------|--------------|
| ADMIN | `/admin` |
| SUPERVISOR | `/supervisor` |
| FARMER | `/farmer` |
