<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

## Project Details 
- Students: Prabhsharan Singh
- Registration No: 72413982
- Course: Bca AI & DS
- University: CT University

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/6b91a8a3-fdc5-4866-872c-32f477708208

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`


## Phase 1: MongoDB Atlas + Mongoose setup

The backend now uses MongoDB through Mongoose. Product catalogue records are seeded automatically the first time the database is empty. User accounts and orders are stored persistently.

1. In MongoDB Atlas, create a database user and allow your development IP address in Network Access.
2. Copy `backend/.env.example` to `backend/.env`.
3. Replace `MONGO_URI` with the Atlas connection string. URL-encode special characters in the database password.
4. Set a unique `JWT_SECRET` of at least 32 characters.
5. Optionally set `ADMIN_EMAIL`, `ADMIN_NAME` and a unique `ADMIN_PASSWORD` (at least 12 characters) to create an administrator on first startup.
6. From a terminal, run `cd backend`, `npm install`, then `npm start`.
7. Confirm the terminal reports a successful MongoDB connection and product seed count.
8. Start the frontend in a second terminal with `cd frontend`, `npm install`, and `npm run dev`.

Important data note: the previous `dbStore.js` stored users and orders only in process memory. Those records were never persisted in MongoDB and cannot be migrated after the old server process has stopped. The product catalogue is re-seeded automatically. Existing customers will need to register again, and an admin account can be bootstrapped using the environment variables above.

Payment note: checkout currently presents Apple Pay and card choices, but this project does not yet integrate a payment provider. Phase 1 therefore records new orders as `paymentStatus: Pending` and `isPaid: false`; it no longer falsely marks an order as paid. A real payment gateway and verified webhook will be added separately before enabling real online payments.
