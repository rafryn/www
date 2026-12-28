/* Copernicus – skrypty strony. Bez bibliotek; każda część działa tylko tam,
   gdzie na stronie jest jej element. Bez JavaScriptu strona też działa. */
(function () {
  'use strict';

  /* ---- Kopiowanie adresu e-mail (Zapisy) ---- */
  document.querySelectorAll('[data-kopiuj]').forEach(function (btn) {
    var field = document.getElementById(btn.getAttribute('data-kopiuj'));
    var row = btn.closest('.copy-row');
    var msg = row && row.querySelector('.copy-msg');
    if (!field) return;
    btn.hidden = false;
    field.addEventListener('focus', function () { field.select(); });
    function say(t) { if (msg) msg.textContent = t; }
    function fallback() {
      field.focus(); field.select();
      try { document.execCommand('copy'); say('Skopiowano adres do schowka.'); }
      catch (e) { say('Adres jest zaznaczony – skopiuj go skrótem Ctrl+C.'); }
    }
    btn.addEventListener('click', function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(field.value).then(function () { say('Skopiowano adres do schowka.'); }, fallback);
      } else { fallback(); }
    });
  });
})();
