// Code d'accès par classe. À inclure dans <head> avec data-classe="2nde", "1re", "tle" ou "techno".
// "techno" : n'importe lequel des codes de classe ouvre la page. La classe reconnue est dans window.CLASSE.
// Le code est vérifié sur l'appareil de l'élève puis retenu : il ne le tape qu'une fois.
// Pour changer un code : calculer l'empreinte SHA-256 de « boulange-castel:<code en minuscules> ».
(function () {
  const S = document.currentScript, cl = S && S.dataset.classe;
  const H = {
    '2nde': 'bc6d9b37503c25c1f0064056b1f0699ef28805ff8a65555bd87b5d1d8a806828',
    '1re': '836fa070bf2e7fc5888349ed6246c8e01ef51463ccf4ab47587e305e123a32b2',
    'tle': 'c48574c59e49f4e1c0541b8a0aade4625993c4f43d4b84a1116e2144581101f3',
  };
  const NOM = { '2nde': 'Seconde', '1re': 'Première', 'tle': 'Terminale' };
  const OK = cl === 'techno' ? Object.keys(H) : H[cl] ? [cl] : [];
  if (!OK.length) return;
  try {
    const der = localStorage.getItem('acces_derniere');
    const deja = [der, ...OK].find(c => OK.includes(c) && localStorage.getItem('acces_' + c) === H[c]);
    if (deja) { window.CLASSE = deja; return; }
  } catch (e) { }
  const root = document.documentElement; root.classList.add('verrou');
  const st = document.createElement('style');
  st.textContent = `html.verrou body>*:not(#verrou){display:none!important}html.verrou body{margin:0;background:#23282D}
#verrou{min-height:100vh;display:grid;place-items:center;padding:24px;background:#23282D;color:#EDEAE5;font:16px/1.5 "DM Sans",system-ui,sans-serif;box-sizing:border-box}
#verrou .bx{width:min(420px,100%);background:#fff;color:#1C1F22;border-top:3px solid #B8743A;border-radius:4px;padding:30px 28px;box-shadow:0 20px 50px rgba(0,0,0,.35)}
#verrou .k{color:#B8743A;font-size:12px;letter-spacing:.16em;text-transform:uppercase;font-weight:700}
#verrou h1{font:400 30px/1.1 "DM Serif Display",Georgia,serif;margin:8px 0 6px}
#verrou p{margin:0 0 16px;color:#5E636A;font-size:15px}
#verrou input{box-sizing:border-box;width:100%;font:inherit;font-size:17px;padding:12px;border:1.5px solid #DCD8D2;border-radius:3px}
#verrou input:focus{outline:none;border-color:#B8743A}
#verrou button{margin-top:12px;width:100%;font:700 14px "DM Sans",system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;border:0;border-radius:3px;padding:13px;background:#23282D;color:#fff;cursor:pointer}
#verrou .er{min-height:22px;margin-top:10px;color:#A1362A;font-weight:700;font-size:14px}
#verrou a{display:inline-block;margin-top:14px;color:#5E636A;font-size:14px}`;
  document.head.appendChild(st);
  async function sha(t) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  function build() {
    const d = document.createElement('div'); d.id = 'verrou';
    const accueil = new URL('/', location.href).href;
    d.innerHTML = `<form class="bx" autocomplete="off"><div class="k">Accès réservé</div><h1>${cl === 'techno' ? 'Technologie' : 'Classe de ' + NOM[cl]}</h1><p>Entre le code donné par ton professeur. Il sera retenu sur cet appareil.</p><input type="password" aria-label="Code d'accès" placeholder="Code d'accès"><button type="submit">Entrer</button><div class="er" aria-live="polite"></div><a href="${accueil}">← Retour à l'accueil</a></form>`;
    document.body.prepend(d);
    const f = d.querySelector('form'), i = d.querySelector('input'), er = d.querySelector('.er');
    i.focus();
    f.onsubmit = async e => {
      e.preventDefault();
      const h = await sha('boulange-castel:' + i.value.trim().toLowerCase());
      const c = OK.find(c => H[c] === h);
      if (c) { try { localStorage.setItem('acces_' + c, h); localStorage.setItem('acces_derniere', c); } catch (x) { } location.reload(); }
      else { er.textContent = 'Code incorrect. Vérifie auprès de ton professeur.'; i.select(); }
    };
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
})();
