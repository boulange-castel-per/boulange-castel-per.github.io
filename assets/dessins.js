// Animation « La mouture du blé » — d'après le cours S2.1.1 de G. Perrier
const W = 1920, H = 1080;
let ctx = null;
const F = 'Fredoka, sans-serif';
const MONO = '"DejaVu Sans Mono"';

// ---------- utils ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const eo = t => 1 - Math.pow(1 - clamp(t), 3);
const ei = t => Math.pow(clamp(t), 2);
const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const frac = x => x - Math.floor(x);
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hex(c) { c = c.replace('#', ''); return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)]; }
function mix(c1, c2, t) { const a = hex(c1), b = hex(c2); return '#' + a.map((v, i) => Math.round(lerp(v, b[i], t)).toString(16).padStart(2, '0')).join(''); }
const light = (c, t) => mix(c, '#ffffff', t);
const dark = (c, t) => mix(c, '#000000', t);
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function text(s, x, y, size, weight = 700, color = '#fff', align = 'center', base = 'middle') {
  ctx.font = `${weight} ${size}px ${F}`; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base; ctx.fillText(s, x, y);
}
function shadowText(s, x, y, size, weight = 700, color = '#fff', align = 'center') {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
  text(s, x, y, size, weight, color, align); ctx.restore();
}
const YEL = '#FFD23F';

// ---------- produits (dessin réaliste stylisé) ----------
function grain(x, y, L, ang, tint = '#D6A253', alpha = 1) {
  const Wd = L * 0.56;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha *= alpha;
  ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.beginPath(); ctx.ellipse(L * 0.03, L * 0.05, L / 2, Wd / 2, 0, 0, 7); ctx.fill();
  // corps légèrement ovoïde (plus large côté germe)
  const g = ctx.createRadialGradient(-L * 0.1, -Wd * 0.2, L * 0.04, 0, 0, L * 0.58);
  g.addColorStop(0, light(tint, 0.38)); g.addColorStop(0.55, tint); g.addColorStop(1, dark(tint, 0.38));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(L * 0.5, 0);
  ctx.bezierCurveTo(L * 0.5, -Wd * 0.52, -L * 0.42, -Wd * 0.58, -L * 0.5, -Wd * 0.05);
  ctx.bezierCurveTo(-L * 0.44, Wd * 0.58, L * 0.5, Wd * 0.52, L * 0.5, 0);
  ctx.fill();
  ctx.strokeStyle = dark(tint, 0.45); ctx.lineWidth = Math.max(0.8, L * 0.012); ctx.stroke();
  // sillon
  ctx.lineCap = 'round';
  ctx.strokeStyle = dark(tint, 0.5); ctx.lineWidth = Math.max(1, L * 0.032);
  ctx.beginPath(); ctx.moveTo(-L * 0.34, Wd * 0.06); ctx.quadraticCurveTo(L * 0.02, Wd * 0.17, L * 0.42, Wd * 0.04); ctx.stroke();
  ctx.strokeStyle = light(tint, 0.45); ctx.lineWidth = Math.max(0.7, L * 0.016); ctx.globalAlpha *= 0.7;
  ctx.beginPath(); ctx.moveTo(-L * 0.3, -Wd * 0.03); ctx.quadraticCurveTo(L * 0.02, Wd * 0.07, L * 0.38, -Wd * 0.04); ctx.stroke();
  ctx.globalAlpha /= 0.7;
  // reflet
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.ellipse(-L * 0.08, -Wd * 0.26, L * 0.22, Wd * 0.08, -0.08, 0, 7); ctx.fill();
  // germe (côté -x, en bas)
  ctx.fillStyle = light(tint, 0.12); ctx.strokeStyle = dark(tint, 0.2); ctx.lineWidth = Math.max(0.5, L * 0.006);
  ctx.beginPath(); ctx.ellipse(-L * 0.39, Wd * 0.16, L * 0.075, Wd * 0.14, -0.7, 0, 7); ctx.fill(); ctx.stroke();
  // brosse (poils au sommet +x)
  if (L > 40) {
    ctx.strokeStyle = light(tint, 0.55); ctx.lineWidth = Math.max(0.6, L * 0.008);
    for (let i = -3; i <= 3; i++) {
      const a = i * 0.16;
      ctx.beginPath(); ctx.moveTo(L * 0.48, i * Wd * 0.04); ctx.lineTo(L * 0.48 + Math.cos(a) * L * 0.07, i * Wd * 0.04 + Math.sin(a) * L * 0.07); ctx.stroke();
    }
  }
  ctx.restore();
}

