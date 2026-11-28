import { useState } from 'react';
import Header from './components/layout/Header.jsx';
import Steps from './components/layout/Steps.jsx';
import Footer from './components/layout/Footer.jsx';
import Calendar from './components/booking/Calendar.jsx';
import TimeSlots from './components/booking/TimeSlots.jsx';
import BookingBottomBar from './components/booking/BookingBottomBar.jsx';
import { TODAY, formatFullDate } from './data/date.js';
import { findNearestFreeDate, getDefaultDate, getSlotsForDate } from './data/slots.js';

// День по умолчанию считаем один раз — при загрузке модуля
const initialDate = getDefaultDate();

export default function App() {
  // Пять значений, которые меняются на странице
  const [currentMonth, setCurrentMonth] = useState(initialDate.getMonth());
  const [currentYear, setCurrentYear] = useState(initialDate.getFullYear());
  const [selectedDay, setSelectedDay] = useState(initialDate);
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(() => getSlotsForDate(initialDate));

  // В прошлое листать нельзя: на текущем месяце «назад» отключено
  const canGoPrev = currentYear * 12 + currentMonth > TODAY.getFullYear() * 12 + TODAY.getMonth();

  // Выбор дня: меняем дату, СБРАСЫВАЕМ время, пересобираем слоты
  function selectDate(date) {
    setSelectedDay(date);
    setSelectedTime(null);
    setSlots(getSlotsForDate(date));
  }

  function handleDayClick(date) {
    selectDate(date);
  }

  function handleTimeClick(time) {
    setSelectedTime(time);
  }

  function changeMonth(step) {
    // new Date сам перенесёт год: месяц 12 → январь следующего года, -1 → декабрь прошлого
    const date = new Date(currentYear, currentMonth + step, 1);
    setCurrentMonth(date.getMonth());
    setCurrentYear(date.getFullYear());
  }

  function handleShowNearest() {
    const nearest = findNearestFreeDate(selectedDay);
    if (nearest === null) return;

    selectDate(nearest);
    setCurrentMonth(nearest.getMonth());
    setCurrentYear(nearest.getFullYear());
  }

  function handleNext() {
    if (selectedDay === null || selectedTime === null) return;
    // Следующей страницы («Контакты») пока нет — показываем итог выбора
    alert(`Вы выбрали: ${formatFullDate(selectedDay)} • ${selectedTime}`);
  }

  return (
    <>
      <Header />
      <Steps currentStep={3} />

      <main className="main">
        <div className="container">
          <a className="back-link" href="#">← Назад</a>
          <h1 className="title">Выберите дату и время</h1>
          <p className="subtitle">Мастер: Дмитрий · 100 мин</p>

          <div className="booking">
            <Calendar
              year={currentYear}
              month={currentMonth}
              selectedDay={selectedDay}
              canGoPrev={canGoPrev}
              onPrev={() => changeMonth(-1)}
              onNext={() => changeMonth(1)}
              onDayClick={handleDayClick}
            />
            <TimeSlots
              selectedDay={selectedDay}
              slots={slots}
              selectedTime={selectedTime}
              onTimeClick={handleTimeClick}
              onShowNearest={handleShowNearest}
            />
          </div>

          <BookingBottomBar
            selectedDay={selectedDay}
            selectedTime={selectedTime}
            slots={slots}
            onNext={handleNext}
          />
        </div>
      </main>

      <Footer />
    </>
  );
}
