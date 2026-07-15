# Destinex

Destinex is a full-stack travel and event booking website built with Node.js, Express, MongoDB, Mongoose, EJS, sessions, bcrypt, Socket.io, PostgreSQL, Prisma, and a mock payment gateway.

The project is intentionally small and structured for explaining backend engineering concepts in a viva.

## Features

- Server-side rendered pages with EJS
- User signup, login, logout, and session cookies
- Password hashing with bcrypt
- MongoDB models for `User`, `Trip`, and `Booking`
- PostgreSQL `PaymentLog` table using Prisma
- Protected dashboard and admin routes
- Admin trip CRUD
- User-created events with event CRUD
- Event seat map booking
- Booking creation and cancellation
- Mock payment checkout with paid/failed states
- Admin payment log page backed by PostgreSQL
- Custom request logger middleware
- Authentication and admin authorization middleware
- Central 404 and error-handling middleware
- Socket.io live seat availability and booking notifications

## Folder Structure

```text
config/        MongoDB and Prisma helpers
middleware/    Custom, auth, 404, and error middleware
models/        Mongoose schemas
prisma/        PostgreSQL schema for Prisma
routes/        Express routers
views/         EJS templates
public/        CSS and browser JavaScript
scripts/       Seed script
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Make sure MongoDB is running locally.

3. Optional for PostgreSQL/Prisma payment logs: create a PostgreSQL database named `destinex`, check `DATABASE_URL` in `.env`, then run:

```bash
npm run prisma:generate
npm run prisma:push
```

The default local `.env` uses:

```text
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/destinex?schema=public
```

If your PostgreSQL password is not `postgres`, replace the second `postgres` with your actual password.

If PostgreSQL is not configured yet, the main MongoDB/EJS app still runs; only the PostgreSQL payment-log feature is skipped.

4. Start the app:

```bash
npm start
```

Open `http://localhost:3000`.

The app automatically checks demo users, packages, and platform events on `npm start`, so there is no separate seed command in the normal run flow.

## Demo Accounts

- Admin: `admin@destinex.test` / `password123`
- User: `user@destinex.test` / `password123`

## Request-Response Flow

For a protected booking request:

1. Express receives `POST /bookings`.
2. Built-in middleware parses form data.
3. `requestLogger` records method, URL, status, and duration.
4. `express-session` loads the user session from MongoDB.
5. `attachLocals` exposes the user and flash messages to EJS.
6. `requireAuth` checks that the user is logged in.
7. The route creates a `Booking`, updates `Trip.availableSeats`, emits Socket.io events, and redirects.
8. If anything fails, `next(error)` sends control to `errorHandler`.

## Payment Flow

Destinex uses a mock payment gateway so the booking lifecycle is easy to understand before adding Razorpay or Stripe.

1. The user selects trip seats or event seats.
2. A booking is created as `pending`.
3. The user goes to `/payments/:id`.
4. A successful mock payment changes the booking to `confirmed` and `paid`.
5. Seats are locked only after payment succeeds.
6. A PostgreSQL payment log is created through Prisma for paid or failed mock payments.

## PostgreSQL and Prisma

MongoDB stores the main application data because users, packages, events, and bookings are document-shaped and easy to model with Mongoose.

PostgreSQL is used for structured payment logs:

- Prisma schema: `prisma/schema.prisma`
- Helper functions: `config/prisma.js`
- Admin page: `/admin/payment-logs`

This demonstrates PostgreSQL CRUD separately from MongoDB:

- Create: payment success/failure creates a `PaymentLog`
- Read: admin can view `/admin/payment-logs`
- Delete: admin can delete a log row

## Deployment on Render

This project is prepared for Render deployment through `render.yaml`.

Recommended deployment stack:

- Render Web Service for the Node.js/Express app
- Render PostgreSQL for Prisma `PaymentLog`
- MongoDB Atlas for MongoDB data

Before deploying, create a MongoDB Atlas database and copy its connection string. In Render, set:

```text
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/destinex
```

Render will create `DATABASE_URL` automatically if deployed from the included `render.yaml`.

After the first deploy, open the Render shell and run:

```bash
npx prisma db push
```

This creates the PostgreSQL `PaymentLog` table.

The app includes a health check endpoint:

```text
/healthz
```
