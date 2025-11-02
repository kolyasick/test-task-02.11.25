<script setup lang="ts">
import { ref, watch } from "vue";

import type { Day, Lang, YearMonthDay } from "../../types/calendar";
import { monthNames, weeks } from "../../constants/calendar";

import CalendarHeader from "./CalendarHeader.vue";
import CalendarWeek from "./CalendarWeek.vue";
import CalendarDay from "./CalendarDay.vue";

type Props = {
  date?: YearMonthDay;
  lang: Lang;
};

const props = withDefaults(defineProps<Props>(), {
  lang: "en",
});

const emits = defineEmits<{
  (e: "selectDay", day: Day): Day;
}>();

const today = new Date();
const selectedDate = ref(new Date(props.date || today));

const currentMonth = ref(selectedDate.value.getMonth());
const currentYear = ref(selectedDate.value.getFullYear());

const days = ref<Day[]>([]);

function generateCalendar() {
  days.value = [];

  const firstDayOfMonth = new Date(currentYear.value, currentMonth.value, 1);
  const lastDayOfMonth = new Date(currentYear.value, currentMonth.value + 1, 0);

  let startDayOfWeek = firstDayOfMonth.getDay();

  for (let i = 0; i < startDayOfWeek; i++) {
    const date = new Date(
      currentYear.value,
      currentMonth.value,
      1 - (startDayOfWeek - i)
    );
    days.value.push({
      date,
      currentMonth: false,
      isToday: false,
    });
  }

  for (let d = 1; d <= lastDayOfMonth.getDate(); d++) {
    const date = new Date(currentYear.value, currentMonth.value, d);
    days.value.push({
      date,
      currentMonth: true,
      isToday: date.toDateString() === selectedDate.value.toDateString(),
    });
  }

  const remainingCells = 42 - days.value.length;

  for (let i = 1; i <= remainingCells; i++) {
    const date = new Date(currentYear.value, currentMonth.value + 1, i);
    days.value.push({
      date,
      currentMonth: false,
      isToday: false,
    });
  }
}

function nextMonth() {
  if (currentMonth.value === 11) {
    currentMonth.value = 0;
    currentYear.value++;
  } else {
    currentMonth.value++;
  }
}

function prevMonth() {
  if (currentMonth.value === 0) {
    currentMonth.value = 11;
    currentYear.value--;
  } else {
    currentMonth.value--;
  }
}

function selectDay(day: Day) {
  emits("selectDay", day);
  days.value.forEach((d) => (d.isToday = false));
  day.isToday = true;
}

watch(
  currentMonth,
  () => {
    generateCalendar();
  },
  { immediate: true }
);
</script>

<template>
  <div class="border border-gray-400 p-4">
    <CalendarHeader
      @next-month="nextMonth"
      @prev-month="prevMonth"
      :month="monthNames[lang][currentMonth]!"
      :year="currentYear"
    />
    <ul class="grid grid-cols-7 items-center gap-2 mt-5">
      <CalendarWeek v-for="week in weeks[lang]" :key="week" :week="week" />
    </ul>
    <ul class="grid grid-cols-7 items-center gap-2 mt-2">
      <CalendarDay
        v-for="(day, index) in days"
        :key="index"
        :day="day"
        @click="selectDay"
      />
    </ul>
  </div>
</template>
