<script setup lang="ts">
import Arrow from "../icons/Arrow.vue";

type Props = {
  month: string;
  year: number;
};
defineProps<Props>();
defineEmits<{
  (e: "nextMonth"): void;
  (e: "prevMonth"): void;
}>();
</script>

<template>
  <div class="flex items-center justify-between">
    <button
      @click="$emit('prevMonth')"
      class="inline-flex justify-center items-center cursor-pointer"
    >
      <Arrow class="text-black w-6 aspect-square" />
    </button>
    <span>{{ month }} {{ year }}</span>
    <button
      @click="$emit('nextMonth')"
      class="inline-flex justify-center items-center cursor-pointer"
    >
      <Arrow class="text-black w-6 aspect-square rotate-180" />
    </button>
  </div>
</template>
