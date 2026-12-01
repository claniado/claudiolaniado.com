(function () {
  'use strict';
  var purpose = document.getElementById('inquiry-type');
  var trigger = document.querySelector('[data-inquiry="ai"]');
  var copy = document.querySelector('.copy-email');
  var email = document.getElementById('contact-email-address');
  var status = document.getElementById('copy-status');
  if (trigger && purpose) {
    trigger.addEventListener('click', function () {
      purpose.value = 'ai_quick_win_review';
    });
    if (location.hash === '#ai-review') purpose.value = 'ai_quick_win_review';
  }
  if (copy && email && status) {
    copy.hidden = false;
    copy.addEventListener('click', async function () {
      try {
        await navigator.clipboard.writeText(email.textContent.trim());
        status.textContent = copy.dataset.success;
      } catch (_) {
        var selection = window.getSelection();
        var range = document.createRange();
        range.selectNodeContents(email);
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = copy.dataset.fallback;
      }
    });
  }
}());
