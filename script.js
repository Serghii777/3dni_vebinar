// Таймер: 5 хвилин при кожному відкритті сторінки
const TIMER_DURATION = 5 * 60 * 1000;
const endTime = Date.now() + TIMER_DURATION;

let interval;

function updateCountdown() {
  const remaining = Math.max(
    0,
    Math.ceil((endTime - Date.now()) / 1000)
  );

  const mins = String(Math.floor(remaining / 60)).padStart(2, '0');
  const secs = String(remaining % 60).padStart(2, '0');

  document.querySelectorAll('[data-timer]').forEach(el => {
    el.textContent = `${mins}:${secs}`;
  });

  if (remaining === 0) {
    document.querySelectorAll('.countdown-label, .timer-caption')
      .forEach(el => {
        el.textContent = 'Відлік завершено';
      });

    clearInterval(interval);
  }
}

interval = setInterval(updateCountdown, 500);
updateCountdown();

// Кнопка Telegram + Meta Pixel
const joinButton = document.getElementById('join-button');

if (joinButton) {
  joinButton.addEventListener('click', () => {
    if (typeof fbq === 'function') {
      fbq('track', 'Lead', {
        content_name: 'B1 December free registration'
      });
    }
  });
}