import { useEffect, useState } from 'react';

function getTimeRemaining(targetISO) {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { done: false, days, hours, minutes, seconds };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

export default function Countdown({ targetISO }) {
  const [time, setTime] = useState(() => getTimeRemaining(targetISO));

  useEffect(() => {
    const id = setInterval(() => {
      setTime(getTimeRemaining(targetISO));
    }, 1000);
    return () => clearInterval(id);
  }, [targetISO]);

  if (time.done) {
    return (
      <div className="countdown-done">
        <p className="countdown-done-title">The celebration is here!</p>
        <p className="countdown-done-sub">
          Thank you for filling Nilanka’s first year with so much love.
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: pad(time.days) },
    { label: 'Hours', value: pad(time.hours) },
    { label: 'Minutes', value: pad(time.minutes) },
    { label: 'Seconds', value: pad(time.seconds) },
  ];

  return (
    <div className="countdown-grid" role="timer" aria-live="polite" aria-label="Countdown to Nilanka's birthday">
      {units.map((unit) => (
        <div key={unit.label} className="countdown-item">
          <span className="countdown-value">{unit.value}</span>
          <span className="countdown-label">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}