function polyBlob(r, n, jmin, jmax, rx = 1, ry = 1) {
  const pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + r() * 0.4; const d = lerp(jmin, jmax, r()); pts.push([Math.cos(a) * d * rx, Math.sin(a) * d * ry]); }
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
}
function flake(x, y, s, rot, seed, alpha = 1, floury = 0) { // son : enveloppe brune
  const r = rng(seed);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= alpha;
  polyBlob(r, 8, 0.75, 1.05, s, s * 0.62);
  const g = ctx.createLinearGradient(-s, -s, s, s); g.addColorStop(0, '#B98247'); g.addColorStop(1, '#7A4A22');
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#5E3818'; ctx.lineWidth = Math.max(0.8, s * 0.06); ctx.stroke();
  // nervures
  ctx.strokeStyle = 'rgba(70,40,15,0.55)'; ctx.lineWidth = Math.max(0.6, s * 0.04);
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(-s * 0.6, i * s * 0.18); ctx.lineTo(s * 0.6, i * s * 0.2 + s * 0.05); ctx.stroke(); }
  if (floury > 0) { ctx.fillStyle = `rgba(250,244,228,${floury})`; ctx.beginPath(); ctx.ellipse(s * 0.1, -s * 0.05, s * 0.4, s * 0.22, 0.3, 0, 7); ctx.fill(); }
  ctx.restore();
}
function semoule(x, y, s, rot, seed, alpha = 1, col = '#F2E2B8') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= alpha;
  const r2 = rng(seed);
  polyBlob(r2, 6, 0.6 * s, 1.0 * s);
  const g = ctx.createLinearGradient(-s, -s, s, s); g.addColorStop(0, light(col, 0.5)); g.addColorStop(1, dark(col, 0.12));
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#B99B62'; ctx.lineWidth = Math.max(0.6, s * 0.08); ctx.stroke();
  ctx.restore();
}
function dust(x, y, s, a = 1, col = '255,251,242') {
  ctx.fillStyle = `rgba(${col},${a})`; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill();
}


