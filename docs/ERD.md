# SSMS Entity Relationship Diagram

## Text-based ERD

```
┌─────────────────────┐
│        users        │
├─────────────────────┤
│ id (PK, cuid)       │
│ name                │
│ email (UNIQUE)      │
│ password (bcrypt)   │
│ role (ENUM)         │──────────────────────────────────┐
│   ADMIN             │                                  │
│   SUPERVISOR        │                                  │
│   FARMER            │                                  │
│ isActive            │                                  │
│ createdAt           │                                  │
│ updatedAt           │                                  │
└──────────┬──────────┘                                  │
           │ 1                                           │
           │                                             │
           │ *                                           │
┌──────────▼──────────┐                                  │
│        farms        │                                  │
├─────────────────────┤                                  │
│ id (PK, cuid)       │                                  │
│ name                │                                  │
│ location            │  ownerId (FK → users.id) ◄───────┘
│ ownerId (FK)        │
│ isActive            │
│ createdAt           │
│ updatedAt           │
└──────────┬──────────┘
           │ 1
           │
           │ *
┌──────────▼──────────┐
│       batches       │
├─────────────────────┤
│ id (PK, cuid)       │──────────────┬──────────────┬──────────────┐
│ farmId (FK)         │              │              │              │
│ stage (ENUM)        │              │              │              │
│   EGG → LARVA       │              │              │              │
│   LARVA → PUPA      │              │              │              │
│   PUPA → COCOON     │              │              │              │
│   COCOON → HARVEST  │              │              │              │
│ startDate           │              │              │              │
│ expectedHarvestDate │              │              │              │
│ notes               │              │              │              │
│ isActive            │              │              │              │
│ createdAt           │              │              │              │
│ updatedAt           │              │              │              │
└─────────────────────┘              │              │              │
                                     │ *            │ *            │ *
              ┌──────────────────────▼─┐  ┌─────────▼──────────┐  ┌▼────────────────────┐
              │  disease_detections    │  │  sensor_readings   │  │    alert_logs       │
              ├────────────────────────┤  ├────────────────────┤  ├─────────────────────┤
              │ id (PK)                │  │ id (PK)            │  │ id (PK)             │
              │ batchId (FK)           │  │ batchId (FK)       │  │ batchId (FK)        │
              │ imageUrl               │  │ temperature (Float) │  │ type (ENUM)         │
              │ result                 │  │ humidity (Float)   │  │   TEMPERATURE       │
              │ confidence (Float)     │  │ timestamp          │  │   HUMIDITY          │
              │ detectedAt             │  └────────────────────┘  │   DISEASE           │
              │ notes                  │                           │   STAGE_CHANGE      │
              └────────────────────────┘                           │   SYSTEM            │
                                                                   │ message             │
                                                                   │ isRead (Bool)       │
                                                                   │ createdAt           │
                                                                   └─────────────────────┘
```

## Relationships Summary

| Relationship | Type | Constraint |
|---|---|---|
| User → Farm | One-to-Many | CASCADE DELETE |
| Farm → Batch | One-to-Many | CASCADE DELETE |
| Batch → DiseaseDetection | One-to-Many | CASCADE DELETE |
| Batch → SensorReading | One-to-Many | CASCADE DELETE |
| Batch → AlertLog | One-to-Many | CASCADE DELETE |

## Indexes

| Table | Index |
|---|---|
| users | email (UNIQUE) |
| farms | ownerId |
| batches | farmId, stage |
| disease_detections | batchId |
| sensor_readings | batchId, timestamp |
| alert_logs | batchId, isRead |

## Tool

View and edit at [dbdiagram.io](https://dbdiagram.io) using the Prisma schema in `backend/prisma/schema.prisma`.
