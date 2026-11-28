async function request(path, options = {}) {
    const response = await fetch(`/api${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        }
    })

    const data = await response.json().catch(() => null)

    if (!response.ok) {
        throw new Error(
            data?.error || `Request failed (${response.status})`
        )
    }

    return data
}

export const api = {
    getStudents() {
        return request('/students')
    },

    addStudent(student) {
        return request('/students', {
            method: 'POST',
            body: JSON.stringify(student)
        })
    },

    deleteStudent(id) {
        return request(`/students/${encodeURIComponent(id)}`, {
            method: 'DELETE'
        })
    },

    getCourses() {
        return request('/courses')
    },

    addCourse(course) {
        return request('/courses', {
            method: 'POST',
            body: JSON.stringify(course)
        })
    },

    deleteCourse(id) {
        return request(`/courses/${encodeURIComponent(id)}`, {
            method: 'DELETE'
        })
    },

    getEnrollments() {
        return request('/enrollments')
    },

    addEnrollment(enrollment) {
        return request('/enrollments', {
            method: 'POST',
            body: JSON.stringify(enrollment)
        })
    },

    getRoster(courseId) {
        return request(
            `/enrollments/course/${encodeURIComponent(courseId)}`
        )
    }
}
