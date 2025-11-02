<script setup lang="ts">
import type { Day } from "../../types/calendar";

type Props = {
  day: Day;
};
defineProps<Props>();
const emits = defineEmits<{
  (e: "click", day: Day): Day;
}>();

</script>

<template>
  <li
    @click="$emit('click', day)"
    class="inline-flex items-center justify-center w-10 aspect-square text-sm cursor-pointer"
    :class="{
      'opacity-0 pointer-events-none': !day.currentMonth,
      'border border-sky-500': day.isToday,
    }"
  >
    {{ day.date.getDate() }}
  </li>
</template>
