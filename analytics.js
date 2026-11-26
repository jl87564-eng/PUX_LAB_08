const clickHistory = new Map();
document.addEventListener('click', event => {
  const target = event.target;
  const now = Date.now();
  const times = (clickHistory.get(target) || []).filter(t => now - t <= 1000);
  times.push(now);
  clickHistory.set(target, times);
  if (times.length >= 3) {
    console.warn('[RAGE CLICK]', target);
    clickHistory.set(target, []);
  }
  if (target.closest('[data-test-dead]')) {
    console.info('[DEAD CLICK]', target);
  }
});
const entered = Date.now();
window.addEventListener('pagehide', () => {
  const seconds = (Date.now() - entered) / 1000;
  if (seconds <= 5) console.info('[POSSIBLE U-TURN]', location.pathname, seconds.toFixed(1));
});
