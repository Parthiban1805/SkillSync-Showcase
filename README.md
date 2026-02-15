# SkillSync - Code Showcase Repository

![Project Status](https://img.shields.io/badge/Status-Showcase%20Mode-blue)
![Tech Stack](https://img.shields.io/badge/Stack-MERN%20%2B%20Python%20%2B%20React-green)

Welcome to the **SkillSync Code Showcase**. This repository is a curated extract from a private production system, designed to demonstrate architectural patterns, coding standards, and engineering practices for technical review.

> **Note:** Business logic and sensitive algorithms have been replaced with mocks or simplified implementations to protect Intellectual Property. The architecture and code structure remain faithful to the original production system.

## 🏗 Architecture Overview

The system follows a Microservices-inspired architecture, separating concerns into distinct reliable layers:

1.  **Client (Frontend)**: React.js application with a modern, component-based UI.
2.  **Server (Backend)**: Node.js/Express REST API handling user management, authentication, and orchestration.
3.  **AI Service**: Python/FastAPI microservice for intelligent problem generation (Mocked for showcase).
4.  **Code Visualizer**: A specialized microservice for interactive code execution and step-by-execution tracing.

### Directory Structure

```
SkillSync-Showcase/
├── client/                 # React Frontend (Main App)
├── server/                 # Node.js Backend (Auth & Users)
├── ai_service/             # Python AI Microservice
└── code_visualizer/        # Interactive Code Tracer
    ├── client/             # Standalone React Visualizer UI
    └── server/             # Node.js + Python Tracing Engine
```

## 🛠 Tech Stack

-   **Frontend**: React (Vite), Tailwind CSS, Context API, Axios, Monaco Editor.
-   **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT Authentication.
-   **AI & Tools**: Python (FastAPI), Python (AST/Tracing), ESLint, Prettier.

## 🚀 Key Features Demonstrated

### 1. Robust Authentication & Security
-   **JWT-based Auth**: Secure HTTP-only cookie implementation.
-   **Role-Based Access Control (RBAC)**: Middleware for protecting routes based on user roles.

### 2. Complex System Integration (Code Visualizer)
-   **Interactive Tracing**: The `code_visualizer` service demonstrates how to build a complex educational tool.
-   **Python Tracer**: A custom Python script (`visualizer_tracer.py`) uses `sys.settrace` to capture line-by-line execution state (variables, call stack) without external heavy deputies like Docker (optimized for this showcase).
-   **React-Monaco Integration**: Seamless integration of a code editor with a visual step-through debugger UI.

### 3. Scalable AI Integration
-   The AI microservice demonstrates how heavy computational tasks are offloaded.
-   *Note: The actual LLM calls are mocked in `app/core/problem_agent.py` for this showcase.*

## 🏁 Getting Started (Local Setup)

To run this showcase locally:

### Prerequisites
-   Node.js (v18+)
-   Python (v3.9+)
-   MongoDB (Running locally or via URI)

### 1. Main Application
```bash
# Backend
cd server
npm install
npm run dev

# Frontend
cd client
npm install
npm run dev
```

### 2. Code Visualizer Service
```bash
# Server
cd code_visualizer/server
npm install
# Ensure 'python' is in your PATH
node server.js

# Client
cd code_visualizer/client
npm install
npm run dev
```

### 3. AI Service
```bash
cd ai_service
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
