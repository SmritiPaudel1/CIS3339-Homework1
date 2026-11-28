require('dotenv').config({
    path: require('path').join(__dirname, '.env')
});

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');
const enrollmentRoutes = require('./routes/enrollments');
const serializeWrites = require('./middleware/serializeWrites');
const courseRoutes = require('./routes/courses');

const app = express();

app.use(cors());
app.use(express.json());
app.use(serializeWrites);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/courses', courseRoutes);

// Handle database and validation errors
function handleError(res, error) {
    if (error.code === 11000) {
        return res.status(409).json({
            error: 'Student ID already exists'
        });
    }

    if (error.name === 'ValidationError') {
        return res.status(400).json({
            error: error.message
        });
    }

    console.error(error);

    return res.status(500).json({
        error: 'Internal server error'
    });
}

// List students or search by name
app.get('/api/students', async (req, res) => {
    try {
        const search = String(req.query.name || '').trim();

        const students = await Student.find().sort({ name: 1 });

        const results = search
            ? students.filter(student =>
                student.name.toLowerCase().includes(search.toLowerCase())
            )
            : students;

        res.json(results);
    } catch (error) {
        handleError(res, error);
    }
});

// Add a student
async function addStudent(req, res) {
    try {
        const { name, id, phone, zip } = req.body || {};

        const fields = [name, id, phone, zip];

        if (fields.some(value =>
            typeof value !== 'string' || !value.trim()
        )) {
            return res.status(400).json({
                error: 'All fields (name, id, phone, zip) are required'
            });
        }

        const student = await Student.create({
            name, id, phone, zip
        });

        res.status(201).json({
            message: 'Student added successfully',
            student
        });
    } catch (error) {
        handleError(res, error);
    }
}

app.post('/api/students', addStudent);
app.post('/add-student', addStudent);

// Original student search endpoint
app.post('/find-student', async (req, res) => {
    try {
        const { name } = req.body || {};

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                error: 'Student name is required'
            });
        }

        const student = await Student.findOne({
            name: name.trim()
        });

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        res.json(student);
    } catch (error) {
        handleError(res, error);
    }
});

// Delete a student by student ID
app.delete('/api/students/:id', async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({
            id: req.params.id
        });

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        await Enrollment.deleteMany({
            studentId: student.id
        });

        res.json({
            message: 'Student deleted successfully',
            student
        });
    } catch (error) {
        handleError(res, error);
    }
});

// Original student deletion endpoint
app.post('/delete-student', async (req, res) => {
    try {
        const { name } = req.body || {};

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                error: 'Student name is required'
            });
        }

        const student = await Student.findOneAndDelete({
            name: name.trim()
        });

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        await Enrollment.deleteMany({
            studentId: student.id
        });

        res.json({
            message: 'Student deleted successfully',
            student
        });
    } catch (error) {
        handleError(res, error);
    }
});

// Return JSON for unknown API endpoints
app.use('/api', (req, res) => {
    res.status(404).json({
        error: 'API endpoint not found'
    });
});

// Serve the compiled Vue application
const path = require('path');
const frontendDist = path.join(__dirname, '../frontend/dist');

app.use(express.static(frontendDist));

// Support Vue Router browser refreshes
app.use((req, res, next) => {
    if (req.method === 'GET' && req.accepts('html')) {
        return res.sendFile(
            path.join(frontendDist, 'index.html')
        );
    }

    next();
});

// Handle malformed JSON and other request errors
app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error.type === 'entity.too.large') {
        return res.status(413).json({
            error: 'Request body is too large'
        });
    }

    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            error: 'Invalid JSON request body'
        });
    }

    console.error(error);

    res.status(500).json({
        error: 'Internal server error'
    });
});

// Start the server
const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectDB();

        await Student.init();
        await Course.init();
        await Enrollment.init();

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Startup failed:', error.message);
        process.exit(1);
    }
}

startServer();
