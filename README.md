# Freelance Marketplace (MERN) — Atlas + Mock Escrow + Polling Chat

## What you get
- Roles: **client / freelancer / admin** (UI + API gates)
- Jobs → Proposals → Contract → Milestones → Delivery → Release (mock escrow) → Reviews
- Admin: verify freelancers, handle disputes, monitor jobs & reports
- Messages: shared inbox `/shared/messages` with polling refresh (every 5s)
- Tailwind + CSS variables, light/dark theme toggle

## Setup
### 1) Install
```bash
npm run install:all
```

### 2) Configure MongoDB Atlas + Env
Copy `server/.env.example` to `server/.env` and set **MONGO_URL** to your Atlas connection string.

### 3) Seed demo data (multiple accounts)
```bash
npm run seed
```

Demo accounts (passwords are in `server/src/seed.js`):
- Admin: `admin@example.com`
- Clients: `client1@example.com`, `client2@example.com`
- Freelancers: `freelancer1@example.com`, `freelancer2@example.com`, `freelancer3@example.com`

> Freelancers start **unverified**. Log in as admin and approve them in **Admin → Verify**.

### 4) Run
```bash
npm run dev
```

Frontend: http://localhost:5173  
API: http://localhost:4000/api/health
