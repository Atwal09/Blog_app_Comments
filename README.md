# ✦ AbhayBlog — Full-Stack MERN Blog Application

A modern, full-featured blog application built with the **MERN stack** (MongoDB, Express, React, Node.js). Features include user authentication with email OTP verification, blog post CRUD, comments, likes/dislikes, an admin dashboard, and a dark/light theme toggle.

---

## 📸 Features

- 🔐 **User Authentication** — Register, Login, Forgot Password (with real email OTP)
- 📧 **Email OTP Verification** — 4-digit OTP sent via Gmail (Nodemailer)
- 📝 **Blog Posts** — Create, Read, Edit, Delete (only by the author)
- 💬 **Comments** — Add and delete comments on posts
- 👍👎 **Like / Dislike** — React to posts
- 🛡️ **Admin Dashboard** — Manage all users, posts, and comments + promote users to admin
- 🌗 **Dark / Light Mode** — Toggle with persistence (saved in localStorage)
- 📱 **Responsive Design** — Works on desktop, tablet, and mobile

---

## 🧰 Tech Stack

| Layer     | Technology                                  |
|-----------|---------------------------------------------|
| Frontend  | React 19, Vite, React Router, Axios         |
| Backend   | Node.js, Express 5                          |
| Database  | MongoDB (local via MongoDB Compass/Atlas)   |
| Auth      | JWT (JSON Web Tokens), bcryptjs             |
| Email     | Nodemailer (Gmail SMTP)                     |
| Styling   | Vanilla CSS with CSS Variables (Glassmorphism) |

---

## 📁 Project Structure

```
AbhayBlog/
├── client/                 # React Frontend (Vite)
│   ├── src/
│   │   ├── api/            # Axios API config
│   │   ├── components/     # Navbar, PostCard, ProtectedRoute, AdminRoute
│   │   ├── context/        # AuthContext, ThemeContext
│   │   ├── pages/          # Home, Login, Register, ForgotPassword, PostDetail, etc.
│   │   ├── App.jsx         # Main app with routes
│   │   ├── App.css         # All styles (dark/light mode)
│   │   └── main.jsx        # Entry point
│   └── package.json
│
├── server/                 # Express Backend
│   ├── config/             # Database connection
│   ├── middleware/          # Auth & Admin middleware
│   ├── models/             # User, Post, Comment schemas
│   ├── routes/             # auth, posts, comments, admin routes
│   ├── utils/              # Mailer utility (Nodemailer)
│   ├── server.js           # Entry point
│   ├── .env                # Environment variables (NOT pushed to GitHub)
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started (Step-by-Step)

Follow these steps **in order**. This guide assumes you are a complete beginner.

### Prerequisites — What You Need Installed

Before starting, make sure you have these installed on your computer:

| Software   | Download Link                          | How to Check          |
|------------|----------------------------------------|-----------------------|
| **Node.js** (v18+) | https://nodejs.org/             | Run `node -v` in terminal |
| **MongoDB** | https://www.mongodb.com/try/download/community | Run `mongod --version` |
| **Git**     | https://git-scm.com/downloads         | Run `git --version`   |

> 💡 **Tip:** Download the **LTS (Long Term Support)** version of Node.js. For MongoDB, install **MongoDB Community Server** and make sure the MongoDB service is running.

---

### Step 1: Clone the Repository

Open a terminal (Command Prompt, PowerShell, or Git Bash) and run:

```bash
git clone https://github.com/Atwal09/Blog_app_Comments.git
```

Then go into the project folder:

```bash
cd Blog_app_Comments
```

---

### Step 2: Set Up the Backend (Server)

#### 2.1 — Go to the server folder

```bash
cd server
```

#### 2.2 — Install backend dependencies

This will download all the Node.js packages the server needs:

```bash
npm install
```

This installs the following packages:
| Package        | Purpose                                      |
|----------------|----------------------------------------------|
| `express`      | Web framework for building the API           |
| `mongoose`     | MongoDB object modeling (connects to database)|
| `bcryptjs`     | Hashing passwords securely                   |
| `jsonwebtoken` | Creating and verifying JWT auth tokens       |
| `cors`         | Allowing frontend to talk to backend         |
| `dotenv`       | Loading environment variables from `.env`    |
| `nodemailer`   | Sending OTP emails via Gmail                 |

#### 2.3 — Create the `.env` file

The `.env` file holds your secret configuration. It is **NOT** included in the GitHub repo for security reasons. You need to create it yourself.

Create a new file called `.env` inside the `server/` folder:

```
server/.env
```

And paste this content into it:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/abhayblog
JWT_SECRET=your_secret_key_here_change_this
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=your_gmail_app_password
```

