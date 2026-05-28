<div align="center">
  <img src="frontend/src/assets/hero.png" alt="QuizSpark Logo" width="120" style="border-radius: 20px" />
  <h1>🧠 QuizSpark</h1>
  <p>A modern, role-based quiz platform built with <strong>Spring Boot</strong> and <strong>React</strong>.</p>

  <p>
    <a href="https://spring.io/projects/spring-boot"><img src="https://img.shields.io/badge/Backend-Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot" /></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" /></a>
    <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Bundler-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" /></a>
  </p>
</div>

---

## ✨ Features

### 🎓 For Students
* **Student Dashboard:** A visual grid of available quizzes fetched dynamically.
* **Frictionless Experience:** Browse, click, and immediately take a quiz without complicated setup.
* **Timed Quizzes:** A 30-second countdown ring timer per question with visual urgency cues (amber/red pulsing).
* **Instant Grading:** Submit your answers and receive an immediate score breakdown (accuracy, time spent, correct/wrong count).

### 🛡️ For Administrators
* **Full CRUD Management:** Create new quizzes, add questions to the question bank, and manage existing content.
* **Category Filtering:** Organize questions by category and difficulty for targeted quiz generation.
* **Dynamic Quiz Creation:** Automatically generate quizzes by selecting a category and the desired number of questions.

### 🎨 Premium UI/UX
* **Modern Design:** Built with custom Vanilla CSS featuring glassmorphism, fluid micro-animations, and vibrant gradients.
* **Responsive Layout:** Works flawlessly across desktop, tablet, and mobile devices.
* **Role-Based Routing:** Protected routes and a dynamic navbar that adapts to the current user's role.

---

## 🚀 Tech Stack

### Backend
- **Java 17+**
- **Spring Boot 3.x** (REST API)
- **Spring Data JPA** (Database ORM)
- **PostgreSQL / MySQL** (Database)

### Frontend
- **React 18** (UI Library)
- **Vite** (Build Tool)
- **React Router** (Routing & Route Guards)
- **Lucide React** (Icons)
- **React Hot Toast** (Notifications)
- **Vanilla CSS** (Custom Design System)

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+)
- [Java Development Kit (JDK)](https://adoptium.net/) (v17+)
- [Maven](https://maven.apache.org/)

### 1. Running the Backend (Spring Boot)
Open a terminal and navigate to the backend directory:
```bash
cd quizapp
```
Run the application:
```bash
mvn spring-boot:run
```
The API will start on `http://localhost:8080`.

### 2. Running the Frontend (React/Vite)
Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```
Install the dependencies:
```bash
npm install
```
Start the development server:
```bash
npm run dev
```
Open your browser and navigate to the local URL provided by Vite (usually `http://localhost:5173`).

---

## 📸 Screenshots

*(You can add screenshots of your Student Dashboard, Play Quiz screen, and Admin Panel here by uploading them to your GitHub repository and linking them!)*

---

<div align="center">
  Built with ❤️ using Spring Boot & React
</div>