const YEL2='#FFD23F';
// ---------- pains ----------
function loafPath(L, Hh, kind) {
  ctx.beginPath();
  const n = 60;
  if (kind === 'baguette') {
    for (let i = 0; i <= n; i++) { const s = -1 + 2 * i / n; const y = -Hh * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s), 2.4)), 0.55); ctx.lineTo(s * L / 2, y); }
    for (let i = n; i >= 0; i--) { const s = -1 + 2 * i / n; const y = Hh * 0.35 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s), 3)), 0.4); ctx.lineTo(s * L / 2, y); }
  } else { // bâtard / boule
    const p = kind === 'boule' ? 2.2 : 2.6;
    for (let i = 0; i <= n; i++) { const s = -1 + 2 * i / n; const y = -Hh * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s), p)), 1 / p); ctx.lineTo(s * L / 2, y); }
    for (let i = n; i >= 0; i--) { const s = -1 + 2 * i / n; const y = Hh * 0.28 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s), 4)), 0.3); ctx.lineTo(s * L / 2, y); }
  }
  ctx.closePath();
}
function loaf(x, y, L, Hh, o = {}) {
  const kind = o.kind || 'batard', crust = o.crust || '#C98A3E', seed = o.seed || 1;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  // ombre
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(8, Hh * 0.32, L * 0.5, Hh * 0.18, 0, 0, 7); ctx.fill();
  loafPath(L, Hh, kind);
  let g = ctx.createLinearGradient(0, -Hh, 0, Hh * 0.4);
  g.addColorStop(0, light(crust, 0.22)); g.addColorStop(0.45, crust); g.addColorStop(1, dark(crust, 0.45));
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip();
  g = ctx.createRadialGradient(-L * 0.15, -Hh * 0.7, 5, -L * 0.1, -Hh * 0.5, L * 0.45);
  g.addColorStop(0, 'rgba(255,230,170,0.45)'); g.addColorStop(1, 'rgba(255,230,170,0)'); ctx.fillStyle = g; ctx.fillRect(-L, -Hh * 2, 2 * L, 3 * Hh);
  const r = rng(seed);
  if (o.crackle) { // croûte craquelée (seigle)
    ctx.strokeStyle = 'rgba(230,210,180,0.55)'; ctx.lineWidth = 2;
    for (let i = 0; i < 26; i++) { let px = (r() - 0.5) * L * 0.9, py = -r() * Hh * 0.95; ctx.beginPath(); ctx.moveTo(px, py); for (let k = 0; k < 3; k++) { px += (r() - 0.5) * 50; py += (r() - 0.5) * 30; ctx.lineTo(px, py); } ctx.stroke(); }
  }
  if (o.specks) { for (let i = 0; i < 160; i++) { ctx.fillStyle = `rgba(60,35,15,${0.3 + r() * 0.4})`; ctx.beginPath(); ctx.ellipse((r() - 0.5) * L, -r() * Hh, 2 + r() * 2.5, 1.2 + r(), r() * 3, 0, 7); ctx.fill(); } }
  if (o.flour) { for (let i = 0; i < 260 * o.flour; i++) { const px = (r() - 0.5) * L * 0.95, py = -Hh * (0.4 + 0.6 * r()); ctx.fillStyle = `rgba(250,246,236,${0.25 + r() * 0.5})`; ctx.beginPath(); ctx.arc(px, py, 1.5 + r() * 3.5, 0, 7); ctx.fill(); } }
  // grignes
  const cut = (cx, cy, len, w, ang) => {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
    ctx.beginPath(); ctx.ellipse(0, 0, len / 2, w / 2, 0, 0, 7);
    const gg = ctx.createLinearGradient(0, -w / 2, 0, w / 2); gg.addColorStop(0, '#F6D79A'); gg.addColorStop(1, '#D9A45A');
    ctx.fillStyle = gg; ctx.fill();
    ctx.strokeStyle = dark(crust, 0.35); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, -w * 0.1, len / 2, w / 2, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.restore();
  };
  if (o.score === 'baguette') { for (let i = 0; i < 5; i++) cut(-L * 0.34 + i * L * 0.17, -Hh * 0.62, L * 0.2, Hh * 0.28, -0.32); }
  else if (o.score === 'batard') { for (let i = 0; i < 3; i++) cut(-L * 0.22 + i * L * 0.22, -Hh * 0.62, L * 0.26, Hh * 0.24, -0.4); }
  else if (o.score === 'line') { cut(0, -Hh * 0.62, L * 0.7, Hh * 0.22, 0); }
  else if (o.score === 'cross') { cut(0, -Hh * 0.55, L * 0.6, Hh * 0.2, 0.18); cut(0, -Hh * 0.55, L * 0.35, Hh * 0.2, 1.4); }
  else if (o.score === 'square') { cut(0, -Hh * 0.75, L * 0.42, Hh * 0.14, 0); cut(0, -Hh * 0.3, L * 0.5, Hh * 0.14, 0); cut(-L * 0.2, -Hh * 0.52, Hh * 0.5, Hh * 0.14, 1.45); cut(L * 0.2, -Hh * 0.52, Hh * 0.5, Hh * 0.14, 1.65); }
  ctx.restore();
  loafPath(L, Hh, kind); ctx.strokeStyle = dark(crust, 0.55); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.restore();
}
function croissant(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, s * 0.62, s * 1.2, s * 0.16, 0, 0, 7); ctx.fill();
  const order = [-3, 3, -2, 2, -1, 1, 0];
  order.forEach(k => {
    const ak = Math.abs(k), a = k * 0.42;
    const cx = Math.sin(a) * s * 0.95, cy = (1 - Math.cos(a)) * s * 0.75;
    const w = s * (0.36 - ak * 0.07), h = s * (0.5 - ak * 0.11);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
    const g = ctx.createLinearGradient(0, -h, 0, h); g.addColorStop(0, '#F4BE68'); g.addColorStop(0.55, '#CC7F2E'); g.addColorStop(1, '#8C4C18');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#7A3E12'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = 'rgba(255,240,205,0.45)'; ctx.beginPath(); ctx.ellipse(-w * 0.15, -h * 0.5, w * 0.5, h * 0.18, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(122,62,18,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(w * 0.1, h * 0.1, w * 0.6, h * 0.62, 0, -2.2, 1.0); ctx.stroke();
    ctx.restore();
  });
  ctx.restore();
}
function butter(x, y, s) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0, s * 0.42, s * 1.0, s * 0.14, 0, 0, 7); ctx.fill();
  // papier
  ctx.fillStyle = '#F4F1E8'; ctx.beginPath(); ctx.moveTo(-s * 0.95, -s * 0.05); ctx.lineTo(s * 0.95, -s * 0.05); ctx.lineTo(s * 0.95, s * 0.4); ctx.lineTo(-s * 0.95, s * 0.4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#C9C2B0'; ctx.lineWidth = 2; ctx.stroke();
  // bloc
  ctx.fillStyle = '#F7D86A'; ctx.beginPath(); ctx.moveTo(-s * 0.75, -s * 0.4); ctx.lineTo(s * 0.55, -s * 0.4); ctx.lineTo(s * 0.8, -s * 0.2); ctx.lineTo(s * 0.8, s * 0.1); ctx.lineTo(-s * 0.75, s * 0.1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E8C24A'; ctx.beginPath(); ctx.moveTo(s * 0.55, -s * 0.4); ctx.lineTo(s * 0.8, -s * 0.2); ctx.lineTo(s * 0.8, s * 0.1); ctx.lineTo(s * 0.55, s * 0.1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(-s * 0.6, -s * 0.34, s * 0.9, s * 0.06);
  ctx.strokeStyle = '#B8932A'; ctx.lineWidth = 2; ctx.strokeRect(-s * 0.75, -s * 0.4, s * 1.3, s * 0.5);
  text('BEURRE', -s * 0.1, -s * 0.13, s * 0.2, 900, '#9A6E10');
  ctx.restore();
}
function crossOut(x, y, r, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * 0.7, y - r * 0.7); ctx.lineTo(x + r * 0.7, y + r * 0.7); ctx.stroke(); ctx.restore();
}

