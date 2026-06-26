# Secure React Authentication System

A complete, production-ready full-stack authentication boilerplate built with React, Vite, Node.js, Express, and MongoDB.

## Features
- 🔐 JWT Access & Refresh Tokens
- 🛡️ Helmet Security Headers & Express Rate Limiter
- 🚦 Protected Routes & Admin Middlewares
- 📧 OTP Password Reset Flow
- 🧑‍💻 Profile Management
- 👮 Admin Dashboard
- 🎨 Modern UI with Tailwind CSS

## Prerequisites
- Node.js (v18+)
- MongoDB Atlas account (or local MongoDB instance)

## Backend Setup
1. `cd Server`
2. `npm install`
3. Copy `.env.example` to `.env` and fill in your variables.
4. `npm run dev`

## Frontend Setup
1. `cd Client`
2. `npm install`
3. Copy `.env.example` to `.env` and optionally update `VITE_API_URL`.
4. `npm run dev`

## API Collection
Import the `postman_collection.json` located in the root directory into Postman to test all endpoints natively without the frontend!
