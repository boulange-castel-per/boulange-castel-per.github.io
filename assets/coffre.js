// Ouvre un cours chiffré : le code du cours (ou le code prof) déchiffre la page, les PDF, les jeux et la vidéo.
(function () {
  const V = window.COFFRE, KC = 'coffre_' + V.id, KP = 'coffre_prof';
  const oc = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), b64 = a => btoa(String.fromCharCode(...a));
  const lire = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, ecrire = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  const cleAes = o => crypto.subtle.importKey('raw', o, 'AES-GCM', false, ['decrypt']);
  const ouvre = async (brut, o) => new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: o.slice(0, 12) }, await cleAes(brut), o.slice(12)));
  const net = m => m.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
  const duCode = async (m, sel, c, it) => { const p = await crypto.subtle.importKey('raw', new TextEncoder().encode(net(m)), 'PBKDF2', false, ['deriveBits']); return ouvre(new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: oc(sel), iterations: it }, p, 256)), oc(c)); };
  async function montre(cle) {
    const page = new TextDecoder().decode(await ouvre(cle, oc(V.d))), F = JSON.parse(new TextDecoder().decode(await ouvre(cle, oc(V.f)))), U = {};
    const T = { pdf: 'application/pdf', mp4: 'video/mp4', jpg: 'image/jpeg', png: 'image/png' };
    const adresse = async (n, suivi) => {
      if (U[n]) return U[n]; const r = await fetch('f/' + F[n][0] + '.bin'); if (!r.ok) throw 0; let o;
      if (suivi && r.body) { const L = r.body.getReader(), tout = new Uint8Array(F[n][1] + 28); let i = 0; for (;;) { const { done, value } = await L.read(); if (done) break; tout.set(value, i); i += value.length; suivi(i / tout.length); } o = tout; } else o = new Uint8Array(await r.arrayBuffer());
      return U[n] = URL.createObjectURL(new Blob([await ouvre(cle, o)], { type: T[n.split('.').pop()] || '' }));
    };
    window.__coffre = () => {
      document.addEventListener('click', async e => {
        const a = e.target.closest && e.target.closest('a[href]'); if (!a) return; const n = decodeURIComponent(a.getAttribute('href')); if (!F[n]) return;
        e.preventDefault(); if (a.dataset.att) return; const i = a.querySelector('i'), t = i && i.textContent, w = window.open('', '_blank'); if (w) w.document.body.textContent = 'Ouverture du document…'; a.dataset.att = 1; if (i) i.textContent = 'Ouverture';
        try { const u = await adresse(n); if (w) w.location.replace(u); else { const z = document.createElement('a'); z.href = u; z.download = n; z.click(); } if (i) i.textContent = t; } catch (x) { if (w) w.close(); if (i) i.textContent = 'Réessayer'; } delete a.dataset.att;
      });
      document.querySelectorAll('video[data-v]').forEach(v => {
        const n = v.dataset.v, d = document.createElement('div'), b = document.createElement('button'); d.style.cssText = 'position:relative'; v.before(d); d.append(v, b); v.controls = false; b.type = 'button'; b.textContent = `Lire la vidéo (${Math.round(F[n][1] / 1048576)} Mo)`;
        b.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border:0;border-radius:4px;padding:14px 20px;background:#B8743A;color:#fff;font-weight:700;font-size:15px;font-family:inherit;cursor:pointer;box-shadow:0 3px 14px rgba(0,0,0,.4);white-space:nowrap';
        adresse(v.dataset.p).then(u => { v.poster = u; }).catch(() => { });
        b.onclick = async () => { b.disabled = true; try { v.src = await adresse(n, k => { b.textContent = `Chargement ${Math.round(k * 100)} %`; }); v.controls = true; b.remove(); v.play().catch(() => { }); } catch (x) { b.disabled = false; b.textContent = 'Réessayer'; } };
      });
    };
    document.open(); document.write(page); document.close();
  }
  function porte() {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;700&display=swap'; document.head.appendChild(l); const st = document.createElement('style'); st.textContent = `body{margin:0;background:#23282D}#porte{min-height:100vh;display:grid;place-items:center;padding:24px;box-sizing:border-box;font:16px/1.5 'DM Sans',system-ui,sans-serif}#porte form{background:#F2F0EC;border-top:4px solid #B8743A;border-radius:4px;padding:28px 26px;width:min(380px,100%);box-sizing:border-box;color:#1C1F22}#porte .k{color:#B8743A;font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase}#porte h1{font:400 28px/1.2 'DM Serif Display',Georgia,serif;margin:6px 0 8px}#porte p{margin:0 0 16px;color:#5E636A}#porte input{width:100%;box-sizing:border-box;font-weight:600;font-size:18px;font-family:inherit;padding:13px;border:1.5px solid #C9C4BB;border-radius:3px;background:#fff}#porte button{width:100%;margin-top:12px;font-weight:700;font-size:15px;font-family:inherit;border:0;border-radius:3px;padding:14px;background:#23282D;color:#fff;cursor:pointer}#porte .er{min-height:22px;margin-top:10px;color:#A1362A;font-weight:700;font-size:14px}#porte a{color:#5E636A;font-size:14px}`; document.head.appendChild(st);
    const d = document.createElement('div'); d.id = 'porte'; d.innerHTML = '<form autocomplete="off"><div class="k">Cours fermé</div><h1></h1><p></p><input type="text" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Code du cours" placeholder="Code du cours"><button type="submit">Ouvrir</button><div class="er" aria-live="polite"></div><a href="../../techno/">← Tous les cours</a></form>'; d.querySelector('h1').textContent = V.t; d.querySelector('p').textContent = 'Entre le code de ce cours : deux mots. ' + V.w; document.body.appendChild(d);
    const f = d.querySelector('form'), i = d.querySelector('input'), er = d.querySelector('.er'), b = d.querySelector('button');
    f.onsubmit = async e => { e.preventDefault(); if (!net(i.value)) return; er.textContent = ''; b.disabled = true; b.textContent = 'Vérification…'; let c = null;
      try { c = await duCode(i.value, V.s, V.k, V.i); ecrire(KC, b64(c)); } catch (x) { if (/^\d+$/.test(net(i.value))) try { const m = await duCode(i.value, V.sp, V.kp, V.ip); c = await ouvre(m, oc(V.km)); ecrire(KP, b64(m)); } catch (y) { } }
      if (c) return montre(c); er.textContent = 'Code incorrect. Demande-le à ton professeur.'; b.disabled = false; b.textContent = 'Ouvrir'; i.select(); };
  }
  (async () => { const p = lire(KP), c = lire(KC);
    if (c) try { return await montre(oc(c)); } catch (e) { }
    if (p) try { return await montre(await ouvre(oc(p), oc(V.km))); } catch (e) { }
    porte(); })();
})();
