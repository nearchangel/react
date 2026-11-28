import CalendarHeader from './CalendarHeader.jsx';
import CalendarGrid from './CalendarGrid.jsx';

export default function Calendar({ year, month, selectedDay, canGoPrev, onPrev, onNext, onDayClick }) {
  return (
    <section className="card calendar" aria-labelledby="calendar-title">
      <CalendarHeader
        year={year}
        month={month}
        canGoPrev={canGoPrev}
        onPrev={onPrev}
        onNext={onNext}
      />
      <CalendarGrid
        year={year}
        month={month}
        selectedDay={selectedDay}
        onDayClick={onDayClick}
      />
    </section>
  );
}
