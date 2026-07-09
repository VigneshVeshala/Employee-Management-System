# Employee Management System

## Description

Employee Management System is a full-stack web application developed using React.js, Node.js, Express.js, and MongoDB. It allows users to securely log in and manage employee records with complete CRUD functionality.

---

## Features

- User Registration
- User Login with JWT Authentication
- Forgot Password
- Employee CRUD Operations
- Profile Management
- File Upload using Multer
- Responsive Dashboard

---

## Technologies Used

### Frontend
- React.js
- Material UI
- Redux Toolkit
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Multer
- BcryptJS

---

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm start
```

---

## API Endpoints

### Authentication

- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/forgot-password

### Employees

- GET /api/employees
- POST /api/employees
- PUT /api/employees/:id
- DELETE /api/employees/:id

### Profile

- GET /api/profile
- PUT /api/profile

---

## Author

Vignesh Veshala