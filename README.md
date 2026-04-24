# 📸 Social Feed Application

A full-stack image-sharing social feed application built with the MERN stack. Users can register with email OTP verification, log in securely using JWT-based authentication, create image posts with captions, and browse a public feed.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Installation & Setup](#installation--setup)
- [API Endpoints](#api-endpoints)
- [Authentication Flow](#authentication-flow)
- [Security Highlights](#security-highlights)

---

## 🎯 Overview

This project is a modern social feed application consisting of a **React frontend** and an **Express/MongoDB backend**. It features a complete authentication system with email OTP verification, secure session management using access and refresh tokens, and the ability to create and view image posts.

| Frontend | Backend |
|----------|---------|
| React 19 + Vite | Node.js + Express 5 |
| React Router DOM 7 | MongoDB + Mongoose 9 |
| Tailwind CSS v4 | JWT + Cookie-based Auth |
| Axios | ImageKit Image Storage |
| | Nodemailer + Gmail OAuth2 |

---

## ✨ Features

### Authentication & Authorization
- **User Registration** — Sign up with username, email, and password
- **Email OTP Verification** — 6-digit OTP sent via email using Gmail OAuth2
- **Secure Login** — SHA-256 hashed passwords with JWT token issuance
- **Access & Refresh Tokens** — Short-lived access tokens (15 min) with rotating refresh tokens (7 days, httpOnly cookies)
- **Session Management** — Every login creates a tracked session with IP and user agent
- **Logout** — Single session revocation
- **Logout All Devices** — Revoke all active sessions at once
- **Protected Routes** — Frontend guards for authenticated-only pages

### Posts & Feed
- **Create Post** — Upload images with captions (authenticated users only)
- **Public Feed** — Browse all posts with images and captions
- **Image Storage** — Images uploaded to ImageKit CDN

### UI/UX
- Modern, responsive design with **Tailwind CSS v4**
- Gradient backgrounds and card-based layouts
- Loading states and conditional rendering based on auth status

---

## 🗂️ Project Structure

```
prep2/
├── Backend/                      # Express API Server
│   ├── server.js                 # Entry point — starts server & connects DB
│   ├── package.json
│   └── src/
│       ├── app.js                # Express app setup, routes & middleware
│       ├── config/
│       │   └── config.js         # Environment variable validation & export
│       ├── controllers/
│       │   └── auth.controller.js # Auth logic: register, login, refresh, logout, verify
│       ├── db/
│       │   └── db.js             # MongoDB connection setup
│       ├── models/
│       │   ├── db.model.js       # Post model (image, caption)
│       │   ├── otp.model.js      # OTP storage for email verification
│       │   ├── session.model.js  # Active session tracking
│       │   └── user.model.js     # User model (username, email, password, verified)
│       ├── routes/
│       │   └── auth.routes.js    # Authentication route definitions
│       ├── services/
│       │   ├── email.service.js  # Nodemailer Gmail OAuth2 transport
│       │   └── storage.service.js # ImageKit image upload service
│       └── utilis/
│           └── utilis.js         # OTP generator & HTML email template
│
├── Frontend/                     # React SPA
│   ├── index.html                # HTML entry point
│   ├── vite.config.js            # Vite config with React + Tailwind plugins
│   ├── package.json
│   └── src/
│       ├── main.jsx              # React root renderer
│       ├── App.jsx               # Route definitions with protected routes
│       ├── App.css               # Global styles
│       ├── index.css             # Tailwind directives
│       ├── api/
│       │   ├── axios.js          # Axios instance (baseURL + credentials)
│       │   └── useAuth.js        # Custom hook for fetching current user
│       └── pages/
│           ├── CreatePost.jsx    # Image upload + caption form
│           ├── Feed.jsx          # Public post feed display
│           ├── Home.jsx          # Landing page with auth-based navigation
│           ├── Login.jsx         # Login form
│           ├── ProtectedRoute.jsx # Auth guard wrapper
│           └── Register.jsx      # Registration form
│
└── (Root README.md)
```

---

## ⚙️ Prerequisites

- **Node.js** (v18+ recommended)
- **npm** or **yarn**
- **MongoDB Atlas** account (or local MongoDB instance)
- **ImageKit** account (for image storage)
- **Gmail OAuth2 credentials** (for sending OTP emails)

---

## 🔐 Environment Variables

Create a `.env` file inside the `Backend/` directory with the following variables:

```env
# Database
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_jwt_key

# ImageKit
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key

# Gmail OAuth2 (for Nodemailer)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REFRESH_TOKEN=your_google_refresh_token
GOOGLE_USER=your_email@gmail.com
```


## 🚀 Installation & Setup

### 1. Clone & Navigate
```bash
git clone <repository-url>
cd prep2
```

### 2. Backend Setup
```bash
cd Backend
npm install
```

Create the `.env` file with all required variables (see above), then start the server:
```bash
npm run dev
```

The backend will start on **`http://localhost:3000`** and connect to MongoDB.

### 3. Frontend Setup
Open a new terminal:
```bash
cd Frontend
npm install
npm run dev
```

The frontend will start on **`http://localhost:5173`**.

---

## 🔌 API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/auth/register` | Register a new user | No |
| `POST` | `/api/auth/login` | Login and receive tokens | No |
| `GET` | `/api/auth/get-me` | Get current user profile | Yes (Bearer token) |
| `GET` | `/api/auth/refresh-token` | Refresh access token | Yes (httpOnly cookie) |
| `GET` | `/api/auth/logout` | Logout from current session | Yes (httpOnly cookie) |
| `GET` | `/api/auth/logout-all` | Logout from all sessions | Yes (httpOnly cookie) |
| `GET` | `/api/auth/verify-email` | Verify email with OTP | No |

### Posts

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/create-post` | Create a new post (multipart/form-data) | No* |
| `GET` | `/posts` | Fetch all posts | No |

> *Note: The backend does not enforce auth on `/create-post` at the API level — protection is handled on the frontend via `ProtectedRoute`. You may add backend middleware for additional security.

---

## 🔒 Authentication Flow

1. **Registration**
   - User submits username, email, password
   - Password is hashed with SHA-256
   - 6-digit OTP is generated and emailed via Gmail OAuth2
   - OTP is stored as a hash in the `otps` collection
   - User must verify email before logging in

2. **Email Verification**
   - User submits OTP received via email
   - Backend verifies OTP hash and marks user as `verified: true`

3. **Login**
   - User submits email and password
   - If verified, backend creates a **session** document
   - Issues a short-lived **access token** (15 min) in the JSON response
   - Issues a long-lived **refresh token** (7 days) in an `httpOnly` cookie

4. **Token Refresh**
   - When the access token expires, the frontend calls `/refresh-token`
   - Backend verifies the refresh token from the httpOnly cookie
   - Rotates the refresh token and issues a new access token

5. **Logout**
   - Single logout revokes the current session and clears the cookie
   - Logout All revokes all active sessions for the user

---

## 🛡️ Security Highlights

| Feature | Implementation |
|---------|---------------|
| Password Hashing | SHA-256 |
| Token Storage | Access token in `localStorage`, Refresh token in `httpOnly` cookie |
| CORS | Configured for `localhost:5173` with `credentials: true` |
| Cookie Security | `httpOnly`, `secure`, `sameSite: lax/strict` |
| Session Tracking | IP address & User-Agent stored per session |
| Session Revocation | All sessions can be invalidated via `logout-all` |
| OTP Security | OTPs stored as SHA-256 hashes, not plain text |
| Email Transport | Gmail OAuth2 (not less-secure app passwords) |

---

## 🖼️ Application Pages

| Page | Route | Description |
|------|-------|-------------|
| **Home** | `/` | Landing page — shows Create Post / View Feed if logged in, otherwise Login / Register |
| **Login** | `/login` | Email & password login form |
| **Register** | `/register` | Username, email, password registration form |
| **Create Post** | `/create-post` | Protected — upload image + caption |
| **Feed** | `/feed` | Public — browse all image posts |

---

## 🛠️ Built With

- **Backend:** Express.js, Mongoose, JWT, Multer, ImageKit, Nodemailer
- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios
- **Database:** MongoDB

---

## 📝 Notes

- Ensure your Gmail account has **2-Factor Authentication enabled** and you have generated an **OAuth2 Refresh Token** for Nodemailer.
- The frontend `useAuth` hook fetches the current user on mount using the access token from `localStorage`.
- Image uploads use `multer` with `memoryStorage` and are forwarded to ImageKit as base64.

