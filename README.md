# 🚀 MERN Stack Authentication & To-Do Dashboard (MySQL)

## 📌 Project Overview

This project is a full-stack MERN application built using **React, Node.js, Express, and MySQL**. It implements a secure authentication system and a dashboard where users can manage their personal tasks with full CRUD operations.

Each user can securely log in and manage their own to-do items with real-time updates and statistics.

---

## ✨ Features

### 🔐 Authentication

* User Registration (hashed passwords)
* User Login (JWT-based authentication)
* Protected Routes (only logged-in users can access dashboard)
* Logout functionality

### 📋 Task Management (CRUD)

* Add new tasks
* View all user-specific tasks
* Update task status (Active, Pending, Completed)
* Delete tasks

### 📊 Dashboard

* Total tasks count
* Active tasks count
* Pending tasks count
* Completed tasks count

---

## 🛠️ Tech Stack

### Frontend:

* React.js
* Axios
* CSS (Glassmorphism UI + Animations)

### Backend:

* Node.js
* Express.js
* MySQL (mysql2)
* JWT Authentication
* bcryptjs

---

## ⚙️ Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Create `.env` file:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mern_auth_db
JWT_SECRET=your_secret_key
```

---

## 💻 Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## 🗄️ Database Setup

```bash
mysql -u root -p < database.sql
```

---

## 🔗 API Endpoints

### 🔐 Authentication

* POST `/api/auth/register`
* POST `/api/auth/login`

### 📋 Tasks

* GET `/api/items`
* POST `/api/items`
* PUT `/api/items/:id`
* DELETE `/api/items/:id`

### 📊 Stats

* GET `/api/stats`

---

## 📸 Screenshots

### 🔐 Login Page

![Login]<img width="1920" height="1080" alt="Screenshot (139)" src="https://github.com/user-attachments/assets/6cefa438-3328-4220-89af-2df4ea806d7f" />


### 📝 Register Page

![Register] <img width="1920" height="1080" alt="Screenshot (141)" src="https://github.com/user-attachments/assets/9d78be0c-0ddf-4f19-ae38-99be2973aeec" />


### 📊 Dashboard

![Dashboard]<img width="1920" height="1080" alt="Screenshot (142)" src="https://github.com/user-attachments/assets/a944c682-8129-4857-a041-da728149dbab" />



### 📦 CRUD Operations

![CRUD] -Add = <img width="1920" height="1080" alt="Screenshot (144)" src="https://github.com/user-attachments/assets/aa27d5c3-3f2a-4dcf-b708-79c20b51e41e" />
        -Read = <img width="1920" height="1080" alt="Screenshot (145)" src="https://github.com/user-attachments/assets/260c2547-0856-428e-8bde-72cec6cac204" />
        -Update = <img width="1920" height="1080" alt="Screenshot (146)" src="https://github.com/user-attachments/assets/758a5e82-4077-4670-942e-469126b827d3" />
        -Delete = <img width="1920" height="1080" alt="Screenshot (147)" src="https://github.com/user-attachments/assets/5cdb58b0-b187-4e15-8431-4d9ce8a7b77a" />


### 🗄️ MySQL Database

![Database]<img width="1920" height="1080" alt="Screenshot (148)" src="https://github.com/user-attachments/assets/e3f3c437-e9ee-4ce9-9e95-22dccfa74da7" />


---

## 📂 Project Structure

```
mern-mysql-auth-crud/
├── backend/
├── frontend/
├── database.sql
├── screenshots/
└── README.md
```

---

## 🔒 Security Features

* Password hashing using bcrypt
* JWT token authentication
* Protected API routes
* Parameterized SQL queries (prevents SQL injection)

---

## 🚀 How It Works

1. User registers and logs in
2. JWT token is generated and stored
3. User accesses dashboard
4. Tasks are created, updated, deleted
5. Data is stored in MySQL and linked to user

---

## 👨‍💻 Author

**C G Balasubramanyam Singh**

* GitHub: https://github.com/Subbu197328
* LinkedIn: https://www.linkedin.com/in/c-g-balasubramanyam-singh-443417215/

---

## 📌 Notes

* `.env` file is not included for security reasons
* Make sure MySQL server is running before backend
* Use Postman to test APIs if needed

---

## 🏁 Conclusion

This project demonstrates a complete full-stack workflow including authentication, database integration, API development, and frontend UI design.

It reflects real-world application architecture and best practices in MERN stack development.
