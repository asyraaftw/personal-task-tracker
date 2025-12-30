# Personal-Task-Tracker - Assessment by Tomei

## Prerequisites

- Node.js (v18 or higher)
- MySQL database
- npm/yarn/pnpm

## Setup Instructions

### 1. Clone the repo

```bash
git clone <repo-url>
cd personal-task-tracker
```

### 2. Backend Setup

```bash
cd task-be
npm install
npm run start:dev
```

### 3. Frontend Setup

```bash
cd task-fe
npm install
npm run dev
```

## Database Configuration

Set `synchronize: true` for auto-sync db

## Troubleshooting

**CORS Issues:**

- Backend is configured to allow CORS from `http://localhost:3000` and `http://localhost:3001`

**Database Connection:**

- Verify MySQL is running
- Check `.env` credentials match your MySQL setup

**Port Conflicts:**

- Backend default: 3001
- Frontend default: 3000
- Change in respective configuration files if needed