// ================= Vidéo 5 : les produits commercialisés (S1.2) =================
function brioche(x, y, s) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, s * 0.05, s * 0.8, s * 0.14, 0, 0, 7); ctx.fill();
  const g = ctx.createLinearGradient(0, -s, 0, 0); g.addColorStop(0, '#B8601E'); g.addColorStop(0.5, '#8E4312'); g.addColorStop(1, '#5E2A0A');
  // corps cannelé
  ctx.beginPath(); ctx.moveTo(-s * 0.7, 0); for (let i = 0; i <= 10; i++) { const a = Math.PI + i / 10 * Math.PI; ctx.lineTo(Math.cos(a) * s * 0.7 + Math.sin(i * Math.PI) * 0, -s * 0.15 + Math.sin(a) * s * 0.45 + (i % 2 ? -8 : 0)); } ctx.lineTo(s * 0.7, 0); ctx.closePath();
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(60,25,5,0.5)'; ctx.lineWidth = 2; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * s * 0.22, -2); ctx.quadraticCurveTo(i * s * 0.25, -s * 0.3, i * s * 0.18, -s * 0.5); ctx.stroke(); }
  // tête
  const g2 = ctx.createRadialGradient(-s * 0.08, -s * 0.78, 2, 0, -s * 0.7, s * 0.3); g2.addColorStop(0, '#E09049'); g2.addColorStop(1, '#7E3A0E');
  ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(0, -s * 0.68, s * 0.24, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,230,180,0.35)'; ctx.beginPath(); ctx.ellipse(-s * 0.2, -s * 0.5, s * 0.25, s * 0.07, -0.2, 0, 7); ctx.fill();
  ctx.restore();
}
function eclair(x, y, s) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, s * 0.12, s * 0.95, s * 0.1, 0, 0, 7); ctx.fill();
  rr(-s * 0.9, -s * 0.3, s * 1.8, s * 0.42, s * 0.2); let g = ctx.createLinearGradient(0, -s * 0.3, 0, s * 0.12); g.addColorStop(0, '#D99A52'); g.addColorStop(1, '#8F5422'); ctx.fillStyle = g; ctx.fill();
  rr(-s * 0.86, -s * 0.36, s * 1.72, s * 0.22, s * 0.11); g = ctx.createLinearGradient(0, -s * 0.36, 0, -s * 0.14); g.addColorStop(0, '#6B3A20'); g.addColorStop(1, '#3E1F0E'); ctx.fillStyle = g; ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; rr(-s * 0.7, -s * 0.33, s * 1.2, s * 0.05, s * 0.03); ctx.fill();
  ctx.restore();
}
function entremets(x, y, s) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, s * 0.04, s * 0.85, s * 0.12, 0, 0, 7); ctx.fill();
  const layers = [['#E9C985', 0.12], ['#FFF3E8', 0.16], ['#E9C985', 0.1], ['#FFF3E8', 0.16]];
  let yy = 0; ctx.fillStyle = '#F2E6D6'; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.75, s * 0.14, 0, 0, Math.PI); ctx.fill();
  layers.forEach(([c, h]) => { ctx.fillStyle = c; ctx.fillRect(-s * 0.75, yy - h * s, s * 1.5, h * s); yy -= h * s; });
  // fraises coupées en façade
  for (let i = 0; i < 7; i++) { const fx = -s * 0.65 + i * s * 0.215; ctx.fillStyle = '#D9363E'; ctx.beginPath(); ctx.moveTo(fx - s * 0.09, -s * 0.12); ctx.quadraticCurveTo(fx, -s * 0.42, fx + s * 0.09, -s * 0.12); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#FFB3B6'; ctx.beginPath(); ctx.ellipse(fx, -s * 0.18, s * 0.03, s * 0.06, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#F4D6DC'; ctx.beginPath(); ctx.ellipse(0, yy, s * 0.75, s * 0.14, 0, 0, 7); ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.fillStyle = '#D9363E'; ctx.beginPath(); ctx.ellipse(-s * 0.3 + i * s * 0.3, yy - s * 0.04, s * 0.09, s * 0.07, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#3E8A3A'; ctx.fillRect(-s * 0.3 + i * s * 0.3 - 4, yy - s * 0.12, 8, 6); }
  ctx.restore();
}
function sandwich(x, y, s) {
  ctx.save(); ctx.translate(x, y);
  loaf(0, 0, s * 1.8, s * 0.32, { kind: 'baguette', crust: '#D3923F', score: 'baguette', seed: 31 });
  ctx.fillStyle = '#6DB33F'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(-s * 0.7 + i * s * 0.17, -s * 0.02, s * 0.1, s * 0.05, Math.sin(i) * 0.4, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#F2A8A0'; rr(-s * 0.75, -s * 0.06, s * 1.5, s * 0.06, 6); ctx.fill();
  ctx.restore();
}
function truffles(x, y, s) {
  ctx.save(); ctx.translate(x, y);
  [[-0.45, 0], [0, 0.05], [0.45, 0], [-0.22, -0.32], [0.22, -0.3]].forEach(([a, b], i) => {
    const g = ctx.createRadialGradient(a * s - s * 0.06, b * s - s * 0.1, 2, a * s, b * s, s * 0.24); g.addColorStop(0, '#7A4A30'); g.addColorStop(1, '#2E180C');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(a * s, b * s, s * 0.22, 0, 7); ctx.fill();
    const r = rng(i + 4); ctx.fillStyle = 'rgba(140,95,70,0.6)'; for (let k = 0; k < 14; k++) { ctx.beginPath(); ctx.arc(a * s + (r() - 0.5) * s * 0.34, b * s + (r() - 0.5) * s * 0.34, 1.6, 0, 7); ctx.fill(); }
  });
  ctx.restore();
}
function badge(x, y, r, col, l1, l2, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= clamp(a * 2); const s = lerp(0.6, 1, eo(a)); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(4, 8, r, 0, 7); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 24; i++) { const an = i / 24 * Math.PI * 2, rr2 = i % 2 ? r : r * 0.92; ctx.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, 7); ctx.stroke();
  text(l1, 0, l2 ? -r * 0.12 : 2, r * (l1.length > 5 ? 0.26 : 0.38), 900, '#fff'); if (l2) text(l2, 0, r * 0.28, r * 0.17, 800, 'rgba(255,255,255,0.9)');
  ctx.restore();
}


