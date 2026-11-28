<script setup>
import { ref } from 'vue'

const title = ref('Student Management')
</script>

<template>
    <section>
        <h1>{{ title }}</h1>
        <p>Add, search, view and manage student records.</p>
    </section>
</template>
