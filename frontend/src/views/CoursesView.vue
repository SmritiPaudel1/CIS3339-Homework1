<script setup>
import { ref } from 'vue'

const title = ref('Course Management')
</script>

<template>
    <section>
        <h1>{{ title }}</h1>
        <p>Add, view and manage available courses.</p>
    </section>
</template>
