# 🔐 MERN Authentication Application

A secure and responsive **Full-Stack Authentication System** built using the **MERN Stack**. This application allows users to register, log in, and access a protected dashboard using **JWT (JSON Web Token)** authentication and **bcrypt** password hashing.

---

## 📌 Features

- 👤 User Registration
- 🔑 User Login
- 🔒 Password Encryption using bcrypt
- 🛡️ JWT-based Authentication
- 📋 Protected Dashboard
- 🚪 User Logout
- 💾 MongoDB Atlas Integration
- ⚡ RESTful API with Express.js
- 📱 Responsive React Frontend

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Authentication & Security
- JWT (JSON Web Token)
- bcryptjs
- dotenv
- CORS

---

## 📂 Project Structure

```text
mern-auth/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Register.js
│   │   │   ├── Login.js
│   │   │   └── Dashboard.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

---

## 🚀 Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/kalamkuntladeepthi/mern-auth.git
```

### 2️⃣ Navigate to the Project

```bash
cd mern-auth
```

### 3️⃣ Install Backend Dependencies

```bash
cd backend
npm install
```

### 4️⃣ Configure Environment Variables

Create a `.env` file inside the **backend** folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5️⃣ Start the Backend

```bash
npm run dev
```

### 6️⃣ Start the Frontend

Open another terminal.

```bash
cd frontend
npm install
npm start
```

The application will run at:

```text
Frontend : http://localhost:3000
Backend  : http://localhost:5000
```

---

## 📖 Application Workflow

1. User registers with Name, Email, and Password.
2. Password is securely hashed using **bcrypt**.
3. User data is stored in **MongoDB Atlas**.
4. User logs in using registered credentials.
5. Backend verifies credentials and generates a **JWT token**.
6. User is redirected to the protected Dashboard.
7. Logout clears the session from local storage.

---

## 🔒 Security Features

- Password hashing using bcrypt
- JWT-based Authentication
- Environment variables for sensitive information
- MongoDB Atlas cloud database
- Secure REST APIs

---

## 📸 Screenshots

You can add screenshots of:

- Register Page
- Login Page
- Dashboard
- MongoDB Atlas Database

---

## 🔮 Future Enhancements

- Forgot Password
- Reset Password via Email
- Email Verification
- Profile Update
- Dark Mode
- Responsive UI using Tailwind CSS
- Deploy using Vercel and Render

---

## 👩‍💻 Author

**Deepthi**

- GitHub: https://github.com/kalamkuntladeepthi

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.