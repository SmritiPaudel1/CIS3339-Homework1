<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
    <div class="app-layout">
        <a class="skip-link" href="#main-content">
            Skip to main content
        </a>

        <aside class="sidebar">
            <div class="brand">
                <h2>Student Portal</h2>
                <p>Management System</p>
            </div>

            <nav aria-label="Main navigation">
                <RouterLink to="/students">
                    Students
                </RouterLink>

                <RouterLink to="/courses">
                    Courses
                </RouterLink>

                <RouterLink to="/enrollments">
                    Enrollments
                </RouterLink>
            </nav>

            <div class="sidebar-footer">
                CIS 3339
            </div>
        </aside>

        <main id="main-content" class="main-content" tabindex="-1">
            <RouterView />
        </main>
    </div>
</template>
