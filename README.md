# 📝 Quiz Builder - Full-Stack Application

A modern **full-stack web application** that allows users to create, manage, and view quizzes.
This project demonstrates a clean separation between a **React frontend** and a **Node.js / Express backend**, connected via a REST API and managed using **Prisma ORM**.

---

## 🏗 Project Architecture

The project is structured as a **monorepo** for easier development and maintenance:

```
quiz-builder/
├── frontend/   # React application (Vite + TypeScript)
└── backend/    # Node.js server (Express + TypeScript + Prisma)
```

---

## 🚀 Tech Stack

### Frontend

- **React 18**
- **TypeScript**
- **Vite** - build tool
- **Axios** - API requests
- **iziToast** - user notifications
- **CSS Modules** - scoped styling

### Backend

- **Node.js**
- **Express**
- **TypeScript**
- **Prisma ORM** - database management
- **SQLite** - local database
- **ts-node-dev** - development server

---

## 🛠 Installation & Setup

### 1️⃣ Clone the Project

```bash
git clone <[https://github.com/liudmyla21-belikova/quiz-builder.git]>
cd quiz-builder
```

---

### 2️⃣ Backend Configuration

Navigate to the backend folder and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file in the **backend** directory:

```env
PORT=5000
DATABASE_URL="file:./prisma/dev.db"
```

Initialize the database:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

Start the backend server:

```bash
npm run dev
```

---

### 3️⃣ Frontend Configuration

Open a new terminal window, navigate to the frontend folder, and install dependencies:

```bash
cd frontend
npm install
```

Create a `.env` file in the **frontend** directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend development server:

```bash
npm run dev
```

---

## 📋 Features

- **Dashboard** - View all available quizzes fetched from the database
- **Quiz Creator** - Dynamic form to add quiz titles, questions, and multiple answer options
- **Validation** - Real-time feedback for successful or failed API requests
- **Database Viewer** - Prisma Studio integration for easy data inspection

---

## ⚙️ API Endpoints

| Method | Endpoint       | Description                             |
| ------ | -------------- | --------------------------------------- |
| GET    | `/quizzes`     | Fetch all quizzes with their questions  |
| POST   | `/quizzes`     | Create a new quiz with nested questions |
| GET    | `/quizzes/:id` | Get details for a specific quiz         |
| DELETE | `/quizzes/:id` | Delete a quiz by its ID                 |

---

## 🔍 Database Management

To view and manage database data visually, run the following command inside the **backend** directory:

```bash
npx prisma studio
```

Prisma Studio will open at:
👉 **[http://localhost:5555](http://localhost:5555)**

---

## 📌 Notes

- This project is intended for learning and demonstration purposes.
- SQLite is used for simplicity, but Prisma allows easy migration to PostgreSQL or MySQL.

---
