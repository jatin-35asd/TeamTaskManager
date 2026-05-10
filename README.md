# TeamTaskManager

A full-stack Team Collaboration and Task Management Web Application built using React.js, Node.js, Express.js, and MySQL.

The application allows admins to create projects, assign members, manage tasks, and track project progress efficiently through a modern and responsive dashboard interface.

---

# 🚀 Live Demo

## Frontend Live URL
https://vibrant-celebration-production-036c.up.railway.app

## Backend API
https://teamtaskmanager-production-f8e9.up.railway.app

---

# 📌 Features

## Authentication & Authorization
- JWT-based Authentication
- Login & Signup System
- Protected Routes
- Role-Based Access Control

---

## Admin Features
- Create Projects
- Delete Projects
- Assign Members to Projects
- Create Tasks
- Assign Tasks to Members
- Set Task Priority
- Set Due Dates
- Monitor Project Progress
- Dashboard Analytics

---

## Member Features
- View Assigned Projects
- View Assigned Tasks
- Update Task Status
- Track Personal Workflow

---

## Task Management
- Todo
- In Progress
- Completed

### Priority Levels
- Low
- Medium
- High

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Hot Toast

---

## Backend
- Node.js
- Express.js
- JWT Authentication
- MySQL2
- bcrypt.js
- CORS Middleware

---

## Database
- MySQL

---

## Deployment
- Railway (Frontend)
- Railway (Backend)
- Railway MySQL Database

---

# 📂 Project Structure

```bash
TeamTaskManager/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── context/
│   └── api/
│
├── backend/
│   ├── src/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── models/
│
└── README.md
```

---

# ⚙️ Environment Variables

## Backend `.env`

```env
PORT=5001

MYSQL_HOST=
MYSQL_USER=
MYSQL_PASSWORD=
MYSQL_DATABASE=
MYSQL_PORT=

JWT_SECRET=

CLIENT_URL=
```

---

## Frontend `.env`

```env
VITE_API_URL=
```

---

# 🗄️ Database Schema

## Users Table
- id
- name
- email
- password
- role

## Projects Table
- id
- title
- description
- created_by

## Project Members Table
- project_id
- user_id

## Tasks Table
- title
- description
- status
- priority
- due_date
- project_id
- assigned_to
- created_by

---

# ▶️ Local Setup Instructions

## Clone Repository

```bash
git clone https://github.com/jatin-35asd/TeamTaskManager.git
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Backend Setup

```bash
cd backend
npm install
npm start
```

---

# 🔐 Authentication Flow

- User Signup/Login
- JWT Token Generation
- Token Stored in Local Storage
- Protected API Access using Middleware
- Role-Based Authorization

---

# 📈 Future Improvements

- Real-time Notifications
- Drag and Drop Kanban Board
- File Attachments
- Team Invitations
- Activity Logs
- Dark Mode
- Socket.IO Integration
- Email Notifications

---

# 🎯 Learning Outcomes

This project helped in gaining practical experience with:
- Full Stack Development
- REST API Development
- Authentication & Authorization
- Database Design
- Deployment & Hosting
- Production Debugging
- Frontend-Backend Integration

---

# 👨‍💻 Author

## Jatin Jangra

GitHub:
https://github.com/jatin-35asd

---

# 📄 License

This project is developed for learning, academic, and portfolio purposes.
