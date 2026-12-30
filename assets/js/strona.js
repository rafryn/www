/* Copernicus – skrypty strony. Bez bibliotek; każda część działa tylko tam,
   gdzie na stronie jest jej element. Bez JavaScriptu strona też działa:
   menu jest rozwinięte, zdjęcia otwierają się jako pliki, galeria pokazuje wszystkie albumy. */
(function () {
  'use strict';

  function plural(n, one, few, many) {
    var d = n % 10, h = n % 100;
    if (n === 1) return one;
    if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return few;
    return many;
  }

  /* ---- Menu na telefonie ---- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    var setMenu = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('open', open);
    };
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
    // „Kontakt” prowadzi do stopki – po kliknięciu menu się zwija
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
  }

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

  /* ---- Przycisk „Drukuj” (Ochrona małoletnich) ---- */
  document.querySelectorAll('[data-drukuj]').forEach(function (btn) {
    btn.hidden = false;
    btn.addEventListener('click', function () { window.print(); });
  });

  /* ---- Filtr albumów według dyscypliny (Galeria) ---- */
  var bar = document.querySelector('[data-filtr]');
  if (bar) {
    var cards = document.querySelectorAll('[data-dyscyplina]');
    var buttons = bar.querySelectorAll('button[data-d]');
    var empty = document.querySelector('[data-filtr-pusto]');
    var status = document.querySelector('[data-filtr-status]');
    var apply = function (d, save) {
      var n = 0;
      cards.forEach(function (el) {
        var on = d === 'wszystkie' || el.getAttribute('data-dyscyplina') === d;
        el.hidden = !on;
        if (on) n++;
      });
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-d') === d)); });
      if (empty) empty.hidden = n > 0;
      if (status) status.textContent = 'Pokazano ' + n + ' ' + plural(n, 'album', 'albumy', 'albumów') + '.';
      if (save && window.history && history.replaceState) {
        history.replaceState(null, '', d === 'wszystkie' ? location.pathname : '?d=' + d);
      }
    };
    bar.hidden = false;
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-d'), true); });
    });
    var start = new URLSearchParams(location.search).get('d');
    apply(start && bar.querySelector('button[data-d="' + start + '"]') ? start : 'wszystkie', false);
  }

  /* ---- Powiększanie zdjęć: klawiatura (← → Esc), przesuwanie palcem, podpis i autor ---- */
  var links = document.querySelectorAll('a.lb-link');
  if (links.length && typeof HTMLDialogElement === 'function') {
    var dlg = document.createElement('dialog');
    dlg.className = 'lb';
    dlg.setAttribute('aria-label', 'Powiększone zdjęcie');
    dlg.innerHTML =
      '<div class="lb-frame">' +
        '<figure class="lb-fig">' +
          '<img class="lb-img" alt="">' +
          '<figcaption class="lb-cap"><span class="lb-text"></span><span class="lb-autor"></span></figcaption>' +
        '</figure>' +
        '<button type="button" class="lb-btn lb-prev" aria-label="Poprzednie zdjęcie"><span aria-hidden="true">‹</span></button>' +
        '<button type="button" class="lb-btn lb-next" aria-label="Następne zdjęcie"><span aria-hidden="true">›</span></button>' +
        '<span class="lb-count" aria-live="polite"></span>' +
        '<button type="button" class="lb-btn lb-close" aria-label="Zamknij powiększenie (Esc)"><span aria-hidden="true">✕</span></button>' +
      '</div>';
    document.body.appendChild(dlg);
    var img = dlg.querySelector('.lb-img');
    var text = dlg.querySelector('.lb-text');
    var autor = dlg.querySelector('.lb-autor');
    var count = dlg.querySelector('.lb-count');
    var prev = dlg.querySelector('.lb-prev');
    var next = dlg.querySelector('.lb-next');
    var group = [], index = 0, opener = null;

    var src = function (a) { return a.getAttribute('data-full') || a.href; };
    var show = function (n) {
      index = (n + group.length) % group.length;
      var a = group[index];
      var thumb = a.querySelector('img');
      img.src = src(a);
      img.alt = thumb ? thumb.alt : '';
      text.textContent = a.getAttribute('data-podpis') || img.alt;
      autor.textContent = a.getAttribute('data-autor') ? 'Fot. ' + a.getAttribute('data-autor') : '';
      count.textContent = group.length > 1 ? 'Zdjęcie ' + (index + 1) + ' z ' + group.length : '';
      prev.hidden = next.hidden = group.length < 2;
      [index + 1, index - 1].forEach(function (k) {   // wczytaj sąsiednie zdjęcia z wyprzedzeniem
        var b = group[(k + group.length) % group.length];
        if (b) { var pre = new Image(); pre.src = src(b); }
      });
    };

    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return; // nowa karta – bez zmian
        e.preventDefault();
        var g = a.getAttribute('data-lb');
        group = Array.prototype.filter.call(document.querySelectorAll('a.lb-link'), function (x) {
          return x.getAttribute('data-lb') === g && x.offsetParent !== null; // tylko widoczne (np. po filtrze)
        });
        if (group.indexOf(a) < 0) group = [a];
        opener = a;
        show(group.indexOf(a));
        dlg.showModal();
      });
    });

    prev.addEventListener('click', function () { show(index - 1); });
    next.addEventListener('click', function () { show(index + 1); });
    dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); if (group.length > 1) show(index - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); if (group.length > 1) show(index + 1); }
    });
    dlg.addEventListener('close', function () {
      img.removeAttribute('src');
      if (opener) opener.focus();
    });

    // przesunięcie palcem w lewo/prawo = następne/poprzednie; kliknięcie w tło zamyka
    var x0 = null, y0 = 0, swiped = false;
    dlg.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; swiped = false; });
    dlg.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (group.length > 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        swiped = true;
        show(dx < 0 ? index + 1 : index - 1);
      }
    });
    dlg.addEventListener('click', function (e) {
      if (swiped) { swiped = false; return; }
      if (e.target === dlg || e.target.classList.contains('lb-frame') || e.target.classList.contains('lb-fig')) dlg.close();
    });
  }
})();
