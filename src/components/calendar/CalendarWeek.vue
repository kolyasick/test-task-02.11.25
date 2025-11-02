<script setup lang="ts">
type Props = {
  week: string;
};
defineProps<Props>();
</script>

<template>
  <li class="inline-flex items-center justify-center font-medium text-gray-500">
    {{ week }}
  </li>
</template>
