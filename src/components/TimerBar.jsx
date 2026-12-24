import { useState, useEffect, useCallback } from 'react';

export function useRoundTimer(duration = 5, onTimeout, active = true) {
  const [timeLeft, setTimeLeft] = useState(duration);

  const resetTimer = useCallback(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (!active) return;
    if (timeLeft <= 0) {
      onTimeout?.();
      return;
    }
    const timer = setTimeout(() => {
      setTimeLeft((t) => Math.max(0, Number((t - 0.1).toFixed(1))));
    }, 100);
    return () => clearTimeout(timer);
  }, [timeLeft, active, onTimeout]);

  return { timeLeft, resetTimer };
}

export function TimerBar({ timeLeft, duration = 5 }) {
  const percent = (timeLeft / duration) * 100;
  const isDanger = timeLeft <= 2;

  return (
    <div className="timer-wrapper">
      <div className={`timer-label ${isDanger ? 'danger' : ''}`}>
        <span>⏱️ เวลาที่เหลือ</span>
        <span>{timeLeft.toFixed(1)} วิ</span>
      </div>
      <div className="timer-track">
        <div
          className={`timer-fill ${isDanger ? 'danger' : ''}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}