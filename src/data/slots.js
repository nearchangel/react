import { NOW, TODAY, compareDates, isDateSelectable } from './date.js';

// Рабочие часы мастера
const WORK_HOURS = [10, 11, 12, 13, 14, 15, 16, 17];

/**
 * Слоты на дату: [{ time: '10:00', busy: false }, ...].
 * Занятость — детерминированная «имитация» ответа сервера:
 * для одной и той же даты результат всегда одинаковый.
 */
export function getSlotsForDate(date) {
  const day = date.getDate();
  const isToday = compareDates(date, TODAY) === 0;
  const isFullyBooked = day % 9 === 4; // в такие дни свободных слотов нет

  return WORK_HOURS.map((hour) => {
    const isPastHour = isToday && hour <= NOW.getHours();
    const isBooked = isFullyBooked || (day + hour * 3 + date.getMonth()) % 4 === 0;
    return { time: `${hour}:00`, busy: isPastHour || isBooked };
  });
}

export function hasFreeSlots(slots) {
  return slots.some((slot) => !slot.busy);
}

/** Ближайший день после fromDate, на который можно записаться. Если нет — null */
export function findNearestFreeDate(fromDate) {
  for (let i = 1; i <= 366; i++) {
    const date = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate() + i);
    const selectable = isDateSelectable(date.getDate(), date.getMonth(), date.getFullYear(), TODAY);
    if (selectable && hasFreeSlots(getSlotsForDate(date))) {
      return date;
    }
  }
  return null;
}

/** День по умолчанию: сегодня, если можно записаться, иначе ближайший свободный */
export function getDefaultDate() {
  const todayOk =
    isDateSelectable(TODAY.getDate(), TODAY.getMonth(), TODAY.getFullYear(), TODAY) &&
    hasFreeSlots(getSlotsForDate(TODAY));
  return todayOk ? TODAY : findNearestFreeDate(TODAY) || TODAY;
}