function boudin(xc, yc, L, D, rot = 0, col = DOUGH, gloss = 0) {
  ctx.save(); ctx.translate(xc, yc); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(70,40,10,0.28)'; rr(-L / 2 + 6, -D / 2 + 10, L, D, D / 2); ctx.fill();
  rr(-L / 2, -D / 2, L, D, D / 2);
  const g = ctx.createLinearGradient(0, -D / 2, 0, D / 2); g.addColorStop(0, dark(col, 0.08)); g.addColorStop(0.3, light(col, 0.35)); g.addColorStop(0.6, col); g.addColorStop(1, dark(col, 0.3));
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = dark(col, 0.3); ctx.lineWidth = 2.5; ctx.stroke();
  if (gloss > 0) { ctx.fillStyle = `rgba(255,255,255,${0.45 * gloss})`; rr(-L / 2 + D * 0.4, -D * 0.28, L - D * 0.8, D * 0.1, D * 0.05); ctx.fill(); }
  ctx.restore();
}
function sugar(xc, yc, L, D, rot, n, seed, a = 1) {
  if (a <= 0) return; const r = rng(seed);
  ctx.save(); ctx.translate(xc, yc); ctx.rotate(rot);
  for (let i = 0; i < n; i++) { const px = (r() - 0.5) * (L - D * 0.6), py = (r() - 0.5) * D * 0.55, k = clamp(a * n - i);
    if (k <= 0) continue; ctx.save(); ctx.translate(px, py - (1 - k) * 60); ctx.globalAlpha *= k; polyBlob(r, 6, 3, 7); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.strokeStyle = 'rgba(180,180,190,0.9)'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function cuts(xc, yc, L, D, rot, n, a, baked = 0) { // dents faites aux ciseaux
  ctx.save(); ctx.translate(xc, yc); ctx.rotate(rot);
  for (let i = 0; i < n; i++) { const k = clamp(a * n - i); if (k <= 0) continue;
    const x = -L * 0.33 + i * (L * 0.66 / (n - 1)), w = D * 0.16, h = D * 0.36 * (1 + baked * 0.3);
    ctx.globalAlpha = k;
    ctx.beginPath(); ctx.moveTo(x - w, -h / 2); ctx.lineTo(x + w * 0.6, 0); ctx.lineTo(x - w, h / 2); ctx.lineTo(x - w * 0.2, 0); ctx.closePath();
    ctx.fillStyle = baked > 0.5 ? '#F4D9A2' : '#F7E3B8'; ctx.fill(); ctx.strokeStyle = baked > 0.5 ? '#7A3A10' : '#C8862E'; ctx.lineWidth = 2.5; ctx.stroke(); }
  ctx.restore();
}

const DOUGH = '#F1D29A', DEDGE = '#D3A462', BAKED = '#B5631F';

const BLUE = '#5FB0F0', BLUE2 = '#2C78B8', GREEN = '#5FD38D';
function drop(x, y, s, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#5FB0F0'; ctx.strokeStyle = '#2C78B8'; ctx.lineWidth = Math.max(1, s * 0.12);
  ctx.beginPath(); ctx.moveTo(x, y - s * 1.5); ctx.bezierCurveTo(x + s * 0.2, y - s * 0.9, x + s, y - s * 0.3, x + s, y + s * 0.2);
  ctx.arc(x, y + s * 0.2, s, 0, Math.PI); ctx.bezierCurveTo(x - s, y - s * 0.3, x - s * 0.2, y - s * 0.9, x, y - s * 1.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.ellipse(x - s * 0.35, y + s * 0.05, s * 0.18, s * 0.32, 0.3, 0, 7); ctx.fill();
  ctx.restore();
}

// ================= Vidéo 4 : l'eau (S2.1.2) =================

function ripple(x, y, t0, t, max = 120, col = '143,208,255') {
  const dt = t - t0; if (dt < 0 || dt > 1.6) return;
  for (let k = 0; k < 3; k++) { const d = dt - k * 0.18; if (d < 0) continue; const r = d / 1.6 * max; ctx.strokeStyle = `rgba(${col},${(1 - d / 1.6) * 0.8})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.3, 0, 0, 7); ctx.stroke(); }
}
function molecule(x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const hs = [[-0.75, 0.6], [0.75, 0.6]];
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = s * 0.12;
  hs.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(a * s, b * s); ctx.stroke(); });
  const ball = (bx, by, r, c1, c2, l) => { const g = ctx.createRadialGradient(bx - r * 0.35, by - r * 0.35, r * 0.1, bx, by, r); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, r, 0, 7); ctx.fill(); text(l, bx, by + 2, r * 0.8, 900, l === 'O' ? '#fff' : '#2B3A4A'); };
  ball(0, 0, s * 0.55, '#FF8A7A', '#C8392B', 'O');
  hs.forEach(([a, b]) => ball(a * s, b * s, s * 0.36, '#FFFFFF', '#B9C7D6', 'H'));
  ctx.restore();
}
function glass(x, y, w, h, fill, col = 'rgba(95,176,240,0.55)', t = 0) {
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w * 0.4, y); ctx.lineTo(x + w * 0.4, y); ctx.lineTo(x + w / 2, y - h); ctx.closePath();
  ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  ctx.save(); ctx.clip();
  const wy = y - h * fill; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - w, y + 5);
  for (let i = 0; i <= 30; i++) { const xx = x - w / 2 + i / 30 * w; ctx.lineTo(xx, wy + Math.sin(i * 0.6 + t * 3) * 3); }
  ctx.lineTo(x + w, y + 5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x - w * 0.32, y - h, w * 0.07, h);
  ctx.restore();
  ctx.strokeStyle = 'rgba(220,240,255,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w * 0.4, y); ctx.lineTo(x + w * 0.4, y); ctx.lineTo(x + w / 2, y - h); ctx.stroke();
  ctx.restore();
}
function ice(x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rr(-s / 2, -s / 2, s, s, s * 0.16); const g = ctx.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2); g.addColorStop(0, 'rgba(235,248,255,0.95)'); g.addColorStop(1, 'rgba(150,200,235,0.85)'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.moveTo(-s * 0.3, -s * 0.15); ctx.lineTo(-s * 0.05, -s * 0.3); ctx.stroke();
  ctx.restore();
}
function steam(x, y, t, n = 3, h = 120, col = '255,255,255') {
  ctx.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    ctx.strokeStyle = `rgba(${col},0.55)`; ctx.lineWidth = 8;
    ctx.beginPath(); for (let q = 0; q <= 24; q++) { const p = q / 24; ctx.lineTo(x + (k - (n - 1) / 2) * 34 + Math.sin(p * 7 + t * 3 + k) * 10 * p, y - p * h); } ctx.stroke();
  }
}
function bottleW(x, y, s, cap, label, bubbles, t) {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(-s * 0.32, 0); ctx.lineTo(-s * 0.32, -s * 1.1); ctx.quadraticCurveTo(-s * 0.32, -s * 1.4, -s * 0.12, -s * 1.55); ctx.lineTo(-s * 0.12, -s * 1.75); ctx.lineTo(s * 0.12, -s * 1.75); ctx.lineTo(s * 0.12, -s * 1.55); ctx.quadraticCurveTo(s * 0.32, -s * 1.4, s * 0.32, -s * 1.1); ctx.lineTo(s * 0.32, 0); ctx.closePath();
  ctx.fillStyle = 'rgba(160,215,255,0.35)'; ctx.fill(); ctx.strokeStyle = 'rgba(220,240,255,0.85)'; ctx.lineWidth = 3; ctx.stroke();
  if (bubbles) for (let i = 0; i < 9; i++) { const p = frac(t * 0.6 + i / 9); ctx.fillStyle = `rgba(255,255,255,${0.8 * (1 - p)})`; ctx.beginPath(); ctx.arc(-s * 0.2 + (i * 37 % 40) / 100 * s, -p * s * 1.1, 3 + i % 3, 0, 7); ctx.fill(); }
  ctx.fillStyle = cap; ctx.fillRect(-s * 0.15, -s * 1.9, s * 0.3, s * 0.16);
  rr(-s * 0.34, -s * 0.8, s * 0.68, s * 0.34, 6); ctx.fillStyle = '#F4F1EA'; ctx.fill(); text(label, 0, -s * 0.63, s * 0.13, 900, BLUE2);
  ctx.restore();
}
function faucet(x, y, s, t) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#C9D1DB'; rr(-s * 0.9, -s * 1.6, s * 0.3, s * 0.6, 6); ctx.fill();
  rr(-s * 0.9, -s * 1.6, s * 1.1, s * 0.22, s * 0.11); ctx.fill(); rr(s * 0.0, -s * 1.6, s * 0.22, s * 0.5, 6); ctx.fill();
  ctx.fillStyle = '#9AA4B0'; rr(-s * 0.55, -s * 1.85, s * 0.3, s * 0.25, 5); ctx.fill();
  for (let i = 0; i < 10; i++) { const p = frac(t * 1.5 + i / 10); drop(s * 0.11, -s * 1.05 + p * s * 1.05, 5, 1 - sm(0.85, 1, p)); }
  ctx.restore();
}
function gaugeTH(cx, cy, R, val, a) {
  const z = [[0, 15, '#7FD3FF', 'douce'], [15, 30, GREEN, 'idéale'], [30, 50, '#FFB547', 'dure']];
  z.forEach(([v0, v1, c]) => { ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI + v0 / 50 * Math.PI, Math.PI + v1 / 50 * Math.PI); ctx.strokeStyle = c; ctx.lineWidth = 46; ctx.stroke(); });
  z.forEach(([v0, v1, c, n]) => { const am = Math.PI + (v0 + v1) / 100 * Math.PI; text(n, cx + Math.cos(am) * (R + 62), cy + Math.sin(am) * (R + 62), 24, 900, c); });
  [15, 30].forEach(v => { const am = Math.PI + v / 50 * Math.PI; text(v + ' °f', cx + Math.cos(am) * (R - 60), cy + Math.sin(am) * (R - 60), 20, 800, '#fff'); });
  const an = Math.PI + val / 50 * Math.PI;
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(an) * (R - 30), cy + Math.sin(an) * (R - 30)); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, 7); ctx.fill();
}

