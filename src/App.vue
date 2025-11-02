<script setup lang="ts">
import { ref } from "vue";
import type { Lang, Day } from "./types/calendar";

import Calendar from "./components/calendar/Calendar.vue";

const lang = ref<Lang>("en");

function selectDay(day: Day) {
  console.log(day)
  return day;
}
</script>

<template>
  <div class="min-h-screen w-full flex flex-col items-center justify-center">
    <label class="flex flex-col gap-2">
      <span>{{ lang === "en" ? "Select language" : "Выберите язык" }}</span>
      <select v-model="lang" class="border border-gray-400 rounded p-2 mb-5">
        <option selected disabled>Выберите язык</option>
        <option value="en">EN</option>
        <option value="ru">RU</option>
      </select>
    </label>
    <Calendar @select-day="selectDay" :lang />
  </div>
</template>
