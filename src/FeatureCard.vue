<script setup>
defineProps({
  icon: {
    type: Object, // Espera um componente SVG importado
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <div class="bg-teal-500 text-white p-6 rounded-lg shadow-lg text-center">
    <component :is="icon" class="w-16 h-16 mx-auto mb-4" />
    <h3 class="text-xl font-bold mb-2">{{ title }}</h3>
    <p class="text-teal-100">{{ description }}</p>
  </div>
</template>