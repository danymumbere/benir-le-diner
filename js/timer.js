// Chronomètre de 3 minutes
const DURATION = 180;
let remaining = DURATION;
let intervalId = null;

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export function getRemaining() {
  return remaining;
}

export function isRunning() {
  return intervalId !== null;
}

export function startTimer(onTick, onEnd) {
  if (intervalId !== null) return;
  intervalId = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      remaining = 0;
      stopTimer();
      onTick(formatTime(remaining));
      onEnd();
      return;
    }
    onTick(formatTime(remaining));
  }, 1000);
}

export function stopTimer() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

export function resetTimer() {
  stopTimer();
  remaining = DURATION;
  return formatTime(remaining);
}