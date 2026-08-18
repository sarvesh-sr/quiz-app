# Quiz App

A full-stack quiz platform where administrators can create quizzes and participants can attempt them, with automatic result evaluation.

The application provides authentication, role-based access control, quiz management, and performance tracking.

---

## Features

### Authentication

- User registration and login
- JWT-based authentication
- Protected API routes
- Role-based access control (Admin / Participant)

### Admin Features

- Create quizzes
- Add multiple questions
- Add multiple answer options
- Mark correct answers
- Manage quizzes

### Participant Features

- View available quizzes
- Attempt quizzes
- Submit answers
- Get automatically evaluated results
- View previous attempts

---

# Tech Stack

## Frontend

- React
- Vite
- React Router
- JavaScript
- CSS

## Backend

- Node.js
- Express.js
- MySQL
- JWT Authentication

---

# Project Structure

```text
quiz-app/
│
├── backend/
│   │
│   ├── src/
│   │   │
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── quizController.js
│   │   │   └── attemptController.js
│   │   │
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── userModel.js
│   │   │   ├── quizModel.js
│   │   │   └── attemptModel.js
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── quizRoutes.js
│   │   │   └── attemptRoutes.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env
│
├── frontend/
│   │
│   ├── src/
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── QuizCard.jsx
│   │   │   └── Question.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Quiz.jsx
│   │   │   ├── Result.jsx
│   │   │   └── Admin.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# Database Design

The application uses a relational MySQL database.

## Entity Relationship

```text
users
  |
  |
  └── quizzes
          |
          |
          └── questions
                  |
                  |
                  └── options


users
  |
  |
  └── quiz_attempts
            |
            |
            └── answers
```

---

## Database Tables

### users

Stores participant and administrator accounts.

Columns:

- id
- name
- email
- password_hash
- is_admin
- created_at

### quizzes

Stores quizzes created by administrators.

Columns:

- id
- title
- description
- created_by
- created_at

### questions

Stores quiz questions.

Columns:

- id
- quiz_id
- question_text

### options

Stores answer choices.

Columns:

- id
- question_id
- option_text
- is_correct

### quiz_attempts

Stores user quiz attempts.

Columns:

- id
- quiz_id
- user_id
- score
- started_at
- completed_at

### answers

Stores submitted answers.

Columns:

- id
- attempt_id
- question_id
- selected_option_id

---

# Running the Project

## Prerequisites

Install:

- Node.js
- MySQL

---

# Backend Setup

Navigate to backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=quiz_app

JWT_SECRET=your_secret_key
```

Start backend:

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

# Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# API Endpoints

## Authentication

### Register User

```text
POST /api/auth/register
```

### Login

```text
POST /api/auth/login
```

### Get Current User

```text
GET /api/auth/me
```

---

## Quiz APIs

### Get All Quizzes

```text
GET /api/quizzes
```

### Get Quiz By ID

```text
GET /api/quizzes/:id
```

### Create Quiz (Admin)

```text
POST /api/quizzes
```

### Update Quiz (Admin)

```text
PUT /api/quizzes/:id
```

### Delete Quiz (Admin)

```text
DELETE /api/quizzes/:id
```

---

## Attempt APIs

### Start Quiz Attempt

```text
POST /api/attempts/quiz/:quizId
```

### Submit Answers

```text
POST /api/attempts/:attemptId/submit
```

### Get Attempt Result

```text
GET /api/attempts/:attemptId
```

### Get User Results

```text
GET /api/attempts/user/:userId
```

---

# Authentication Flow

```text
User Login
     |
     ↓
Backend validates credentials
     |
     ↓
JWT token generated
     |
     ↓
Frontend stores token
     |
     ↓
Token sent with protected requests
     |
     ↓
Middleware verifies identity and permissions
```

---

# Application Flow

```text
Admin
 |
 └── Create Quiz
        |
        └── Questions
              |
              └── Options


Participant
 |
 └── Select Quiz
        |
        └── Start Attempt
              |
              └── Submit Answers
                    |
                    └── Backend Evaluation
                          |
                          └── Result
```

---

# Future Improvements

- Improve UI/UX
- Add quiz categories
- Add timers
- Add leaderboard
- Add pagination
- Add automated testing
- Add caching using Redis
- Deploy frontend and backend
