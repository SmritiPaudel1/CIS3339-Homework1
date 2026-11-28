const express = require('express');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

const router = express.Router();

// List all courses
router.get('/', async (req, res) => {
    try {
        const courses = await Course.find().sort({ name: 1 });
        res.json(courses);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Internal server error'
        });
    }
});

// Add a course
router.post('/', async (req, res) => {
    try {
        const { id, name } = req.body || {};

        if (
            typeof id !== 'string' || !id.trim() ||
            typeof name !== 'string' || !name.trim()
        ) {
            return res.status(400).json({
                error: 'Course ID and name are required'
            });
        }

        const course = await Course.create({ id, name });

        res.status(201).json({
            message: 'Course added successfully',
            course
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                error: 'Course ID already exists'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                error: error.message
            });
        }

        console.error(error);
        res.status(500).json({
            error: 'Internal server error'
        });
    }
});

// Delete a course
router.delete('/:id', async (req, res) => {
    try {
        const course = await Course.findOneAndDelete({
            id: req.params.id
        });

        if (!course) {
            return res.status(404).json({
                error: 'Course not found'
            });
        }

        await Enrollment.deleteMany({
            courseId: course.id
        });

        res.json({
            message: 'Course deleted successfully',
            course
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Internal server error'
        });
    }
});

module.exports = router;
