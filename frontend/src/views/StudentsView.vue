<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useManagementStore } from '../stores/management'
import FormField from '../components/FormField.vue'
import FeedbackMessage from '../components/FeedbackMessage.vue'

const store = useManagementStore()

const form = reactive({
    name: '',
    id: '',
    phone: '',
    zip: ''
})

const search = ref('')
const loading = ref(false)
const busy = ref(false)
const error = ref('')
const success = ref('')

const filteredStudents = computed(() => {
    const query = search.value.trim().toLowerCase()

    return store.students.filter(student =>
        student.name.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query)
    )
})

async function loadStudents() {
    loading.value = true
    error.value = ''

    try {
        await store.loadStudents()
    } catch (err) {
        error.value = err.message
    } finally {
        loading.value = false
    }
}

async function submitStudent() {
    busy.value = true
    error.value = ''
    success.value = ''

    try {
        const result = await store.addStudent({
            name: form.name.trim(),
            id: form.id.trim(),
            phone: form.phone.trim(),
            zip: form.zip.trim()
        })

        success.value = result.message

        Object.assign(form, {
            name: '',
            id: '',
            phone: '',
            zip: ''
        })
    } catch (err) {
        error.value = err.message
    } finally {
        busy.value = false
    }
}

async function removeStudent(student) {
    const confirmed = window.confirm(
        `Delete ${student.name} and their associated enrollments?`
    )

    if (!confirmed) return

    busy.value = true
    error.value = ''
    success.value = ''

    try {
        const result = await store.deleteStudent(student.id)
        success.value = result.message
    } catch (err) {
        error.value = err.message
    } finally {
        busy.value = false
    }
}

onMounted(loadStudents)
</script>

<template>
    <section>
        <header class="page-header">
            <h1>Student Management</h1>
            <p>Add, search, view and manage student records.</p>
        </header>

        <FeedbackMessage :message="success" />
        <FeedbackMessage :message="error" type="error" />

        <section class="panel">
            <h2>Add New Student</h2>

            <form @submit.prevent="submitStudent">
                <div class="form-grid">
                    <FormField
                        id="student-name"
                        label="Full Name"
                        v-model="form.name"
                        placeholder="Enter full name"
                        :disabled="busy"
                    />

                    <FormField
                        id="student-id"
                        label="Student ID"
                        v-model="form.id"
                        placeholder="Enter student ID"
                        :disabled="busy"
                    />

                    <FormField
                        id="student-phone"
                        label="Phone Number"
                        type="tel"
                        v-model="form.phone"
                        placeholder="Enter phone number"
                        :disabled="busy"
                    />

                    <FormField
                        id="student-zip"
                        label="ZIP Code"
                        v-model="form.zip"
                        placeholder="Enter ZIP code"
                        :disabled="busy"
                    />
                </div>

                <button
                    class="btn btn-primary"
                    type="submit"
                    :disabled="busy || loading"
                >
                    {{ busy ? 'Processing...' : '+ Add Student' }}
                </button>
            </form>
        </section>

        <section class="panel">
            <div class="section-header">
                <h2>Student Records</h2>
                <span class="record-count">
                    {{ store.students.length }} students
                </span>
            </div>

            <FormField
                id="student-search"
                label="Search Students"
                v-model="search"
                placeholder="Search by name or student ID"
                :required="false"
            />

            <p v-if="loading" role="status">
                Loading students...
            </p>

            <div v-else-if="filteredStudents.length === 0"
                 class="empty-state">
                {{ search
                    ? 'No matching students found.'
                    : 'No students yet. Add your first student above.'
                }}
            </div>

            <div v-else class="table-wrapper">
                <table>
                    <caption class="sr-only">
                        Student records
                    </caption>
                    <thead>
                        <tr>
                            <th scope="col">Name</th>
                            <th scope="col">Student ID</th>
                            <th scope="col">Phone</th>
                            <th scope="col">ZIP Code</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr
                            v-for="student in filteredStudents"
                            :key="student.id"
                        >
                            <td>{{ student.name }}</td>
                            <td>{{ student.id }}</td>
                            <td>{{ student.phone }}</td>
                            <td>{{ student.zip }}</td>
                            <td>
                                <button
                                    class="btn btn-danger"
                                    :disabled="busy"
                                    :aria-label="`Delete ${student.name}`"
                                    @click="removeStudent(student)"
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
