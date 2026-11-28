# CIS 3339 - Homework 1
## Student Management System

### Overview

This project migrates the original Student Management
System to Vue 3, Express, and MongoDB.

The application supports student management, course
management, enrollment, and course roster retrieval.

### Technologies Used

- Vue 3 Composition API
- Vue Router
- Pinia
- Vite
- Node.js and Express
- MongoDB Community Edition
- Mongoose
- dotenv

### Required Software

- Node.js 22.12 or later in the Node 22 release line
- npm
- Git
- MongoDB Community Edition
- Modern web browser

### Installation and Startup

#### 1. Clone the repository

```bash
git clone https://github.com/SmritiPaudel1/CIS3339-Homework1.git
cd CIS3339-Homework1
```

#### 2. Start MongoDB

For macOS with Homebrew and MongoDB Community 8.0:

```bash
brew services start mongodb-community@8.0
```

Verify that MongoDB is running:

```bash
mongosh --eval 'db.runCommand({ ping: 1 })'
```

For Windows with MongoDB installed as a service,
run the following in an administrator terminal:

```bash
net start MongoDB
```

For Linux with MongoDB installed as a systemd service:

```bash
sudo systemctl start mongod
```

#### 3. Install backend dependencies

From the project root:

```bash
cd backend
npm ci
cd ..
```

#### 4. Install frontend dependencies and build

```bash
cd frontend
npm ci
npm run build
cd ..
```

#### 5. Start the application

```bash
cd backend
node server.js
```

Open the application at:

http://localhost:3000

Express serves both the REST API and compiled Vue
frontend. A separate frontend server is not required.

### Environment Variables

The backend includes a committed .env file:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
PORT=3000
```

MongoDB collections and indexes are initialized
automatically. No manual database creation,
migration, import, or seeding is required.

Records persist across application restarts.

### Application Features

#### Student Management

- Add students with name, ID, phone, and ZIP code.
- Search and display student records.
- Prevent duplicate student IDs.
- Delete students and associated enrollments.

#### Course Management

- Add courses with a course ID and name.
- List available courses.
- Prevent duplicate course IDs.
- Delete courses and associated enrollments.

#### Enrollment Management

- Dynamically select existing students and courses.
- Enroll students in courses.
- Prevent duplicate enrollments.
- Validate student and course references.
- Display course rosters.

### Architecture

The frontend uses Vue 3 Composition API, Vue Router,
Pinia shared state, and reusable Vue components.

The interface includes responsive layouts,
accessible form labels, loading indicators,
empty states, and success and error feedback.

The backend uses Express REST APIs and Mongoose
models with required-field validation, unique
indexes, reference validation, and cascade deletion.

### REST API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | List or search students |
| POST | /api/students | Create student |
| DELETE | /api/students/:id | Delete student |
| GET | /api/courses | List courses |
| POST | /api/courses | Create course |
| DELETE | /api/courses/:id | Delete course |
| GET | /api/enrollments | List enrollments |
| POST | /api/enrollments | Create enrollment |
| GET | /api/enrollments/course/:courseId | Course roster |

### Development Mode

Start the backend in one terminal:

```bash
cd backend
node server.js
```

From the project root in another terminal:

```bash
cd frontend
npm run dev
```

Open http://localhost:5173.

Vite proxies API requests to the Express backend.

### Testing

Manual testing included:

- Student creation, search, and deletion
- Course creation and deletion
- Duplicate ID prevention
- Dynamic enrollment dropdowns
- Duplicate enrollment prevention
- Course roster retrieval
- MongoDB persistence
- Cascade deletion
- Missing and malformed request bodies
- Production build and Express integration
- Direct refresh of Vue Router pages

Both frontend and backend reported zero known
vulnerabilities during the final npm audit review.

### Limitations

This application is intended for local educational
use with standalone MongoDB. Cascade deletion uses
sequential database operations rather than
multi-document transactions.

### Troubleshooting

If the backend cannot connect, verify that MongoDB
is running and that backend/.env is present.

If the production page does not load, run
npm run build inside the frontend directory.

If port 3000 is occupied, stop the other server
before starting the application.

### Assignment Requirements

The original assignment instructions are preserved
in ASSIGNMENT.md.

Generated dependencies and production build files
are excluded from version control.
