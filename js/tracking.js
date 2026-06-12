document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('tracking-form');
  const result = document.getElementById('tracking-result');
  const input = document.getElementById('tracking-input');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value.trim()) {
      showTrackingResult();
    }
  });
});

function showTrackingResult() {
  const result = document.getElementById('tracking-result');
  if (!result) return;

  result.classList.add('show');
  result.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const progressFill = result.querySelector('.progress-bar-fill');
  if (progressFill) {
    setTimeout(() => progressFill.classList.add('animated'), 300);
  }

  const logEntries = result.querySelectorAll('.status-log-entry');
  logEntries.forEach((entry, i) => {
    entry.classList.remove('visible');
    setTimeout(() => entry.classList.add('visible'), 400 + i * 200);
  });
}
