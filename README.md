# Quizy Learn 🎓

Quizy Learn is a full-stack MERN quiz application I built when I was first learning web development. Looking back, this project was my personal sandbox for figuring out how a React frontend actually talks to a Node/Express backend, how to handle user authentication with sessions, and how to structure MongoDB collections. 

It’s an older project of mine, so there are definitely some beginner quirks in the architecture (like defining the User model inside the database config file!), but it laid the foundation for the full-stack engineering I do today. I'm keeping it here as a milestone of my learning journey.

## 🚀 Features

*   **User Authentication:** Secure registration, login, and logout flows using `bcrypt` for password hashing and `express-session` for cookie-based session management.
*   **Custom Quiz Creation:** Authenticated users can generate their own quizzes, dynamically adding questions, multiple-choice options, and assigning correct answers.
*   **Quiz Explorer:** A search and filter interface to find quizzes by keyword, category (e.g., Python, JavaScript, C), difficulty level, or language.
*   **Interactive Gameplay:** Users can play through quizzes, track their selected answers, and receive a calculated final score upon submission.
*   **Responsive UI:** A clean, CSS-module-driven interface that works across desktop and mobile devices.

## 🛠️ Tech Stack

**Frontend**
*   **React.js** (Bootstrapped with Create React App)
*   **React Router DOM** for client-side navigation
*   **Axios** for handling HTTP requests and sending credentials
*   **Vanilla CSS / CSS Modules** for scoped component styling

**Backend**
*   **Node.js & Express.js** for the REST API
*   **MongoDB & Mongoose** for database schemas and queries
*   **express-session** for stateful authentication
*   **bcrypt** for security

## 📂 Project Structure

A quick look at how the code is organized:

```text
femina-2720-quizup/
├── backend/                  # Express server and API logic
│   ├── config/               # Database connection & User Schema
│   ├── middleware/           # Session-based auth protection
│   ├── models/               # Mongoose schemas (Quiz)
│   ├── routes/               # API endpoints (Auth, Quizzes)
│   └── server.js             # Entry point (runs on port 3001)
├── public/                   # Static assets
└── src/                      # React frontend
    ├── components/           # Reusable UI (Navbar)
    ├── pages/                # Main views (Home, Login, QuizPlay, etc.)
    └── App.js                # Route configuration (runs on port 3000)
```

## 💻 Getting Started

If you want to spin this up locally and see how it works under the hood, you'll need Node.js and MongoDB installed on your machine.

### 1. Clone the repository
```bash
git clone <repository-url>
cd femina-2720-quizup
```

### 2. Set up the Backend
Open a terminal and navigate to the root directory to install the backend dependencies.

```bash
npm install
```

Make sure your local MongoDB instance is running. By default, the app looks for `mongodb://localhost:27017/Thedata2`. Start the server:

```bash
cd backend
node server.js
```
*The backend should now be running on `http://localhost:3001`.*

### 3. Set up the Frontend
Open a new terminal tab, navigate back to the root directory, and start the React app.

```bash
npm start
```
*The frontend will start on `http://localhost:3000`.*

## 🧠 Lessons Learned

Since this was an early learning project, building it taught me a few critical things:
*   **Session Management:** I learned how to set up `express-session` with `httpOnly` cookies to keep users logged in securely without exposing tokens to the client side.
*   **State Management in React:** Handling complex state objects (like an array of question objects, each containing its own array of options) was a massive level-up for my React skills.
*   **CORS:** I spent a good amount of time debugging why my frontend couldn't talk to my backend, which taught me exactly how to configure CORS to accept credentials from specific origins.

---
*Created by Femina.*