**Explanation of each variable:**

| Variable      | What to Put                                           |
|---------------|-------------------------------------------------------|
| `PORT`        | `5000` (the port the server runs on)                  |
| `MONGO_URI`   | Your MongoDB connection string. Use `mongodb://localhost:27017/abhayblog` for local MongoDB |
| `JWT_SECRET`  | Any random secret string (e.g., `my_super_secret_2026`). Used to sign auth tokens |
| `EMAIL_USER`  | Your Gmail address (e.g., `yourname@gmail.com`)       |
| `EMAIL_PASS`  | A Gmail **App Password** (NOT your regular password). See below ⬇️ |

#### 2.4 — How to Get a Gmail App Password

To send real OTP emails, you need a Gmail App Password:

1. Go to your Google Account → https://myaccount.google.com/security
2. Make sure **2-Step Verification** is **turned ON**
3. Go to https://myaccount.google.com/apppasswords
4. Select app: **Mail**, Select device: **Windows** (or Other)
5. Click **Generate**
6. Google will show you a **16-character password** (e.g., `abcd efgh ijkl mnop`)
7. Copy it and paste it as `EMAIL_PASS` in your `.env` file (remove the spaces)

Example:
```env
EMAIL_USER=abhay@gmail.com
EMAIL_PASS=abcdefghijklmnop
```

#### 2.5 — Start MongoDB

Make sure MongoDB is running on your computer:

- **Windows:** Open Services app → find **MongoDB Server** → make sure it says "Running"
- **Or** open a terminal and run:
  ```bash
  mongod
  ```

#### 2.6 — Start the backend server

```bash
node server.js
```

You should see:
```
MongoDB Connected: localhost
Admin user already exists (or "Admin user seeded")
Server running on http://localhost:5000
📧 Email service connected
```

✅ **Backend is running!** Keep this terminal open.

---

### Step 3: Set Up the Frontend (Client)

#### 3.1 — Open a NEW terminal window

> ⚠️ **Important:** Don't close the server terminal! Open a **second/new** terminal window.

#### 3.2 — Go to the client folder

```bash
cd Blog_app_Comments/client
```

