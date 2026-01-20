
# Secured-React-Form 🔐  
A Secure Full-Stack Authentication System with OTP-Based Password Recovery

---

## 📌 Overview
**Secured-React-Form** is a full-stack authentication system built using **React (frontend)**, **Node.js (backend)**, and **MySQL (database)**.

The project focuses on implementing **real-world authentication and security logic**, including secure password storage, OTP-based password recovery, time-based OTP validation, and proper cleanup of sensitive data.

This project was built to deeply understand how modern authentication systems work beyond simple login/signup flows.

---

## 🚀 Features
- User Registration (Signup)
- Secure User Login
- Password Hashing using `bcryptjs`
- Forgot Password with OTP verification
- Time-based OTP expiry validation
- Hashed OTP storage (no plain-text OTPs)
- OTP invalidation after successful use
- Secure password reset workflow
- Error handling for invalid or unregistered emails
- Minimal UI with focus on backend logic

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router
- CSS

### Backend
- Node.js
- Express.js
- bcryptjs
- MySQL

### Database
- MySQL

---

## 🔄 Application Flow

### 1️⃣ Home Page
- Displays two options:
  - **Login**
  - **Signup**

---

### 2️⃣ User Signup
- User registers using:
  - First Name
  - Last Name
  - Email
  - Password
- Password is hashed using **bcryptjs** before being stored in the database
- On successful registration, the system confirms user creation

---

### 3️⃣ User Login
- Registered users can log in using their email and password
- Password comparison is performed using hashed values
- Only valid credentials allow access

---

### 4️⃣ Forgot Password Flow (Core Feature)

#### Step 1: Email Verification
- User clicks **Forgot Password**
- Enters email address
- If email is **not registered**, an error is returned
- If email **exists**, OTP generation logic is triggered

#### Step 2: OTP Generation & Storage
- A **4-digit OTP** is generated
- OTP is **hashed** before storing in the database
- OTP expiry timestamp is stored along with the hash

> Even in case of a database leak, only hashed OTP values are exposed, not real OTPs.

---

### 5️⃣ OTP Validation Logic
- User submits the OTP
- Backend:
  - Hashes the entered OTP
  - Compares it with the stored hashed OTP
  - Checks whether the **current server time is within the OTP expiry limit**
- If:
  - OTP is incorrect → request rejected
  - OTP is expired → request rejected
  - OTP is valid & within time → process continues

---

### 6️⃣ Password Reset
- User enters a new password
- New password is hashed using **bcryptjs**
- Database is updated with the new hashed password
- **OTP and OTP expiry fields are set to `NULL`** after successful reset
- Prevents OTP reuse and improves security
- User can now log in with the updated password

---

## 🗄 Database Design

### Users Table
- `userId`
- `firstName`
- `lastName`
- `email` (unique)
- `userPassword`
- `reset_otp` (nullable)
- `reset_otp_expires` (nullable)

Sensitive fields like OTP and expiry are cleared after successful password reset.

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/WorkingPiyush/Secured-React-Form.git
```
### 2. Install backend dependencies

```bash
cd server
npm install
```
### 3. Install frontend dependencies
```bash
cd client
npm install
```
### 4. Start backend server

```bash
npm start
```
### 5. Start frontend
```bash
npm run dev
```

## 🚧 Future Improvements

- `OTP request rate limiting`
- `Account lock after multiple failed OTP attempts`
- `JWT-based authentication`





## Environment Variables

To run this project, you will need to add the following environment variables to your .env file

`PORT=3000` \
`DB = DATABASE_NAME`\
`USER = USERNAME` \
`PASSWORD = PASSWORD`\
`SESSION_SEC = SESSION_SECRET` \
`SMTP_HOST = SMTP_HOST` \
`SMTP_HOST_ID = SMTP_HOST_ID` \
`SMTP_HOST_PASS = SMTP_HOST_PASS`


## Authors

- [@WorkingPiyush](https://github.com/WorkingPiyush/)

