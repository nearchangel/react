import { MONTHS_GENITIVE, formatShortDate } from '../../data/date.js';
import { findNearestFreeDate, getSlotsForDate, hasFreeSlots } from '../../data/slots.js';

// Пустое состояние: на выбранный день свободных слотов нет
function EmptyState({ selectedDay, onShowNearest }) {
  const nearest = findNearestFreeDate(selectedDay);
  const selectedLabel = `${selectedDay.getDate()} ${MONTHS_GENITIVE[selectedDay.getMonth()]}`;

  let text = 'Всё время в этот день занято.';
  let nearestLabel = '';

  if (nearest !== null) {
    const firstFree = getSlotsForDate(nearest).find((slot) => !slot.busy);
    nearestLabel = `${nearest.getDate()} ${MONTHS_GENITIVE[nearest.getMonth()]}`;
    text += ` Выберите другой день — ближайшее свободное время ${nearestLabel}, ${firstFree.time}.`;
  }

  return (
    <div className="times__empty">
      <div className="times__empty-icon" aria-hidden="true">×</div>
      <p className="times__empty-title">На {selectedLabel} свободных слотов нет</p>
      <p className="times__empty-text">{text}</p>
      {nearest !== null && (
        <button className="btn btn--secondary times__empty-btn" type="button" onClick={onShowNearest}>
          Показать {nearestLabel}
        </button>
      )}
    </div>
  );
}

export default function TimeSlots({ selectedDay, slots, selectedTime, onTimeClick, onShowNearest }) {
  return (
    <section className="card times" aria-labelledby="times-title">
      <h2 className="times__title" id="times-title">Доступное время</h2>
      <p className="times__date">{selectedDay && formatShortDate(selectedDay)}</p>

      {selectedDay && !hasFreeSlots(slots) ? (
        <EmptyState selectedDay={selectedDay} onShowNearest={onShowNearest} />
      ) : (
        <div className="times__grid">
          {slots.map((slot) => {
            if (slot.busy) {
              return (
                <button key={slot.time} className="slot slot--busy" type="button" disabled>
                  <span className="slot__time">{slot.time}</span>
                  <span className="slot__note">Занято</span>
                </button>
              );
            }

            const isSelected = slot.time === selectedTime;
            return (
              <button
                key={slot.time}
                className={isSelected ? 'slot slot--free slot--selected' : 'slot slot--free'}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onTimeClick(slot.time)}
              >
                {slot.time}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
