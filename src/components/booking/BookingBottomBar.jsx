import { MONTHS_GENITIVE, formatFullDate } from '../../data/date.js';
import { hasFreeSlots } from '../../data/slots.js';

// Собирает подпись нижней панели
function getSummaryText(selectedDay, selectedTime, slots) {
  if (selectedDay === null) return 'Выберите день';

  if (selectedTime !== null) {
    return `${formatFullDate(selectedDay)} • ${selectedTime}`;
  }
  if (hasFreeSlots(slots)) {
    return `${formatFullDate(selectedDay)} • выберите время`;
  }
  return `${selectedDay.getDate()} ${MONTHS_GENITIVE[selectedDay.getMonth()]} • нет свободного времени`;
}

export default function BookingBottomBar({ selectedDay, selectedTime, slots, onNext }) {
  return (
    <div className="summary">
      <div className="summary__info">
        <span className="summary__label">Вы выбрали</span>
        <strong className="summary__value">{getSummaryText(selectedDay, selectedTime, slots)}</strong>
      </div>
      <div className="summary__actions">
        <a className="btn btn--secondary" href="#">Назад</a>
        <button
          className="btn btn--primary"
          type="button"
          disabled={selectedTime === null}
          onClick={onNext}
        >
          Далее →
        </button>
      </div>
    </div>
  );
}
