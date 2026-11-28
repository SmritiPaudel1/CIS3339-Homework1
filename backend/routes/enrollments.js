const express = require('express');
const Student = require('../models/Student');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

const router = express.Router();

// List enrollments
router.get('/', async (req, res) => {
    try {
        const enrollments = await Enrollment.find();
        res.json(enrollments);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Internal server error'
        });
    }
});

// Enroll a student in a course
router.post('/', async (req, res) => {
    try {
        const { studentId, courseId } = req.body || {};

        if (
            typeof studentId !== 'string' || !studentId.trim() ||
            typeof courseId !== 'string' || !courseId.trim()
        ) {
            return res.status(400).json({
                error: 'Student ID and course ID are required'
            });
        }

        const student = await Student.findOne({
            id: studentId.trim()
        });

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        const course = await Course.findOne({
            id: courseId.trim()
        });

        if (!course) {
            return res.status(404).json({
                error: 'Course not found'
            });
        }

        const enrollment = await Enrollment.create({
            studentId: student.id,
            courseId: course.id
        });

        res.status(201).json({
            message: 'Student enrolled successfully',
            enrollment
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                error: 'Student is already enrolled in this course'
            });
        }

        console.error(error);
        res.status(500).json({
            error: 'Internal server error'
        });
    }
});

// Retrieve students enrolled in a course
router.get('/course/:courseId', async (req, res) => {
    try {
        const course = await Course.findOne({
            id: req.params.courseId
        });

        if (!course) {
            return res.status(404).json({
                error: 'Course not found'
            });
        }

        const enrollments = await Enrollment.find({
            courseId: course.id
        });

        const studentIds = enrollments.map(
            enrollment => enrollment.studentId
        );

        const students = await Student.find({
            id: { $in: studentIds }
        }).sort({ name: 1 });

        res.json({ course, students });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Internal server error'
        });
    }
});

module.exports = router;
