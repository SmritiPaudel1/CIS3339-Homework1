import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '../services/api'

export const useManagementStore = defineStore('management', () => {
    const students = ref([])
    const courses = ref([])
    const enrollments = ref([])

    async function loadStudents() {
        students.value = await api.getStudents()
    }

    async function loadCourses() {
        courses.value = await api.getCourses()
    }

    async function loadEnrollments() {
        enrollments.value = await api.getEnrollments()
    }

    async function addStudent(student) {
        const result = await api.addStudent(student)
        await loadStudents()
        return result
    }

    async function deleteStudent(id) {
        const result = await api.deleteStudent(id)
        await Promise.all([
            loadStudents(),
            loadEnrollments()
        ])
        return result
    }

    async function addCourse(course) {
        const result = await api.addCourse(course)
        await loadCourses()
        return result
    }

    async function deleteCourse(id) {
        const result = await api.deleteCourse(id)
        await Promise.all([
            loadCourses(),
            loadEnrollments()
        ])
        return result
    }

    async function addEnrollment(enrollment) {
        const result = await api.addEnrollment(enrollment)
        await loadEnrollments()
        return result
    }

    async function getRoster(courseId) {
        return api.getRoster(courseId)
    }

    return {
        students,
        courses,
        enrollments,
        loadStudents,
        loadCourses,
        loadEnrollments,
        addStudent,
        deleteStudent,
        addCourse,
        deleteCourse,
        addEnrollment,
        getRoster
    }
})
