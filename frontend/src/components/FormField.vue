<script setup>
defineProps({
    id: String,
    label: String,
    modelValue: String,
    placeholder: String,
    type: {
        type: String,
        default: 'text'
    },
    required: {
        type: Boolean,
        default: true
    },
    disabled: Boolean
})

defineEmits(['update:modelValue'])
</script>

<template>
    <div class="form-field">
        <label :for="id">{{ label }}</label>

        <input
            :id="id"
            :type="type"
            :value="modelValue"
            :placeholder="placeholder"
            :required="required"
            :disabled="disabled"
            @input="$emit('update:modelValue', $event.target.value)"
        />
    </div>
</template>
