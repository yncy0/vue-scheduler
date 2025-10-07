<script setup lang="ts">
import { computed } from "vue";
import { mockScheduleData } from "../utils/mock/mockScheduleData";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const startHour = 7;
const endHour = 20; // Changed to 20 to give space until 8:00 PM
const pixelsPerHour = 60; // 1 hour = 60px

// ✅ Generate hourly time slots (display labels)
const timeSlots = computed(() => {
  const slots = [];
  for (let h = startHour; h < endHour; h++) {
    const meridiem = h < 12 ? "AM" : "PM";
    const displayHour = ((h + 11) % 12) + 1;
    slots.push(`${displayHour}:00 ${meridiem}`);
  }
  return slots;
});

// ✅ Group events by day with top/height positioning
const groupedEvents = computed(() => {
  const eventsByDay: Record<string, any[]> = {};
  const pixelsPerMinute = pixelsPerHour / 60;

  mockScheduleData.forEach((evt) => {
    const [sh, sm] = evt.startAt.split(":").map(Number);
    const [eh, em] = evt.endAt.split(":").map(Number);

    const startMin = sh * 60 + sm;
    const endMin = eh * 60 + em;

    const offsetStart = startMin - startHour * 60;
    const offsetEnd = endMin - startHour * 60;

    const top = offsetStart * pixelsPerMinute;
    const height = (offsetEnd - offsetStart) * pixelsPerMinute;

    const positionedEvt = {
      ...evt,
      top,
      height,
      color: evt.color || "#90caf9",
    };

    if (!eventsByDay[evt.day]) eventsByDay[evt.day] = [];
    eventsByDay[evt.day].push(positionedEvt);
  });

  return eventsByDay;
});

// ✅ Calculate total height: number of hours × pixels per hour
const totalHeight = computed(() => (endHour - startHour) * pixelsPerHour);
</script>

<template>
  <div class="schedule-wrapper">
    <!-- Header -->
    <div class="header">
      <div class="header-time">Time</div>
      <div v-for="d in days" :key="d" class="header-day">{{ d }}</div>
    </div>

    <!-- Content -->
    <div class="content">
      <!-- Time Column -->
      <div class="time-column">
        <div v-for="time in timeSlots" :key="time" class="time-cell">
          {{ time }}
        </div>
      </div>

      <!-- Day Columns -->
      <div class="days-grid">
        <div 
          v-for="d in days" 
          :key="d" 
          class="day-column"
          :style="{ height: totalHeight + 'px' }"
        >
          <!-- Grid lines for each hour -->
          <div 
            v-for="(slot, index) in timeSlots" 
            :key="slot" 
            class="grid-line"
            :style="{ top: (index * pixelsPerHour) + 'px' }"
          />
          
          <!-- Events -->
          <div
            v-for="event in groupedEvents[d] || []"
            :key="event.id"
            class="event"
            :style="{
              top: event.top + 'px',
              height: event.height + 'px',
              background: event.color,
            }"
          >
            {{ event.subjectCode }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.schedule-wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
  border: 1px solid #ccc;
  font-family: sans-serif;
}

.header {
  display: grid;
  grid-template-columns: 100px repeat(7, 1fr);
  background: #007bff;
  color: white;
  font-weight: bold;
  text-align: center;
}

.header-day,
.header-time {
  padding: 10px;
  border-right: 1px solid #ddd;
}

.content {
  display: grid;
  grid-template-columns: 100px repeat(7, 1fr);
  position: relative;
}

.time-column {
  display: flex;
  flex-direction: column;
  border-right: 1px solid #ccc;
}

.time-cell {
  height: 60px;
  border-bottom: 1px solid #ddd;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  font-size: 0.9em;
  color: #555;
  padding-top: 4px;
  box-sizing: border-box;
}

.days-grid {
  display: contents;
}

.day-column {
  position: relative;
  border-right: 1px solid #ddd;
  box-sizing: border-box;
  background: white;
}

.grid-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: #e0e0e0;
  pointer-events: none;
  z-index: 0;
}

.event {
  position: absolute;
  left: 5px;
  right: 5px;
  border-radius: 6px;
  color: black;
  font-size: 0.85em;
  padding: 4px;
  box-sizing: border-box;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.12);
  z-index: 1;
}
</style>
