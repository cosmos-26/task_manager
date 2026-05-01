# Team Task Manager API

A backend API for managing tasks with authentication, built using Node.js, Express, MongoDB, and JWT.

---

## Features

* User authentication (signup and login)
* JWT-based authorization
* Create, update, and delete tasks
* Task dashboard (total, completed, pending)
* Secure password hashing using bcrypt
* RESTful API design

---

## Tech Stack

* Backend: Node.js, Express.js
* Database: MongoDB (Mongoose)
* Authentication: JSON Web Token (JWT), bcrypt
* Testing: Thunder Client / Postman
* Deployment: Railway

---

## Project Structure

```
team-task-manager/
│── config/
│   └── db.js
│
│── middleware/
│   └── auth.js
│
│── models/
│   ├── User.js
│   ├── Task.js
│   └── Project.js
│
│── routes/
│   ├── auth.js
│   ├── task.js
│   └── project.js
│
│── .env
│── server.js
│── package.json
```

---

## Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/cosmos-26/task_manager.git
cd task_manager/team-task-manager
```

### 2. Install dependencies

```
npm install
```

### 3. Create a `.env` file

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

### 4. Run the server

```
npm run dev
```

Server will run on:

```
http://localhost:5000
```

---

## API Endpoints

### Authentication Routes

| Method | Endpoint         | Description   |
| ------ | ---------------- | ------------- |
| POST   | /api/auth/signup | Register user |
| POST   | /api/auth/login  | Login user    |

---

### Task Routes (Protected)

| Method | Endpoint             | Description     |
| ------ | -------------------- | --------------- |
| POST   | /api/tasks           | Create task     |
| GET    | /api/tasks           | Get all tasks   |
| GET    | /api/tasks/dashboard | Task statistics |
| PUT    | /api/tasks/:id       | Update task     |
| DELETE | /api/tasks/:id       | Delete task     |

---

## Authorization

Add token in request headers:

```
Authorization: Bearer <your_token>
```

---

## Deployment

Deployed using Railway.

Steps:

1. Connect GitHub repository to Railway
2. Add environment variables:

   * MONGO_URI
   * JWT_SECRET
3. Deploy

---

## Future Improvements

* Role-based access control
* Task deadlines and reminders
* Advanced analytics dashboard
* Input validation (Joi or Zod)
* Docker support


