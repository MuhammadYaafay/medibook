# MediBook - Doctor Appointment System

A full-stack doctor appointment booking platform. Patients can browse doctors and book appointments; doctors manage their schedule and profile; admins manage users, doctors, and appointments.

Solo project by Muhammad Yaafay.

## Structure

- `/ui` - Frontend (Next.js 13+, TypeScript, Tailwind CSS, shadcn/ui)
- `/api` - Backend REST API (Node.js, Express, MySQL via Sequelize, JWT auth)

## Tech Stack

- **Frontend**: Next.js, TypeScript, Tailwind CSS, shadcn/ui, React Hook Form + Zod
- **Backend**: Node.js, Express, MySQL, Sequelize, JWT
- **Payments**: Stripe, Razorpay (frontend integration)

## Features

- Patient registration/login and appointment booking
- Doctor profiles, availability, and dashboards
- Admin dashboard for managing users, doctors, and appointments
- Role-based access control (patient / doctor / admin)

## Running locally

### API

```bash
cd api
npm install
cp .env.example .env   # fill in DB credentials, JWT secret, etc.
npm start
```

Run the SQL migration/seeder in `api/migrations` and `api/seeders` against your MySQL database before starting the server.

### UI

```bash
cd ui
npm install
npm run dev
```

The UI expects the API to be running and reachable; set the API base URL via the UI's env config.

## Notes

This repo combines two previously separate repositories (UI and API) into one. The API's history had an old committed `node_modules` folder, so this repo was started as a clean snapshot of the current code rather than importing that history.
