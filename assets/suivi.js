// Suivi des révisions : cases cochées, gardées sur l'appareil de l'élève.
(function () {
  const K = 'techno_revises'; let vus = {};
  try { vus = JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { }
  document.querySelectorAll('[data-suivi]').forEach(c => {
    c.checked = !!vus[c.dataset.suivi];
    c.onchange = () => { if (c.checked) vus[c.dataset.suivi] = 1; else delete vus[c.dataset.suivi]; try { localStorage.setItem(K, JSON.stringify(vus)); } catch (e) { } };
  });
  const maj = () => {
    const l = [...document.querySelectorAll('[data-ligne]')]; let n = 0;
    l.forEach(x => { const o = !!vus[x.dataset.ligne]; x.classList.toggle('vu', o); n += o; });
    const c = document.querySelector('[data-compte]'); if (c) c.textContent = n + ' sur ' + l.length;
  };
  maj();
  addEventListener('pageshow', () => { try { vus = JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { } maj(); });
})();
