import {
  WEEKDAYS_SHORT,
  TODAY,
  buildCalendarGrid,
  compareDates,
  isDateSelectable,
} from '../../data/date.js';

export default function CalendarGrid({ year, month, selectedDay, onDayClick }) {
  const weeks = buildCalendarGrid(year, month);

  return (
    <>
      <div className="calendar__weekdays" aria-hidden="true">
        {WEEKDAYS_SHORT.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>

      <div className="calendar__days">
        {weeks.map((week, weekIndex) =>
          week.map((cell, cellIndex) => {
            const date = new Date(cell.year, cell.month, cell.day);
            const selectable =
              cell.isCurrentMonth && isDateSelectable(cell.day, cell.month, cell.year, TODAY);
            const isSelected =
              cell.isCurrentMonth && selectedDay !== null && compareDates(date, selectedDay) === 0;

            let className = 'day';
            if (selectable) className += ' day--free';
            if (isSelected) className += ' day--selected';

            return (
              <button
                key={weekIndex * 7 + cellIndex}
                className={className}
                type="button"
                disabled={!selectable}
                aria-pressed={selectable ? isSelected : undefined}
                onClick={() => onDayClick(date)}
              >
                {cell.day}
              </button>
            );
          })
        )}
      </div>
    </>
  );
}
