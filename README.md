# 🔐 Secure Authentication System

A secure authentication system built with **Node.js**, **Express.js**, **MongoDB**, and **EJS** that demonstrates industry-standard authentication practices and common web security mechanisms.

Designed as a cybersecurity-focused project, this application implements secure user authentication using hashed passwords, session-based authentication, server-side validation, and additional security hardening techniques.

---

## ✨ Features

* 👤 User Registration
* 🔑 Secure User Login
* 🔒 Password Hashing using **bcrypt**
* 🍪 Session-Based Authentication with **express-session**
* 🗄️ MongoDB Session Store using **connect-mongo**
* 🛡️ Protected Routes with Authentication Middleware
* 🚪 Secure Logout
* ✅ Server-Side Input Validation using **express-validator**
* 🚦 Login Rate Limiting using **express-rate-limit**
* 🪖 HTTP Security Headers using **Helmet**
* 💬 Flash Messages for Better User Experience
* 📱 Time-based One-Time Password (TOTP) Two-Factor Authentication (2FA)
* 🎨 Responsive EJS Interface

---

## 🛠️ Tech Stack

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Frontend

* EJS
* HTML5
* CSS3

### Security

* bcrypt
* express-session
* connect-mongo
* express-validator
* express-rate-limit
* Helmet
* connect-flash
* Speakeasy
* QRCode

---

## 📂 Project Structure

```text
SecureAuthenticationSystem/
│
├── config/
│   ├── db.js
│   └── session.js
│
├── controllers/
│   └── authController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── rateLimiter.js
│
├── model/
│   └── userModel.js
│
├── public/
│   ├── css/
│   ├── images/
│   └── js/
│
├── routes/
│   └── authRoutes.js
│
│
├── validators/
│   └── authValidator.js
│
├── views/
│   ├── dashboard.ejs
│   ├── login.ejs
│   ├── register.ejs
│   ├── setup2fa.ejs
│   └── verify2fa.ejs
│
├── .env
├── index.js
├── package.json
└── README.md
```

---

## 🔄 Authentication Flow

```text
Register
    │
    ▼
Input Validation
    │
    ▼
Password Hashing (bcrypt)
    │
    ▼
Store User in MongoDB
    │
    ▼
Login
    │
    ▼
Password Verification
    │
    ▼
Session Creation
    │
    ▼
(Optional) 2FA Verification
    │
    ▼
Protected Dashboard
    │
    ▼
Logout
    │
    ▼
Session Destroyed
```

---

## 🛡️ Security Features

* Password hashing with **bcrypt**
* Session-based authentication
* MongoDB-backed session storage
* Protected routes
* Server-side input validation
* Login rate limiting
* Helmet security headers
* Flash messaging
* Session regeneration after authentication
* Two-Factor Authentication (TOTP)
* NoSQL injection mitigation through Mongoose and validated inputs

---

## 🚀 Installation

### Clone the repository

```bash
git clone https://github.com/MK-1407/Secure_Authentication_System.git
```

### Navigate to the project

```bash
cd Secure_Authentication_System
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string

SESSION_SECRET=your_session_secret

NODE_ENV=development
```

### Start MongoDB

Ensure MongoDB is running locally or provide a valid MongoDB Atlas connection string.

### Run the application

```bash
npm run dev
```

or

```bash
node index.js
```

---

## 📚 Future Improvements

* Email verification
* Password reset via email
* Remember Me functionality
* User profile management
* Account lockout after repeated failed logins
* Audit logging
* Admin dashboard
* OAuth (Google/GitHub)
* JWT-based API authentication

---

## 👨‍💻 Author

**Mayank**

GitHub: https://github.com/MK-1407

---

## 📄 License

This project is licensed under the MIT License.
