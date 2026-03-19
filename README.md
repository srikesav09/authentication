# 🔐 JWT Authentication System (Node.js + Express)

A simple and secure authentication system built using **Node.js, Express, JWT, bcrypt, and Cookies**.
This project demonstrates how modern web apps handle **user authentication and protected routes**.

---

## 🚀 Features

* 📝 User Signup
* 🔑 User Login
* 🔐 Password hashing using bcrypt
* 🎟️ JWT-based authentication
* 🍪 Secure cookie-based session handling
* 🔒 Protected Dashboard route
* 🚪 Logout functionality

---

## 🛠️ Tech Stack

* **Frontend:** HTML, CSS, JavaScript
* **Backend:** Node.js, Express
* **Authentication:** JWT (jsonwebtoken)
* **Security:** bcryptjs, cookie-parser

---

## 📁 Project Structure

```
auth-mini-project/
│
├── server.js
├── package.json
│
└── public/
    ├── signup.html
    ├── login.html
    ├── dashboard.html
    └── style.css
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/srikesav09/auth-mini-project.git
cd auth-mini-project
```

### 2. Install dependencies

```
npm install
```

### 3. Run the server

```
node server.js
```

### 4. Open in browser

```
http://localhost:3000
```

---

## 🔄 How It Works

1. **Signup**

   * User enters email & password
   * Password is hashed using bcrypt
   * Stored in memory (temporary storage)

2. **Login**

   * Password is compared using bcrypt
   * JWT token is generated
   * Token is stored in **HTTP-only cookie**

3. **Authentication**

   * Browser automatically sends cookie
   * Server verifies JWT using middleware
   * Access granted to protected routes

4. **Dashboard**

   * Only accessible with valid token

5. **Logout**

   * Cookie is cleared
   * User is logged out

---

## 🔐 Security Features

* Password hashing (bcrypt)
* HTTP-only cookies (prevents XSS)
* JWT token expiration
* Protected routes with middleware

---

## ⚠️ Limitations

* ❌ Uses in-memory storage (data lost on server restart)
* ❌ No database (MongoDB recommended for production)
* ❌ Basic validation only

---

## 🚀 Future Improvements

* Add MongoDB for persistent storage
* Implement refresh tokens
* Add role-based authentication (admin/user)
* Use HTTPS and secure cookies
* Input validation and error handling
* Deploy to cloud (Render / Vercel)

---

## 💡 Learning Outcome

This project helps understand:

* Authentication flow in web apps
* JWT token creation and verification
* Password hashing and security basics
* Middleware usage in Express
* Cookie-based authentication

---

## 🧠 Author

**SRIKESAV M**
GitHub: https://github.com/srikesav09

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!

---
