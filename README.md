# CIS 3339 Homework 1 - Student Management System

## About the Project

For this assignment, I migrated the original student management
system from HTML and JavaScript to Vue 3 and replaced JSON file
storage with MongoDB.

The application allows users to add, search, and delete students,
manage courses, enroll students in courses, and view course rosters.

## Technologies Used

- Vue 3 (Composition API)
- Vue Router
- Pinia
- Node.js
- Express
- MongoDB and Mongoose
- Vite

## Requirements

- Node.js 22.12+ (Node 22)
- npm
- MongoDB Community Edition
- Git

## How to Run the Application

### 1. Clone the repository

```bash
git clone https://github.com/SmritiPaudel1/CIS3339-Homework1.git
cd CIS3339-Homework1
```

### 2. Start MongoDB

On macOS using Homebrew:

```bash
brew services start mongodb-community@8.0
```

On Windows, if MongoDB is installed as a service:

```bash
net start MongoDB
```

On Linux, if MongoDB is installed as a systemd service:

```bash
sudo systemctl start mongod
```

To check the MongoDB connection:

```bash
mongosh --eval 'db.runCommand({ ping: 1 })'
```

### 3. Install backend dependencies

```bash
cd backend
npm ci
cd ..
```

### 4. Install frontend dependencies and build

```bash
cd frontend
npm ci
npm run build
cd ..
```

### 5. Start the server

```bash
cd backend
node server.js
```

Open http://localhost:3000 in your browser.

## Environment Variables

The backend/.env file is already included in the repository.

```env
MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
PORT=3000
```

There is no need to manually create the database or its collections.
They are created automatically when the application starts.

## Features

### Students

- Add, search, view, and delete students
- Validate required fields
- Prevent duplicate student IDs

### Courses

- Add, view, and delete courses
- Prevent duplicate course IDs

### Enrollments

- Select existing students and courses
- Enroll students and view course rosters
- Prevent duplicate enrollments
- Remove associated enrollments when a student or course is deleted

## Testing

I tested the application by adding students and courses, creating
enrollments, checking for duplicate records, and deleting students
and courses.

I also cloned the repository into a separate directory and tested
the installation and production build using a new MongoDB database.
After restarting the server, I verified that the saved records
were still available.

The frontend and backend npm audits reported zero vulnerabilities
at the time of testing.

## Notes

The application uses a local MongoDB database and does not require
MongoDB Atlas or any external database service. Cascade deletion
uses sequential database operations rather than transactions.

The original assignment instructions are available in ASSIGNMENT.md.
