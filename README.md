# Drive Aura Tours & Travels

A full-stack starter for a premium car-rental and tours website.

## Stack
- Frontend: React + Vite + Tailwind CSS + Framer Motion + React Router
- Backend: Node.js + Express + MongoDB + Mongoose + JWT

## Run locally
1. Install Node.js 20+ and MongoDB (local or Atlas).
2. In `server`, copy `.env.example` to `.env`, fill `MONGO_URI`, `JWT_SECRET`, and `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
3. Install and run the API:
   ```bash
   cd server
   npm install
   npm run dev
   ```
4. In another terminal:
   ```bash
   cd client
   npm install
   npm run dev
   ```
5. Open the Vite URL (usually http://localhost:5173).

The frontend uses sample fleet and tour data so the demo works immediately. Booking requests are saved through the API when the backend is running; WhatsApp enquiry is also available. Replace sample vehicles, rates, photos, contact number, service areas and policies with verified Drive Aura details before publishing.

## Admin
Create the first admin by registering an account, then set that user's `role` to `admin` in MongoDB, or use the seed command:
```bash
cd server
npm run seed:admin
```
The seed uses `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env`.

## Important
This is a customizable starter, not a production-certified booking/payment system. Verify availability, pricing, legal rental terms, privacy policy, security, backups and payment handling before taking real bookings. No payment gateway is configured.
