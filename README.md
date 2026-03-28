## Screenshots

### Register
![Register](./screenshots/Registration%20page.png)

### Login
![Login](./screenshots/Login%20page.png)

### Dashboard
![Dashboard](./screenshots/Dashboard%20with%20task.png)
# Backend Developer (Intern) Assignment - MySQL Version

This project is a simple full-stack task management application built for a Backend Developer Intern assignment.

## Tech Stack
- **Backend:** Node.js, Express.js, MySQL, JWT, bcryptjs
- **Frontend:** React.js
- **Documentation:** Postman collection

## Features
### Backend
- User registration and login with hashed passwords
- JWT-based authentication
- Role-based access support (`user` and `admin`)
- CRUD APIs for tasks
- API versioning using `/api/v1`
- Validation and structured error handling
- MySQL relational schema with foreign key constraints

### Frontend
- Register and login screens
- Protected dashboard
- Create, read, update, and delete tasks
- Success and error message handling

## Folder Structure
```text
backend/
frontend/
docs/
README.md
```

## Backend Setup
1. Open terminal inside the `backend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file using `.env.example`.
4. Update the database values inside `.env`.
5. Create the database and tables using `schema.sql`.
6. Start the backend:
   ```bash
   npm run dev
   ```

## Frontend Setup
1. Open terminal inside the `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend:
   ```bash
   npm start
   ```

The frontend will run on `http://localhost:3000` and connect to the backend on `http://localhost:5000`.

## MySQL Schema
Run this file in MySQL:
- `backend/schema.sql`

## Main API Endpoints
### Auth
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/profile`

### Tasks
- `POST /api/v1/tasks`
- `GET /api/v1/tasks`
- `GET /api/v1/tasks/:id`
- `PUT /api/v1/tasks/:id`
- `DELETE /api/v1/tasks/:id`

## Postman
Import the file below into Postman:
- `docs/postman_collection.json`

## Scalability Note
This project uses a modular backend structure so new resources can be added easily. Since JWT authentication is stateless, the API can be scaled horizontally behind a load balancer. For larger production systems, Redis can be introduced for caching, request throttling, and token/session support. Logging, Docker, and API gateway-based routing can also be added to improve deployment readiness.

## Submission Tip
Because your resume mentions **MySQL**, this version is a better fit than MongoDB for consistency during the interview.
