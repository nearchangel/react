import { MONTHS_NOMINATIVE } from '../../data/date.js';

export default function CalendarHeader({ year, month, canGoPrev, onPrev, onNext }) {
  return (
    <div className="calendar__head">
      <h2 className="calendar__title" id="calendar-title">
        {MONTHS_NOMINATIVE[month]} {year}
      </h2>
      <div className="calendar__nav">
        <button
          className="icon-btn"
          type="button"
          aria-label="Предыдущий месяц"
          disabled={!canGoPrev}
          onClick={onPrev}
        >
          ‹
        </button>
        <button
          className="icon-btn"
          type="button"
          aria-label="Следующий месяц"
          onClick={onNext}
        >
          ›
        </button>
      </div>
    </div>
  );
}
