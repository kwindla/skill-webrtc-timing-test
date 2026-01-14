// Click Join button and record the exact time
// Run after inject-interceptor.js, when pre-join screen is visible

window._joinClickTime = performance.now();

const joinBtn = document.querySelector('button[data-testid="prejoin-join-button"]') ||
                Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Join'));

if (joinBtn) {
  joinBtn.click();
  'Join clicked at ' + window._joinClickTime;
} else {
  'Join button not found';
}
