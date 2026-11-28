<script setup>
defineProps({
    message: {
        type: String,
        default: ''
    },
    type: {
        type: String,
        default: 'success'
    }
})
</script>

<template>
    <div
        v-if="message"
        class="feedback"
        :class="`feedback-${type}`"
        :role="type === 'error' ? 'alert' : 'status'"
    >
        {{ message }}
    </div>
</template>

<style scoped>
.feedback {
    padding: 14px 16px;
    border-radius: 8px;
    margin-bottom: 16px;
    border: 1px solid;
}

.feedback-success {
    background: #ecfdf5;
    color: #166534;
    border-color: #bbf7d0;
}

.feedback-error {
    background: #fef2f2;
    color: #991b1b;
    border-color: #fecaca;
}
</style>
