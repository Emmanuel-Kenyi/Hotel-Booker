# API Overview

Base URL: `/api`

## Auth

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`

## Hotels

- `GET /hotels`
- `GET /hotels/featured`
- `GET /hotels/:id`
- `POST /hotels` manager/admin onboarding endpoint

## Bookings

- `GET /bookings/my`
- `POST /bookings`
- `PATCH /bookings/:id/cancel`
- `GET /bookings/:id/invoice`

## Dashboards

- `GET /manager/summary`
- `GET /admin/summary`

## Payments

- `POST /payments/stripe-intent`
- `POST /payments/paypal-order`
- `GET /payments/history`

Payment endpoints currently return configuration-ready responses until live Stripe/PayPal credentials and hotel settlement policies are connected.

All protected endpoints require:

```http
Authorization: Bearer <jwt>
```

The backend is implemented with Django REST Framework in `backend/`, while the frontend is a separate React JSX app in `frontend/`.
