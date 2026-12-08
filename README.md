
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


## Task 3: Express APIs, JWT Authentication and Middleware

- Implemented user registration and login APIs.
- Used bcryptjs to hash passwords securely.
- Implemented JWT-based authentication.
- Created middleware to verify authentication tokens.
- Implemented protected API routes.

### Conclusion
Successfully implemented REST APIs with password hashing and JWT authentication. Protected routes using authentication middleware.

## Task 4: MongoDB and Mongoose Integration

- Connected the backend with MongoDB.
- Created User and Appointment Mongoose models.
- Implemented database operations using Mongoose.
- Added appointment booking and validation.
- Prevented duplicate appointment bookings.

### Conclusion
Successfully integrated MongoDB with the MediSlot backend using Mongoose. Implemented database models and appointment booking operations.

## Task 5: Caching, EventEmitter and Performance

- Implemented in-memory caching using NodeCache.
- Used a cache duration of 60 seconds.
- Implemented Node.js EventEmitter for appointment booking events.
- Added request performance measurement.
- Logged API response time in the backend terminal.

### Conclusion
Successfully implemented caching, event handling and request performance measurement to improve backend efficiency.

