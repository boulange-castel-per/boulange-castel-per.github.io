// Envoi du résultat d'un jeu au professeur, via un formulaire Google Forms.
// Pour changer de formulaire : remplacer l'adresse et les numéros « entry » ci-dessous.
const ENVOI = {
  action: 'https://docs.google.com/forms/d/e/1FAIpQLSddM8TBdzNK3qqkhOTirX1YU_lqNR1YRmJnJ_tKQSVGcqvU3A/formResponse',
  champs: { nom: 'entry.212830387', classe: 'entry.1886867555', jeu: 'entry.344885817', resultat: 'entry.85685483', detail: 'entry.1848680077', lien: 'entry.1887196821' },
};
(function () {
  const css = `.envoi{margin:22px auto 0;max-width:560px;padding:18px 20px;border:1.5px solid rgba(0,0,0,.12);border-radius:8px;background:rgba(255,255,255,.7);text-align:left;font-family:inherit}
.envoi h3{margin:0 0 4px;font-size:18px}.envoi p{margin:0 0 12px;font-size:14px;opacity:.8}
.envoi .l{display:flex;gap:10px;flex-wrap:wrap}
.envoi input{flex:1;min-width:180px;font:inherit;font-size:16px;padding:11px 12px;border:1.5px solid rgba(0,0,0,.2);border-radius:6px;background:#fff;color:#1C1F22}
.envoi button{font:inherit;font-weight:700;font-size:15px;padding:11px 18px;border:0;border-radius:6px;background:#23282D;color:#fff;cursor:pointer}
.envoi button:disabled{opacity:.5;cursor:default}
.envoi .st{margin-top:10px;font-size:14px;font-weight:700}.envoi .st.ok{color:#2F6B4F}.envoi .st.ko{color:#A1362A}
@media print{.envoi{display:none}}`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
// parent : élément où ajouter le bloc ; d : {jeu, classe, resultat, detail, nom?} ; avant : élément devant lequel l'insérer (facultatif)
function envoiBloc(parent, d, avant) {
  const b = document.createElement('div'); b.className = 'envoi';
  b.innerHTML = '<h3>Envoyer mon résultat au prof</h3><p>Écris ton prénom et ton nom, puis envoie. Un seul envoi par partie.</p><div class="l"><input type="text" autocomplete="off" placeholder="Prénom NOM" aria-label="Prénom et nom"><button type="button">Envoyer</button></div><div class="st" aria-live="polite"></div>';
  const inp = b.querySelector('input'), btn = b.querySelector('button'), st = b.querySelector('.st');
  try { inp.value = d.nom || localStorage.getItem('eleve_nom') || ''; } catch (e) { inp.value = d.nom || ''; }
  btn.onclick = () => {
    const nom = inp.value.trim();
    if (nom.split(/\s+/).length < 2) { st.className = 'st ko'; st.textContent = 'Écris ton prénom ET ton nom.'; inp.focus(); return; }
    if (!ENVOI.action) { st.className = 'st ko'; st.textContent = 'L\'envoi n\'est pas encore activé : montre ton écran au prof.'; return; }
    try { localStorage.setItem('eleve_nom', nom); } catch (e) { }
    envoiDirect({ nom, classe: d.classe, jeu: d.jeu, resultat: d.resultat, detail: d.detail, lien: d.lien });
    btn.disabled = true; inp.disabled = true; btn.textContent = 'Envoyé';
    st.className = 'st ok'; st.textContent = 'Résultat envoyé à M. Perrier.';
  };
  if (avant) parent.insertBefore(b, avant); else parent.appendChild(b);
  return b;
}

// Envoi sans interface : vals = {nom, classe, jeu, resultat, detail, lien}
function envoiDirect(vals) {
  let fr = document.getElementById('envoi-frame');
  if (!fr) { fr = document.createElement('iframe'); fr.name = fr.id = 'envoi-frame'; fr.style.display = 'none'; document.body.appendChild(fr); }
  const f = document.createElement('form'); f.method = 'POST'; f.action = ENVOI.action; f.target = 'envoi-frame'; f.style.display = 'none';
  for (const k in ENVOI.champs) { const i = document.createElement('input'); i.type = 'hidden'; i.name = ENVOI.champs[k]; i.value = vals[k] || ''; f.appendChild(i); }
  document.body.appendChild(f); f.submit(); setTimeout(() => f.remove(), 2000);
}
