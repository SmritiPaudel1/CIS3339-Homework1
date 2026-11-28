<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useManagementStore } from '../stores/management'
import FormField from '../components/FormField.vue'
import FeedbackMessage from '../components/FeedbackMessage.vue'

const store = useManagementStore()

const form = reactive({
    id: '',
    name: ''
})

const loading = ref(false)
const busy = ref(false)
const error = ref('')
const success = ref('')

async function loadCourses() {
    loading.value = true
    error.value = ''

    try {
        await store.loadCourses()
    } catch (err) {
        error.value = err.message
    } finally {
        loading.value = false
    }
}

async function submitCourse() {
    busy.value = true
    error.value = ''
    success.value = ''

    try {
        const result = await store.addCourse({
            id: form.id.trim(),
            name: form.name.trim()
        })

        success.value = result.message

        Object.assign(form, {
            id: '',
            name: ''
        })
    } catch (err) {
        error.value = err.message
    } finally {
        busy.value = false
    }
}

async function removeCourse(course) {
    const confirmed = window.confirm(
        `Delete ${course.name} and its associated enrollments?`
    )

    if (!confirmed) return

    busy.value = true
    error.value = ''
    success.value = ''

    try {
        const result = await store.deleteCourse(course.id)
        success.value = result.message
    } catch (err) {
        error.value = err.message
    } finally {
        busy.value = false
    }
}

onMounted(loadCourses)
</script>

<template>
    <section>
        <header class="page-header">
            <h1>Course Management</h1>
            <p>Add, view and manage available courses.</p>
        </header>

        <FeedbackMessage :message="success" />
        <FeedbackMessage :message="error" type="error" />

        <section class="panel">
            <h2>Add New Course</h2>

            <form @submit.prevent="submitCourse">
                <div class="form-grid">
                    <FormField
                        id="course-id"
                        label="Course ID"
                        v-model="form.id"
                        placeholder="e.g. CIS3339"
                        :disabled="busy"
                    />

                    <FormField
                        id="course-name"
                        label="Course Name"
                        v-model="form.name"
                        placeholder="Enter course name"
                        :disabled="busy"
                    />
                </div>

                <button
                    class="btn btn-primary"
                    type="submit"
                    :disabled="busy || loading"
                >
                    {{ busy ? 'Processing...' : '+ Add Course' }}
                </button>
            </form>
        </section>

        <section class="panel">
            <div class="section-header">
                <h2>Course Records</h2>

                <span class="record-count">
                    {{ store.courses.length }} courses
                </span>
            </div>

            <p v-if="loading" role="status">
                Loading courses...
            </p>

            <div v-else-if="store.courses.length === 0"
                 class="empty-state">
                No courses yet. Add your first course above.
            </div>

            <div v-else class="table-wrapper">
                <table>
                    <caption class="sr-only">
                        Course records
                    </caption>

                    <thead>
                        <tr>
                            <th scope="col">Course ID</th>
                            <th scope="col">Course Name</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr
                            v-for="course in store.courses"
                            :key="course.id"
                        >
                            <td>{{ course.id }}</td>
                            <td>{{ course.name }}</td>
                            <td>
                                <button
                                    class="btn btn-danger"
                                    :disabled="busy"
                                    :aria-label="`Delete ${course.name}`"
                                    @click="removeCourse(course)"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </section>
</template>
