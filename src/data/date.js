// Чистые функции и константы для работы с датами. React здесь не нужен.

export const MONTHS_NOMINATIVE = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

export const MONTHS_GENITIVE = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

// Индекс совпадает с Date.getDay(): 0 — воскресенье
export const DAYS_OF_WEEK = [
  'Воскресенье', 'Понедельник', 'Вторник', 'Среда',
  'Четверг', 'Пятница', 'Суббота',
];

// Заголовки колонок календаря (неделя начинается с понедельника)
export const WEEKDAYS_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

// «Сегодня» зафиксировано на 1 декабря 2026 (как в макете), чтобы страницу
// было удобно проверять. Для настоящей даты замените на: new Date()
export const NOW = new Date(2026, 11, 1, 9, 0);
export const TODAY = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());

/**
 * Строит сетку календаря на месяц. Возвращает массив недель,
 * каждая неделя — массив из 7 ячеек { day, month, year, isCurrentMonth }.
 * Месяц 0-индексный: 0 — январь.
 */
export function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const offset = (firstDay.getDay() + 6) % 7; // сдвиг: Пн = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;

  const weeks = [];
  let week = [];

  for (let i = 0; i < totalCells; i++) {
    const date = new Date(year, month, 1 - offset + i);
    week.push({
      day: date.getDate(),
      month: date.getMonth(),
      year: date.getFullYear(),
      isCurrentMonth: date.getMonth() === month,
    });

    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }

  return weeks;
}

/** Сравнивает две даты без учёта времени: -1, 0 или 1 */
export function compareDates(date1, date2) {
  const a = date1.getFullYear() * 10000 + date1.getMonth() * 100 + date1.getDate();
  const b = date2.getFullYear() * 10000 + date2.getMonth() * 100 + date2.getDate();
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

/** Можно ли выбрать день: не раньше сегодня и не воскресенье (выходной) */
export function isDateSelectable(day, month, year, today) {
  const date = new Date(year, month, day);
  return compareDates(date, today) >= 0 && date.getDay() !== 0;
}

/** '8 декабря, вторник' */
export function formatShortDate(date) {
  return `${date.getDate()} ${MONTHS_GENITIVE[date.getMonth()]}, ${DAYS_OF_WEEK[date.getDay()].toLowerCase()}`;
}

/** 'Вторник, 8 декабря 2026' */
export function formatFullDate(date) {
  return `${DAYS_OF_WEEK[date.getDay()]}, ${date.getDate()} ${MONTHS_GENITIVE[date.getMonth()]} ${date.getFullYear()}`;
}
