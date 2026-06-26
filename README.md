# Hotel Booker

A Juba-only South Sudan hotel booking platform built with a separated React JSX frontend and Django REST Framework backend, PostgreSQL support, JWT auth, role-based access, payments-ready services, dashboards, and Docker deployment assets.

## Folder Structure

```text
hotel-booker/
  frontend/        React JSX booking website and dashboards
  backend/         Django REST API, auth, PostgreSQL data access
  docs/            API notes and implementation guide
```

## Run Locally

1. Copy `.env.example` to `.env` and adjust secrets.
2. Install frontend dependencies:

```bash
npm install
```

3. Install backend dependencies:

```bash
python -m pip install -r backend/requirements.txt
```

If you are already inside `backend/`, run:

```bash
python -m pip install -r requirements.txt
```

This project now has a local backend virtual environment at `backend/.venv`. On Windows, activate it with:

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
```

4. Start PostgreSQL with Docker:

```bash
docker compose up postgres
```

5. Run Django migrations and seed data:

```bash
npm run migrate
npm run seed
```

6. Start the separated frontend and backend:

```bash
npm run dev
```

Client: `http://localhost:5173`  
Django API: `http://localhost:5000/api`
Django Admin: `http://localhost:5000/admin`

## Full Docker Run

```bash
docker compose up --build
```

Open `http://localhost:8080`.

## Seeded Preview Accounts

Django seed data creates these pitch/testing accounts with password `Password123!`:

- `customer@hotelbooker.test`
- `manager@hotelbooker.test`
- `admin@hotelbooker.test`

## What Is Included

- Juba-only South Sudan hotel browsing, advanced search, hotel and room details.
- JWT registration/login with Django password hashing and role permissions.
- Customer dashboard for bookings, favorites, invoices, reviews, notifications, and settlement history.
- Manager dashboard for revenue, occupancy, room availability, offers, and booking actions.
- Admin dashboard for users, hotels, bookings, payments, analytics, settings, and reports.
- Django models for all requested core tables.
- Stripe, PayPal, Cloudinary, Django email, and map integration points ready for production credentials.
- Security foundations: Django auth, JWT, role permissions, CORS, CSRF support, validation, and centralized DRF errors.
- Responsive UI with dark mode, animations, charts, forms, toasts, and route protection.
