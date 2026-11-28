import { Fragment } from 'react';

const STEPS = ['Мастер', 'Услуга', 'Дата и время', 'Контакты', 'Подтверждение'];

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path
        d="M2.5 6.3l2.4 2.4 4.6-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// currentStep — номер текущего шага, начиная с 1
export default function Steps({ currentStep }) {
  return (
    <div className="steps">
      <ol className="container steps__list" aria-label="Шаги записи">
        {STEPS.map((label, index) => {
          const number = index + 1;
          const isDone = number < currentStep;
          const isActive = number === currentStep;

          let stepClass = 'step';
          if (isDone) stepClass += ' step--done';
          if (isActive) stepClass += ' step--active';

          return (
            <Fragment key={label}>
              <li className={stepClass} aria-current={isActive ? 'step' : undefined}>
                <span className="step__circle">{isDone ? <CheckIcon /> : number}</span>
                <span className="step__label">{label}</span>
              </li>
              {index < STEPS.length - 1 && (
                <li
                  className={isDone ? 'step__line step__line--done' : 'step__line'}
                  aria-hidden="true"
                />
              )}
            </Fragment>
          );
        })}
      </ol>
    </div>
  );
}