(Or if you're in the project root: `cd client`)

#### 3.3 — Install frontend dependencies

```bash
npm install
```

This installs:
| Package            | Purpose                                  |
|--------------------|------------------------------------------|
| `react`            | UI library for building the interface    |
| `react-dom`        | Rendering React to the browser           |
| `react-router-dom` | Page navigation and routing              |
| `axios`            | Making HTTP requests to the backend API  |
| `react-icons`      | Icon library                             |
| `vite`             | Fast development server and build tool   |

#### 3.4 — Start the frontend

```bash
npm run dev
```

You should see:
```
VITE v8.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
```

✅ **Frontend is running!** Open your browser and go to **http://localhost:5173/**

---

### Step 4: Using the App

#### 🏠 Home Page
- Browse all blog posts
- Search posts by title
- Toggle between dark/light mode using the 🌙/☀️ button in the navbar

#### 📝 Register
1. Click **Register** in the navbar
2. Fill in your name, email, password
3. A **4-digit OTP** will be sent to your email
4. Enter the OTP to verify and create your account

#### 🔑 Login
- Use your registered email and password
- Admin login: email = `admin`, password = `123456`

#### ✍️ Create a Post
1. Log in to your account
2. Click **+ New Post** in the navbar
3. Enter a title and content, then submit

#### 🔒 Forgot Password
1. Click **Forgot Password?** on the login page
2. Enter your email → receive a 4-digit OTP
3. Enter the OTP → set a new password

#### 🛡️ Admin Dashboard (login as admin)
- View stats: total users, posts, comments
- **Overview tab**: See recent activity
- **Users tab**: Delete users or **Make Admin / Revoke Admin**
- **Posts tab**: Delete any post
- **Comments tab**: Delete any comment

---

## 🔧 Common Issues & Fixes

### ❌ "MongoDB connection failed"
- Make sure MongoDB is installed and the service is running
- Check that `MONGO_URI` in `.env` is correct

### ❌ "Email service error: Invalid login"
- Make sure you're using a **Gmail App Password**, not your regular Gmail password
- Make sure **2-Step Verification** is enabled on your Google account
- Double-check there are no extra spaces in `EMAIL_PASS`

### ❌ "Server error" when registering
- This usually means the email couldn't be sent
- If email is not configured, the OTP will be printed in the **server terminal** as a fallback
- Look for: `[DEV] Registration OTP for email@example.com: 1234`

### ❌ Frontend shows blank page
- Make sure the backend server is running on port 5000
- Make sure MongoDB is running
- Check the browser console (F12) for errors

---

## 📜 API Endpoints Reference

### Auth Routes (`/api/auth`)
| Method | Endpoint              | Description                       |
|--------|-----------------------|-----------------------------------|
| POST   | `/register`           | Register + send OTP email         |
| POST   | `/verify-register`    | Verify OTP to complete signup     |
| POST   | `/resend-otp`         | Resend registration OTP           |
| POST   | `/login`              | Login with email & password       |
| POST   | `/forgot-password`    | Send password reset OTP           |
| POST   | `/verify-reset-otp`   | Verify reset OTP                  |
| POST   | `/reset-password/:token` | Set new password               |
| GET    | `/me`                 | Get current user (requires auth)  |

### Post Routes (`/api/posts`)
| Method | Endpoint              | Description                       |
|--------|-----------------------|-----------------------------------|
| GET    | `/`                   | Get all posts                     |
| GET    | `/:id`                | Get single post                   |
| POST   | `/`                   | Create post (auth required)       |
| PUT    | `/:id`                | Edit post (author only)           |
| DELETE | `/:id`                | Delete post (author only)         |
| PUT    | `/:id/like`           | Like a post                       |
| PUT    | `/:id/dislike`        | Dislike a post                    |

### Comment Routes (`/api/posts/:postId/comments` or `/api/comments`)
| Method | Endpoint                       | Description              |
|--------|--------------------------------|--------------------------|
| GET    | `/api/posts/:postId/comments`  | Get comments for a post  |
| POST   | `/api/posts/:postId/comments`  | Add comment              |
| DELETE | `/api/comments/:id`            | Delete comment           |

### Admin Routes (`/api/admin`) — requires admin role
| Method | Endpoint              | Description                       |
|--------|-----------------------|-----------------------------------|
| GET    | `/stats`              | Get dashboard stats               |
| GET    | `/users`              | Get all users                     |
| PATCH  | `/users/:id/role`     | Toggle user role (admin/user)     |
| DELETE | `/users/:id`          | Delete user + their data          |
| GET    | `/posts`              | Get all posts                     |
| DELETE | `/posts/:id`          | Delete any post                   |
| GET    | `/comments`           | Get all comments                  |
| DELETE | `/comments/:id`       | Delete any comment                |

---

## 🤝 Default Admin Credentials

| Field    | Value    |
|----------|----------|
| Email    | `admin`  |
| Password | `123456` |

> ⚠️ Change these in production by editing `server.js` → `seedAdmin()` function.

---

## 📄 License

This project is open source and available under the [ISC License](https://opensource.org/licenses/ISC).

---

**Made with ❤️ by Abhay**
