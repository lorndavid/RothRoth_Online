# Glow & Purity Luxury Skincare Commerce

Three production-oriented applications:

- `frontend-user`: Vue 3 customer storefront with premium ecommerce UX.
- `frontend-admin`: Vue 3 admin dashboard with analytics, CRUD screens, and dark/light mode.
- `backend`: Node.js + Express API with MongoDB/Mongoose, JWT cookies, sessions, Cloudinary uploads, and security middleware.

## Quick Start

```bash
npm install
cp frontend-user/.env.example frontend-user/.env
cp frontend-admin/.env.example frontend-admin/.env
cp backend/.env.example backend/.env
npm run dev:user
npm run dev:admin
npm run dev:backend
```

Default local URLs:

- Customer site: `http://127.0.0.1:5173`
- Admin dashboard: `http://127.0.0.1:5174`
- API: `http://127.0.0.1:5000/api`

## Cloud Setup

Use MongoDB Atlas for `MONGO_URI`, Cloudinary for image credentials, and an SMTP provider or Gmail app password for email. The frontends use `VITE_API_URL` and send cookies with each API request.

Deployment targets:

- Vercel or Netlify: deploy `frontend-user` and `frontend-admin` as separate static sites.
- Render or Railway: deploy `backend` as a Node.js web service.
- MongoDB Atlas: production database.
- Cloudinary: product, profile, and campaign image storage.

## Free Hosting Guide

1. Choose free services:
   - Backend: Render free web service or Railway free project.
   - Database: MongoDB Atlas free tier.
   - Frontend: Vercel or Netlify free static site hosting.

2. Prepare backend environment:
   - Copy `backend/.env.example` to `backend/.env`.
   - Set `MONGO_URI`, `SESSION_SECRET`, `JWT_SECRET`, `CLIENT_URL`, `ADMIN_URL`, and any Cloudinary / SMTP values.
   - Example backend URL: `https://your-api.onrender.com`

3. Deploy backend:
   - On Render, create a new Web Service.
   - Set the root directory to the repository root and use `npm start` as the start command.
   - Add environment variables from `backend/.env.example` in the Render dashboard.
   - If you use Railway, create a new service from the repo and set the start command to `npm start`.

4. Deploy frontend-user:
   - Create a new Vercel or Netlify project from the repo.
   - Set the root directory to `frontend-user`.
   - Build command: `npm run build`.
   - Publish directory: `dist`.
   - Set the environment variable `VITE_API_URL` to `https://your-api.onrender.com/api`.

5. Deploy frontend-admin:
   - Create a second Vercel/Netlify project.
   - Set the root directory to `frontend-admin`.
   - Build command: `npm run build`.
   - Publish directory: `dist`.
   - Set the same `VITE_API_URL` value as the storefront.

6. Update backend CORS:
   - In `backend/.env`, set `CLIENT_URL` to your deployed customer site URL.
   - Set `ADMIN_URL` to your deployed admin site URL.

7. Verify live sites:
   - Visit the deployed frontend user site and admin site.
   - Confirm the backend is reachable at `https://your-api.onrender.com/health`.

## Fast Local Build

To build both frontends locally before deployment:

```bash
npm install
npm run build:all
```

Then deploy each frontend directory separately.
