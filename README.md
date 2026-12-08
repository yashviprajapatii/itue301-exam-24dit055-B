
# MediSlot Clinic Appointment Booking System

## Project Description
MediSlot is a clinic appointment booking platform where patients can book and track appointments and doctors can manage patient visits.

## Technology Stack
- React (Vite)
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- node-cache

## Project Structure
- frontend: React application
- backend: Express API

## Run Frontend
cd frontend
npm install
npm run dev

## Run Backend
cd backend
npm install
node server.js

## Database Setup
MongoDB is used as the database. Configure the MONGO_URI in the backend .env file.

## Project Status
Initial frontend and backend setup completed.


## Task 2: API Consumption, Lazy Loading and Performance

- Connected React frontend with Express API using Axios and Vite environment variable.
- Retrieved patient appointments using GET API.
- Added loading and error handling.
- Added status and visit-type filters.
- Implemented appointment cancellation using PATCH API.
- Implemented appointment booking using POST API.
- Used React.lazy() and Suspense for DoctorPanel.
- Added protected routes for patient and doctor.

### Lazy Loading Performance

| Build | Main JavaScript Bundle |
|---|---|
| Before Lazy Loading | Not measured |
| After Lazy Loading | Not measured |

DoctorPanel is loaded separately using React.lazy() and Suspense.

