# SSMS REST API Reference

Base URL: `http://localhost:5000/api`

## Authentication

All protected endpoints require:
```
Authorization: Bearer <JWT_TOKEN>
```

---

## Auth Routes `/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | Public | Create account |
| POST | `/auth/login` | Public | Sign in and receive JWT |
| GET | `/auth/me` | Required | Get current user profile |

### POST `/auth/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass1",
  "role": "FARMER"
}
```

### POST `/auth/login`
```json
{
  "email": "john@example.com",
  "password": "SecurePass1"
}
```

---

## Farm Routes `/farms`

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/farms` | All | List farms (scoped by role) |
| POST | `/farms` | FARMER, ADMIN | Create farm |
| GET | `/farms/:id` | All | Get farm details |
| PATCH | `/farms/:id` | FARMER, ADMIN | Update farm |
| DELETE | `/farms/:id` | FARMER, ADMIN | Soft-delete farm |

---

## Batch Routes `/batches`

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| POST | `/batches` | FARMER, ADMIN | Create batch |
| GET | `/batches/farm/:farmId` | All | List batches for a farm |
| GET | `/batches/:id` | All | Get batch details |
| PATCH | `/batches/:id/stage` | FARMER, ADMIN | Advance lifecycle stage |
| DELETE | `/batches/:id` | FARMER, ADMIN | Archive batch |

### Lifecycle Stages (in order)
`EGG` → `LARVA` → `PUPA` → `COCOON` → `HARVEST`

---

## Sensor Routes `/sensors`

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| POST | `/sensors` | All | Record sensor reading |
| GET | `/sensors/batch/:batchId` | All | Get readings for batch |

---

## Alert Routes `/alerts`

| Method | Endpoint | Roles | Description |
|--------|----------|-------|-------------|
| GET | `/alerts/batch/:batchId` | All | Get alerts for batch |
| PATCH | `/alerts/:id/read` | All | Mark alert as read |

---

## Standard Response Format

```json
{
  "success": true,
  "message": "Success",
  "data": { ... }
}
```

Error:
```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": [...]
}
```
