<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useManagementStore } from '../stores/management'
import FeedbackMessage from '../components/FeedbackMessage.vue'

const store = useManagementStore()

const form = reactive({
    studentId: '',
    courseId: ''
})

const selectedCourse = ref('')
const roster = ref(null)

const loading = ref(false)
const rosterLoading = ref(false)
const busy = ref(false)
const error = ref('')
const success = ref('')
const rosterError = ref('')

const canEnroll = computed(() =>
    store.students.length > 0 &&
    store.courses.length > 0
)

let rosterRequest = 0

async function loadData() {
    loading.value = true
    error.value = ''

    try {
        await Promise.all([
            store.loadStudents(),
            store.loadCourses(),
            store.loadEnrollments()
        ])
    } catch (err) {
        error.value = err.message
    } finally {
        loading.value = false
    }
}

async function submitEnrollment() {
    busy.value = true
    error.value = ''
    success.value = ''

    try {
        const result = await store.addEnrollment({
            studentId: form.studentId,
            courseId: form.courseId
        })

        success.value = result.message

        form.studentId = ''
        form.courseId = ''

        if (selectedCourse.value) {
            await loadRoster()
        }
    } catch (err) {
        error.value = err.message
    } finally {
        busy.value = false
    }
}

async function loadRoster() {
    const requestId = ++rosterRequest

    roster.value = null
    rosterError.value = ''

    if (!selectedCourse.value) {
        rosterLoading.value = false
        return
    }

    rosterLoading.value = true

    try {
        const result = await store.getRoster(
            selectedCourse.value
        )

        if (requestId === rosterRequest) {
            roster.value = result
        }
    } catch (err) {
        if (requestId === rosterRequest) {
            rosterError.value = err.message
        }
    } finally {
        if (requestId === rosterRequest) {
            rosterLoading.value = false
        }
    }
}

watch(selectedCourse, loadRoster)

onMounted(loadData)
</script>

<template>
    <section>
        <header class="page-header">
            <h1>Enrollment Management</h1>
            <p>Enroll students in courses and view course rosters.</p>
        </header>

        <FeedbackMessage :message="success" />
        <FeedbackMessage :message="error" type="error" />

        <section class="panel">
            <h2>Enroll a Student</h2>

            <p v-if="loading" role="status">
                Loading students and courses...
            </p>

            <div v-else-if="!canEnroll" class="empty-state">
                <p>
                    You need at least one student and one course
                    before creating an enrollment.
                </p>

                <RouterLink to="/students">
                    Manage Students
                </RouterLink>

                <span> | </span>

                <RouterLink to="/courses">
                    Manage Courses
                </RouterLink>
            </div>

            <form v-else @submit.prevent="submitEnrollment">
                <div class="form-grid">
                    <div class="form-field">
                        <label for="enrollment-student">
                            Select Student
                        </label>

                        <select
                            id="enrollment-student"
                            v-model="form.studentId"
                            required
                            :disabled="busy"
                        >
                            <option value="" disabled>
                                Choose a student
                            </option>

                            <option
                                v-for="student in store.students"
                                :key="student.id"
                                :value="student.id"
                            >
                                {{ student.name }} ({{ student.id }})
                            </option>
                        </select>
                    </div>

                    <div class="form-field">
                        <label for="enrollment-course">
                            Select Course
                        </label>

                        <select
                            id="enrollment-course"
                            v-model="form.courseId"
                            required
                            :disabled="busy"
                        >
                            <option value="" disabled>
                                Choose a course
                            </option>

                            <option
                                v-for="course in store.courses"
                                :key="course.id"
                                :value="course.id"
                            >
                                {{ course.id }} - {{ course.name }}
                            </option>
                        </select>
                    </div>
                </div>

                <button
                    class="btn btn-primary"
                    type="submit"
                    :disabled="busy || !form.studentId || !form.courseId"
                >
                    {{ busy ? 'Processing...' : '+ Enroll Student' }}
                </button>
            </form>
        </section>

        <section class="panel">
            <div class="section-header">
                <h2>Course Roster</h2>

                <span v-if="roster" class="record-count">
                    {{ roster.students.length }} enrolled
                </span>
            </div>

            <div class="form-field">
                <label for="roster-course">
                    Select a Course
                </label>

                <select
                    id="roster-course"
                    v-model="selectedCourse"
                    :disabled="loading || store.courses.length === 0"
                >
                    <option value="">
                        Choose a course to view its roster
                    </option>

                    <option
                        v-for="course in store.courses"
                        :key="course.id"
                        :value="course.id"
                    >
                        {{ course.id }} - {{ course.name }}
                    </option>
                </select>
            </div>

            <FeedbackMessage
                :message="rosterError"
                type="error"
            />

            <p v-if="rosterLoading" role="status">
                Loading course roster...
            </p>

            <div v-else-if="!selectedCourse"
                 class="empty-state">
                Select a course to view enrolled students.
            </div>

            <div v-else-if="roster && roster.students.length === 0"
                 class="empty-state">
                No students are enrolled in this course yet.
            </div>

            <div v-else-if="roster" class="table-wrapper">
                <table>
                    <caption class="sr-only">
                        Enrolled students for {{ roster.course.name }}
                    </caption>

                    <thead>
                        <tr>
                            <th scope="col">Student Name</th>
                            <th scope="col">Student ID</th>
                            <th scope="col">Phone</th>
                            <th scope="col">ZIP Code</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr
                            v-for="student in roster.students"
                            :key="student.id"
                        >
                            <td>{{ student.name }}</td>
                            <td>{{ student.id }}</td>
                            <td>{{ student.phone }}</td>
                            <td>{{ student.zip }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </section>
</template>
