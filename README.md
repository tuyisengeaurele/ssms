# Silkworm Smart Management System (SSMS)

A production-ready full-stack platform for managing silkworm farming operations including batch lifecycle tracking, disease detection, sensor monitoring, and role-based access control.

## Tech Stack

**Frontend:** React + Vite + TypeScript  
**Backend:** Node.js + Express + TypeScript  
**Database:** PostgreSQL + Prisma ORM  
**Auth:** JWT + bcrypt + RBAC  

## Roles

- **Admin** — Full system access
- **Supervisor** — Cross-farm oversight
- **Farmer** — Own farm & batch management

## Getting Started

```bash
# Backend
cd backend && npm install && npx prisma migrate dev && npm run dev

# Frontend
cd frontend && npm install && npm run dev
```

## Environment Variables

See `.env.example` files in `backend/` and `frontend/`.
