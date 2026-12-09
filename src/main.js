// =================== BASE ===================
const ETAPAS = {
 sep:['Tipo de EDO','Separar variables','Integrar ambos lados','Despejar y'],
 lin:['Tipo de EDO','Factor integrante μ(x)','Integrar (μ·y)′','Despejar y'],
 ber:['Tipo de EDO','Cambio de variable','Resolver la lineal en v','Regresar a y'],
 exa:['Tipo de EDO','Comprobar y plantear F','Encontrar h(y)','Solución implícita'],
 pvi:['Tipo de EDO','Planteamiento','Solución general','Aplicar condición inicial']
};
const LVLNAME = {sep:'Separable',lin:'Lineal',ber:'Bernoulli',exa:'Exacta',pvi:'Con condición inicial'};
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const W = 640, H = 360, GROUND = 318;
const cv = $('cv'); let g = cv.getContext('2d');
const D2R = Math.PI/180;
const lerp = (a, b, t) => a + (b - a)*t;
const ease = t => t < .5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2)/2;
const rnd = (a, b) => a + Math.random()*(b - a);

// =================== LUCHADORES ===================
const FIGHTERS = [
 {id:'axel', name:'AXEL', style:'Boxeo callejero', skin:'#c98a5e', hair:'#16100c', hairS:'spiky', top:'#f2c230', top2:'#1f4fa8', arm:'sleeveless', pants:'#26314f', leg:'pants', shoe:'#e8e8e8', glove:'#d02a22', aura:'#ffb22e', sc:1, bulk:1, extra:'stripe'},
 {id:'nayra', name:'NAYRA', style:'Capoeira andina', skin:'#a8704a', hair:'#0c0806', hairS:'braid', top:'#7a2fb8', top2:'#e23b6a', arm:'sleeveless', pants:'#efe6d2', leg:'pants', shoe:'#a8704a', glove:'#efe6d2', aura:'#d07dff', sc:.95, bulk:.88, extra:'sash'},
 {id:'tensor', name:'TENSOR', style:'Lucha académica', skin:'#e0b08a', hair:'#e8e8e8', hairS:'bald', top:'#f4f4f4', top2:'#38e1ff', arm:'coat', pants:'#3a2a6a', leg:'pants', shoe:'#2a1a12', glove:'#e0b08a', aura:'#38e1ff', sc:1.08, bulk:1.3, extra:'coat'},
 {id:'mika', name:'MIKA', style:'Kickboxing eléctrico', skin:'#f1c9a5', hair:'#2fb5ff', hairS:'short', top:'#18181f', top2:'#4dffb0', arm:'sleeveless', pants:'#ff7a1a', leg:'shorts', shoe:'#18181f', glove:'#ffffff', aura:'#4dffb0', sc:.97, bulk:.92, extra:'none'}
];
const ALT = {axel:{top:'#e8e8e8', top2:'#d02a22', pants:'#1a1a1a', glove:'#1f4fa8'}, nayra:{top:'#1f8a5a', top2:'#ffd23f', pants:'#2a2a3a'}, tensor:{top:'#1a1a1a', top2:'#ff4d5e', pants:'#c0c0c0'}, mika:{top:'#ffffff', top2:'#ff4d5e', pants:'#2fb5ff', hair:'#ff4d9e'}};
function charDef(i, alt) { const b = FIGHTERS[i]; return alt ? {...b, ...ALT[b.id]} : b; }
function shadeC(hex, f) { // f<0 oscurece, f>0 aclara
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, gg = (n >> 8) & 255, b = n & 255;
  if (f < 0) { r *= 1 + f; gg *= 1 + f; b *= 1 + f; } else { r += (255 - r)*f; gg += (255 - gg)*f; b += (255 - b)*f; }
  return `rgb(${r|0},${gg|0},${b|0})`;
}

// =================== POSES (grados) ===================
const P_ = (o) => o;
const POSE = {
 G:  P_({t:12, h:-6, bs:35, be:115, fs:62, fe:93, bh:-24, bk:8, fh:30, fk:28}),
 G2: P_({t:14, h:-4, bs:38, be:112, fs:58, fe:97, bh:-24, bk:12, fh:30, fk:33}),
 D1: P_({t:24, h:-8, bs:25, be:110, fs:70, fe:85, bh:-42, bk:30, fh:48, fk:55, air:3}),
 D2: P_({t:24, h:-8, bs:30, be:105, fs:66, fe:88, bh:30, bk:60, fh:-20, fk:20, air:1}),
 BK: P_({t:-6, h:0, bs:20, be:120, fs:45, fe:100, bh:-30, bk:30, fh:25, fk:15}),
 J:  P_({t:20, h:-4, bs:40, be:112, fs:90, fe:2, bh:-30, bk:8, fh:34, fk:26}),
 C:  P_({t:32, h:-2, bs:90, be:2, fs:48, fe:112, bh:-36, bk:6, fh:36, fk:30}),
 U0: P_({t:34, h:4, bs:18, be:40, fs:52, fe:100, bh:-22, bk:70, fh:58, fk:90}),
 U1: P_({t:-12, h:-14, bs:172, be:6, fs:62, fe:110, bh:-8, bk:30, fh:40, fk:75, air:34}),
 K0: P_({t:-8, h:-4, bs:20, be:120, fs:48, fe:102, bh:-6, bk:6, fh:96, fk:125}),
 K1: P_({t:-30, h:4, bs:-5, be:100, fs:30, fe:96, bh:-10, bk:4, fh:118, fk:8}),
 LK1:P_({t:10, h:-6, bs:35, be:115, fs:60, fe:95, bh:-18, bk:14, fh:72, fk:4}),
 S0: P_({t:40, h:-10, bs:30, be:60, fs:40, fe:60, bh:-30, bk:90, fh:50, fk:80}),
 S1: P_({t:62, h:-24, bs:40, be:50, fs:18, fe:8, bh:-55, bk:115, fh:86, fk:-4}),
 E0: P_({t:-8, h:-6, bs:-62, be:28, fs:-48, fe:34, bh:-32, bk:16, fh:36, fk:34}),
 E1: P_({t:24, h:-6, bs:86, be:2, fs:92, fe:-2, bh:-38, bk:6, fh:42, fk:40}),
 FK: P_({t:-18, h:-6, bs:-25, be:95, fs:40, fe:110, bh:-30, bk:105, fh:82, fk:-4, air:46}),
 FK2:P_({t:18, h:-6, bs:60, be:90, fs:-20, fe:95, bh:90, bk:-4, fh:-30, fk:100, air:52}),
 H:  P_({t:-28, h:-26, bs:-15, be:35, fs:15, fe:45, bh:-40, bk:20, fh:18, fk:12}),
 KD1:P_({t:-24, h:-20, bs:-60, be:30, fs:-40, fe:20, bh:20, bk:40, fh:40, fk:30, rot:-55, air:30}),
 KD2:P_({t:-4, h:14, bs:-80, be:10, fs:-60, fe:20, bh:10, bk:10, fh:24, fk:30, rot:-88}),
 UPC:P_({t:40, h:0, bs:20, be:80, fs:50, fe:80, bh:-20, bk:100, fh:60, fk:110}),
 V:  P_({t:-6, h:-18, bs:176, be:8, fs:20, fe:-150, bh:-16, bk:4, fh:16, fk:6}),
 V2: P_({t:-8, h:-22, bs:170, be:16, fs:20, fe:-150, bh:-16, bk:4, fh:16, fk:6, air:2}),
 T:  P_({t:0, h:12, bs:-40, be:-80, fs:40, fe:-80, bh:-16, bk:6, fh:18, fk:8}),
 B:  P_({t:6, h:-10, bs:72, be:112, fs:82, fe:100, bh:-30, bk:14, fh:32, fk:30})
};
const KEYS = ['t','h','bs','be','fs','fe','bh','bk','fh','fk','rot','air'];
function mixPose(a, b, t) { const o = {}; for (const k of KEYS) o[k] = lerp(a[k] || 0, b[k] || 0, t); return o; }

// =================== ANIMACIONES ===================
// [duración, pose, evento]
const ANIM = {
 idle: {loop: true, f: [[.55, 'G'], [.55, 'G2']]},
 dash: {loop: true, f: [[.1, 'D1'], [.1, 'D2']]},
 back: {loop: true, f: [[.12, 'BK'], [.12, 'G']]},
 jab: {f: [[.06, 'G'], [.06, 'J', {hit: 'fhand', p: 1}], [.18, 'J'], [.14, 'G']]},
 lowkick: {f: [[.08, 'K0'], [.06, 'LK1', {hit: 'ffoot', p: 1}], [.18, 'LK1'], [.14, 'G']]},
 kick: {f: [[.12, 'K0'], [.07, 'K1', {hit: 'ffoot', p: 2}], [.26, 'K1'], [.14, 'K0'], [.14, 'G']]},
 upper: {f: [[.14, 'U0'], [.07, 'U1', {hit: 'bhand', p: 2, launch: 1}], [.32, 'U1'], [.2, 'G']]},
 sweep: {f: [[.1, 'S0'], [.08, 'S1', {hit: 'ffoot', p: 2, kd: 1}], [.32, 'S1'], [.2, 'UPC'], [.14, 'G']]},
 combo: {f: [[.06, 'J', {hit: 'fhand', p: 1}], [.13, 'J'], [.05, 'G'], [.06, 'C', {hit: 'bhand', p: 1}], [.13, 'C'], [.13, 'U0'], [.07, 'U1', {hit: 'bhand', p: 3, launch: 1, fin: 1}], [.42, 'U1'], [.22, 'G']]},
 wave: {f: [[.55, 'E0', {charge: 1}], [.08, 'E1', {proj: 1}], [.7, 'E1'], [.25, 'G']]},
 tornado: {f: [[.12, 'U0'], [.09, 'FK', {hit: 'ffoot', p: 1}], [.09, 'FK2', {hit: 'bfoot', p: 1}], [.09, 'FK', {hit: 'ffoot', p: 3, kd: 1, fin: 1}], [.32, 'FK'], [.2, 'UPC'], [.14, 'G']]},
 clash: {f: [[.06, 'G'], [.07, 'C', {clash: 1}], [.32, 'C'], [.2, 'G']]},
 hurt: {f: [[.07, 'H'], [.26, 'H'], [.2, 'G']]},
 kd: {f: [[.28, 'KD1'], [.55, 'KD2'], [.3, 'UPC'], [.2, 'G']]},
 ko: {hold: true, f: [[.4, 'KD1'], [3, 'KD2']]},
 win: {loop: true, f: [[.4, 'V'], [.4, 'V2']]},
 shrug: {f: [[.25, 'T'], [.7, 'T'], [.25, 'G']]},
 block: {f: [[.06, 'B'], [.35, 'B'], [.2, 'G']]}
};
const MOVES = {
 combo:   {name:'COMBO INTEGRAL', tier:'super', anim:'combo', range:70, dur:5.4},
 wave:    {name:'ONDA DE LAPLACE', tier:'super', anim:'wave', range:0, dur:5.4},
 tornado: {name:'TORNADO DE EULER', tier:'super', anim:'tornado', range:84, dur:5.4},
 kick:    {name:'PATADA DIFERENCIAL', tier:'heavy', anim:'kick', range:92, dur:3.8},
 upper:   {name:'GANCHO SEPARABLE', tier:'heavy', anim:'upper', range:66, dur:3.8},
 sweep:   {name:'BARRIDA DE BERNOULLI', tier:'heavy', anim:'sweep', range:86, dur:3.8},
 jab:     {name:'JAB RÁPIDO', tier:'light', anim:'jab', range:70, dur:3.2},
 lowkick: {name:'PATADA BAJA', tier:'light', anim:'lowkick', range:82, dur:3.2}
};
const TIER = {super: ['combo','wave','tornado'], heavy: ['kick','upper','sweep'], light: ['jab','lowkick']};
const DMG = {super: 28, heavy: 18, light: 10};

// =================== ESQUELETO Y DIBUJO ===================
let SOLID = null; // relleno sólido (destello blanco / cuadro de impacto)
function joints(ch, p) {
  const s = ch.sc, L = {to: 44*s, ne: 6*s, hr: 12*s, ua: 25*s, fa: 23*s, th: 31*s, sh: 31*s, ft: 12*s};
  const dv = a => [Math.sin(a*D2R), Math.cos(a*D2R)];
  const hip = [0, 0], t = p.t, u = [Math.sin(t*D2R), -Math.cos(t*D2R)];
  const sh = [hip[0] + u[0]*L.to, hip[1] + u[1]*L.to];
  const hu = [Math.sin((t + p.h)*D2R), -Math.cos((t + p.h)*D2R)];
  const head = [sh[0] + hu[0]*(L.ne + L.hr), sh[1] + hu[1]*(L.ne + L.hr)];
  const arm = (s0, e0, off) => { const o = [sh[0] + off, sh[1] + 2]; const a = dv(s0), b = dv(s0 + e0); const el = [o[0] + a[0]*L.ua, o[1] + a[1]*L.ua]; const ha = [el[0] + b[0]*L.fa, el[1] + b[1]*L.fa]; return [o, el, ha]; };
  const leg = (h0, k0, off) => { const o = [hip[0] + off, hip[1]]; const a = dv(h0), b = dv(h0 - k0), c = dv(h0 - k0 + 90); const kn = [o[0] + a[0]*L.th, o[1] + a[1]*L.th]; const an = [kn[0] + b[0]*L.sh, kn[1] + b[1]*L.sh]; const ft = [an[0] + c[0]*L.ft, an[1] + c[1]*L.ft]; return [o, kn, an, ft]; };
  const J = {hip, sh, head, u, hu, L, ba: arm(p.bs, p.be, -4*s), fa: arm(p.fs, p.fe, 2*s), bl: leg(p.bh, p.bk, -3*s), fl: leg(p.fh, p.fk, 3*s)};
  // rotación global
  if (p.rot) { const c = Math.cos(p.rot*D2R), sn = Math.sin(p.rot*D2R); const R = q => { const x = q[0], y = q[1]; q[0] = x*c - y*sn; q[1] = x*sn + y*c; }; [J.sh, J.head, ...J.ba, ...J.fa, ...J.bl, ...J.fl].forEach(R); const r = q => [q[0]*c - q[1]*sn, q[0]*sn + q[1]*c]; J.u = r(J.u); J.hu = r(J.hu); }
  // apoyo en el suelo
  let maxY = -1e9; [J.bl[2], J.bl[3], J.fl[2], J.fl[3], J.head, J.sh, J.ba[2], J.fa[2], J.bl[1], J.fl[1]].forEach(q => { maxY = Math.max(maxY, q[1]); });
  J.lift = -maxY - (p.air || 0)*s;
  return J;
}
function capsule(a, b, w1, w2, col, light) {
  const dx = b[0] - a[0], dy = b[1] - a[1], th = Math.atan2(dy, dx), n = [-Math.sin(th), Math.cos(th)];
  g.beginPath();
  g.moveTo(a[0] - n[0]*w1, a[1] - n[1]*w1); g.lineTo(b[0] - n[0]*w2, b[1] - n[1]*w2);
  g.arc(b[0], b[1], w2, th - Math.PI/2, th + Math.PI/2);
  g.lineTo(a[0] + n[0]*w1, a[1] + n[1]*w1);
  g.arc(a[0], a[1], w1, th + Math.PI/2, th + Math.PI*1.5);
  g.closePath();
  g.lineWidth = 2.4; g.strokeStyle = SOLID || '#120a14'; g.stroke();
  if (SOLID) { g.fillStyle = SOLID; g.fill(); return; }
  const mx = (a[0] + b[0])/2, my = (a[1] + b[1])/2, w = Math.max(w1, w2);
  const up = n[1] < 0 ? 1 : -1;
  const gr = g.createLinearGradient(mx + n[0]*w*up, my + n[1]*w*up, mx - n[0]*w*up, my - n[1]*w*up);
  gr.addColorStop(0, shadeC(col, light ? .35 : .25)); gr.addColorStop(.45, col); gr.addColorStop(1, shadeC(col, -.42));
  g.fillStyle = gr; g.fill();
}
function blob(x, y, r, col, rr) {
  g.beginPath(); g.ellipse(x, y, r, rr || r, 0, 0, Math.PI*2);
  g.lineWidth = 2.2; g.strokeStyle = SOLID || '#120a14'; g.stroke();
  if (SOLID) { g.fillStyle = SOLID; g.fill(); return; }
  const gr = g.createRadialGradient(x - r*.4, y - r*.45, r*.15, x, y, r*1.1);
  gr.addColorStop(0, shadeC(col, .35)); gr.addColorStop(.55, col); gr.addColorStop(1, shadeC(col, -.4));
  g.fillStyle = gr; g.fill();
}
function drawFighter(ctx, F, pose, x, y, dir, opt = {}) {
  const prev = g; g = ctx;
  const ch = F.c, J = joints(ch, pose), s = ch.sc, bk = ch.bulk;
  ctx.save(); ctx.translate(x, y + J.lift); ctx.scale(dir, 1);
  if (opt.solid) SOLID = opt.solid;
  const skin = ch.skin;
  // brazo trasero
  const armCol = i => ch.arm === 'sleeveless' ? skin : ch.arm === 'coat' ? (i === 0 ? ch.top : skin) : ch.top;
  const drawArm = (A, back) => {
    capsule(A[0], A[1], 6.2*s*bk, 5.2*s*bk, back ? shadeC(armCol(0), -.18) : armCol(0), !back);
    capsule(A[1], A[2], 5.2*s*bk, 4.6*s*bk, back ? shadeC(armCol(1), -.18) : armCol(1), !back);
    if (ch.arm === 'coat') { /* puño de la bata */ capsule(A[1], [lerp(A[1][0], A[2][0], .2), lerp(A[1][1], A[2][1], .2)], 5.8*s*bk, 5.4*s*bk, back ? shadeC(ch.top, -.2) : ch.top, 1); }
    blob(A[2][0], A[2][1], 6.4*s*(bk*.4 + .6), back ? shadeC(ch.glove, -.2) : ch.glove);
  };
  const legCol = (i) => ch.leg === 'shorts' && i === 1 ? skin : ch.pants;
  const drawLeg = (Lg, back) => {
    const dk = c => back ? shadeC(c, -.2) : c;
    capsule(Lg[0], Lg[1], 8.6*s*bk, 6.6*s*bk, dk(legCol(0)), !back);
    capsule(Lg[1], Lg[2], 6.4*s*bk, 4.8*s*bk, dk(legCol(1)), !back);
    if (ch.leg === 'shorts') capsule(Lg[0], [lerp(Lg[0][0], Lg[1][0], .75), lerp(Lg[0][1], Lg[1][1], .75)], 9.4*s*bk, 8.2*s*bk, dk(ch.pants), !back);
    capsule(Lg[2], Lg[3], 4.8*s, 4*s, dk(ch.shoe), !back);
  };
  drawArm(J.ba, true);
  drawLeg(J.bl, true);
  // torso
  const u = J.u, pn = [-u[1], u[0]]; // pn apunta al frente
  const wh = 11*s*bk, ws = 15*s*bk, hp = J.hip, shp = J.sh;
  if (ch.extra === 'coat') { // faldón de la bata
    ctx.beginPath(); ctx.moveTo(hp[0] - pn[0]*wh - 2, hp[1] - pn[1]*wh); ctx.lineTo(hp[0] - pn[0]*(wh + 6) - u[0]*-26, hp[1] + 26); ctx.lineTo(hp[0] + pn[0]*(wh - 2) + 4, hp[1] + 24); ctx.lineTo(hp[0] + pn[0]*wh, hp[1]); ctx.closePath();
    ctx.lineWidth = 2.2; ctx.strokeStyle = SOLID || '#120a14'; ctx.stroke(); ctx.fillStyle = SOLID || shadeC(ch.top, -.12); ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(hp[0] - pn[0]*wh, hp[1] - pn[1]*wh);
  ctx.quadraticCurveTo(hp[0] - pn[0]*(wh + 3) + u[0]*20, hp[1] - pn[1]*(wh + 3) + u[1]*20, shp[0] - pn[0]*ws, shp[1] - pn[1]*ws);
  ctx.quadraticCurveTo(shp[0] + u[0]*7, shp[1] + u[1]*7, shp[0] + pn[0]*ws, shp[1] + pn[1]*ws);
  ctx.quadraticCurveTo(hp[0] + pn[0]*(wh + 5) + u[0]*24, hp[1] + pn[1]*(wh + 5) + u[1]*24, hp[0] + pn[0]*wh, hp[1] + pn[1]*wh);
  ctx.closePath();
  ctx.lineWidth = 2.4; ctx.strokeStyle = SOLID || '#120a14'; ctx.stroke();
  if (SOLID) { ctx.fillStyle = SOLID; ctx.fill(); }
  else {
    const gr = ctx.createLinearGradient(hp[0] + pn[0]*ws, hp[1] + pn[1]*ws, hp[0] - pn[0]*ws, hp[1] - pn[1]*ws);
    gr.addColorStop(0, shadeC(ch.top, .3)); gr.addColorStop(.5, ch.top); gr.addColorStop(1, shadeC(ch.top, -.45));
    ctx.fillStyle = gr; ctx.fill();
    ctx.save(); ctx.clip();
    if (ch.extra === 'stripe') { ctx.strokeStyle = ch.top2; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(hp[0] + pn[0]*4, hp[1] + pn[1]*4); ctx.lineTo(shp[0] + pn[0]*6, shp[1] + pn[1]*6); ctx.stroke(); }
    if (ch.extra === 'coat') { ctx.fillStyle = ch.top2; ctx.globalAlpha = .9; ctx.beginPath(); ctx.moveTo(shp[0] + pn[0]*10, shp[1] + pn[1]*10); ctx.lineTo(hp[0] + pn[0]*6, hp[1] + pn[1]*6); ctx.lineTo(hp[0] + pn[0]*12, hp[1] + pn[1]*12); ctx.lineTo(shp[0] + pn[0]*15, shp[1] + pn[1]*15); ctx.fill(); ctx.globalAlpha = 1; ctx.fillStyle = '#1a1a2a'; ctx.fillRect(shp[0] - 3 + pn[0]*4, shp[1] + 10, 5, 6); }
    // abdomen / pecho
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(lerp(hp[0], shp[0], .55) + pn[0]*2, lerp(hp[1], shp[1], .55)); ctx.lineTo(lerp(hp[0], shp[0], .55) + pn[0]*12, lerp(hp[1], shp[1], .55) + pn[1]*12); ctx.stroke();
    ctx.restore();
    // cinturón
    ctx.strokeStyle = ch.extra === 'sash' ? ch.top2 : '#1a120a'; ctx.lineWidth = ch.extra === 'sash' ? 5 : 3.2;
    ctx.beginPath(); ctx.moveTo(hp[0] - pn[0]*wh + u[0]*3, hp[1] - pn[1]*wh + u[1]*3); ctx.lineTo(hp[0] + pn[0]*(wh + 1) + u[0]*3, hp[1] + pn[1]*(wh + 1) + u[1]*3); ctx.stroke();
    if (ch.extra === 'sash') { ctx.fillStyle = ch.top2; ctx.beginPath(); const sx = hp[0] - pn[0]*wh, sy = hp[1] - pn[1]*wh; ctx.moveTo(sx, sy); ctx.lineTo(sx - 6 + Math.sin(performance.now()/180)*2, sy + 14); ctx.lineTo(sx - 1, sy + 13); ctx.fill(); }
  }
  // pelvis
  capsule([hp[0] - pn[0]*6, hp[1] - pn[1]*6 + 3], [hp[0] + pn[0]*6, hp[1] + pn[1]*6 + 3], 8.6*s*bk, 8.6*s*bk, ch.pants, 1);
  drawLeg(J.fl, false);
  // cabeza
  drawHead(ctx, ch, J, opt);
  drawArm(J.fa, false);
  ctx.restore();
  SOLID = null; g = prev;
  return J;
}
function drawHead(ctx, ch, J, opt) {
  const [hx, hy] = J.head, r = J.L.hr, hu = J.hu, fw = [-hu[1], hu[0]];
  const P = (a, b) => [hx + fw[0]*a + hu[0]*b, hy + fw[1]*a + hu[1]*b]; // a: hacia la cara, b: hacia arriba
  // cuello
  capsule(J.sh, P(-1, -r*.6), 5.2*ch.sc*ch.bulk, 4.6*ch.sc, ch.skin, 1);
  // trenza por detrás
  if (ch.hairS === 'braid') { const t = performance.now()/300; let q = P(-r*.8, r*.1); for (let i = 0; i < 5; i++) { const n = [q[0] - 4 - i*.5, q[1] + 7 + Math.sin(t + i)*1.2]; capsule(q, n, 4 - i*.4, 3.6 - i*.4, ch.hair, 0); q = n; } }
  blob(hx, hy, r*.92, ch.skin, r);
  if (SOLID) { return; }
  // oreja
  const e = P(-r*.15, -r*.05); ctx.fillStyle = shadeC(ch.skin, -.18); ctx.beginPath(); ctx.ellipse(e[0], e[1], 2.4, 3.2, 0, 0, 7); ctx.fill();
  // cabello
  ctx.fillStyle = ch.hair; ctx.strokeStyle = '#120a14'; ctx.lineWidth = 2;
  if (ch.hairS === 'spiky') { ctx.beginPath(); const pts = [[-r*1.05, -r*.1], [-r*1.3, r*.5], [-r*.7, r*.75], [-r*.75, r*1.25], [-r*.1, r*1.0], [r*.1, r*1.45], [r*.45, r*.95], [r*.95, r*1.15], [r*.8, r*.55], [r*.95, r*.3], [r*.3, r*.45], [-r*.2, r*.2]]; pts.forEach((q, i) => { const p = P(q[0], q[1]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.stroke(); ctx.fill(); }
  if (ch.hairS === 'braid' || ch.hairS === 'short') { ctx.beginPath(); const pts = ch.hairS === 'short' ? [[-r*1.0, -r*.35], [-r*1.05, r*.5], [-r*.4, r*1.05], [r*.5, r*.95], [r*1.0, r*.4], [r*.95, -r*.05], [r*.55, r*.25], [r*.2, r*.15], [-r*.3, r*.3], [-r*.55, -r*.4]] : [[-r*1.0, -r*.2], [-r*.95, r*.6], [-r*.2, r*1.05], [r*.6, r*.85], [r*.95, r*.3], [r*.4, r*.45], [-r*.3, r*.35], [-r*.55, -r*.1]]; pts.forEach((q, i) => { const p = P(q[0], q[1]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.25)'; const hl = P(-r*.1, r*.75); ctx.fillRect(hl[0] - 3, hl[1] - 1, 6, 2); }
  if (ch.hairS === 'bald') { ctx.fillStyle = 'rgba(255,255,255,.45)'; const hl = P(-r*.2, r*.7); ctx.beginPath(); ctx.ellipse(hl[0], hl[1], 4, 2, 0, 0, 7); ctx.fill(); ctx.fillStyle = ch.hair; const s1 = P(-r*.85, r*.05); ctx.beginPath(); ctx.ellipse(s1[0], s1[1], 3, 5, 0, 0, 7); ctx.fill();
    // barba
    ctx.beginPath(); [[-r*.35, -r*.25], [-r*.1, -r*1.25], [r*.55, -r*1.05], [r*.95, -r*.45], [r*.8, -r*.2], [r*.2, -r*.45]].forEach((q, i) => { const p = P(q[0], q[1]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = ch.hair; ctx.stroke(); ctx.fill(); }
  // ojo, ceja y boca
  const eye = P(r*.5, r*.12); ctx.fillStyle = '#fff'; ctx.fillRect(eye[0] - 2, eye[1] - 1.6, 4.2, 3.2); ctx.fillStyle = '#120a14'; ctx.fillRect(eye[0] + .4, eye[1] - 1.4, 2, 2.8);
  const b1 = P(r*.2, r*.42), b2 = P(r*.85, r*.28); ctx.strokeStyle = ch.hairS === 'bald' ? '#cfcfcf' : '#120a14'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(b1[0], b1[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke();
  if (ch.hairS === 'bald') { ctx.strokeStyle = '#120a14'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(eye[0] + .5, eye[1], 4, 0, 7); ctx.stroke(); }
  const m1 = P(r*.55, -r*.48), m2 = P(r*.9, -r*.42); ctx.strokeStyle = '#5a2020'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(m1[0], m1[1]); ctx.lineTo(m2[0], m2[1]); ctx.stroke();
  const n1 = P(r*1.0, r*.0); ctx.fillStyle = shadeC(ch.skin, -.25); ctx.fillRect(n1[0] - 1, n1[1] - 2, 2, 3);
}

// =================== ESCENARIO: PLAZA DE QUITO AL ATARDECER ===================
function off(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); fn(x, w, h); return c; }
const SKY = off(820, 300, (x, w, h) => {
  const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a1450'); gr.addColorStop(.35, '#8a2a6a'); gr.addColorStop(.62, '#f05a3a'); gr.addColorStop(.85, '#ffb347'); gr.addColorStop(1, '#ffd98a');
  x.fillStyle = gr; x.fillRect(0, 0, w, h);
  // sol
  const sg = x.createRadialGradient(560, 210, 4, 560, 210, 90); sg.addColorStop(0, 'rgba(255,250,210,1)'); sg.addColorStop(.25, 'rgba(255,220,140,.9)'); sg.addColorStop(1, 'rgba(255,160,80,0)');
  x.fillStyle = sg; x.fillRect(440, 100, 260, 220);
  // nubes estilizadas en bandas
  x.fillStyle = 'rgba(255,190,150,.55)'; [[60,70,180],[300,40,140],[600,90,200],[420,130,120]].forEach(([cx, cy, cw]) => { for (let i = 0; i < 4; i++) { x.beginPath(); x.ellipse(cx + i*cw/4, cy - (i % 2)*5, cw/3.2, 7, 0, 0, 7); x.fill(); } });
  x.fillStyle = 'rgba(120,40,110,.45)'; [[150,100,160],[520,60,150]].forEach(([cx, cy, cw]) => { x.beginPath(); x.ellipse(cx, cy, cw/2, 5, 0, 0, 7); x.fill(); });
  for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(255,255,255,.7)'; x.fillRect(Math.random()*w, Math.random()*60, 1, 1); }
});
const MOUNT = off(900, 300, (x, w) => {
  x.fillStyle = '#6a3a7a'; x.beginPath(); x.moveTo(0, 300); [[0,190],[90,150],[170,120],[230,96],[270,104],[330,140],[420,170],[520,150],[600,118],[650,128],[720,165],[820,150],[900,175],[900,300]].forEach(p => x.lineTo(p[0], p[1])); x.fill();
  x.fillStyle = '#7d4a86'; x.beginPath(); x.moveTo(170, 120); x.lineTo(230, 96); x.lineTo(260, 112); x.lineTo(215, 130); x.fill();
  x.fillStyle = '#4e2a64'; x.beginPath(); x.moveTo(0, 300); [[0,220],[120,200],[240,214],[380,196],[500,210],[640,190],[780,212],[900,200],[900,300]].forEach(p => x.lineTo(p[0], p[1])); x.fill();
});
const HILL = off(900, 300, (x) => {
  // colina con estatua alada (silueta)
  x.fillStyle = '#3a1e50'; x.beginPath(); x.moveTo(520, 300); x.quadraticCurveTo(600, 190, 690, 196); x.quadraticCurveTo(760, 200, 840, 300); x.fill();
  x.fillStyle = '#2a1440'; x.fillRect(683, 168, 8, 26); x.beginPath(); x.moveTo(687, 150); x.lineTo(681, 168); x.lineTo(693, 168); x.fill(); x.beginPath(); x.arc(687, 148, 3, 0, 7); x.fill();
  x.beginPath(); x.moveTo(684, 160); x.lineTo(668, 150); x.lineTo(672, 164); x.fill(); x.beginPath(); x.moveTo(690, 160); x.lineTo(706, 150); x.lineTo(702, 164); x.fill();
  for (let i = 0; i < 70; i++) { x.fillStyle = Math.random() < .5 ? '#ffd98a' : '#ffb347'; x.fillRect(540 + Math.random()*280, 230 + Math.random()*60, 1, 1); }
  x.fillStyle = '#331a48'; x.fillRect(0, 262, 900, 40);
  for (let i = 0; i < 160; i++) { x.fillStyle = Math.random() < .6 ? '#ffcf7a' : '#fff0c0'; x.fillRect(Math.random()*900, 240 + Math.random()*50, 1, 1); }
});
const CITY = off(1000, 300, (x) => {
  // fila de casas coloniales y una iglesia
  const base = 278;
  const house = (x0, w, hgt, wall) => {
    x.fillStyle = wall; x.fillRect(x0, base - hgt, w, hgt);
    x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(x0 + w - 6, base - hgt, 6, hgt);
    x.fillStyle = '#a8392a'; x.beginPath(); x.moveTo(x0 - 6, base - hgt); x.lineTo(x0 + w/2, base - hgt - 16); x.lineTo(x0 + w + 6, base - hgt); x.fill();
    x.fillStyle = '#7a2418'; x.fillRect(x0 - 6, base - hgt - 2, w + 12, 3);
    for (let r = 0; r < Math.floor((hgt - 20)/30); r++) for (let c = 0; c < Math.floor(w/22); c++) {
      const wx = x0 + 8 + c*22, wy = base - hgt + 12 + r*30, lit = Math.random() < .6;
      x.fillStyle = '#3a2214'; x.fillRect(wx - 1, wy - 1, 12, 18); x.fillStyle = lit ? '#ffcf6a' : '#5a3a5a'; x.fillRect(wx, wy, 10, 16);
      x.fillStyle = '#5a3418'; x.fillRect(wx - 3, wy + 15, 16, 3); for (let k = 0; k < 4; k++) x.fillRect(wx - 2 + k*4, wy + 10, 1, 5);
    }
  };
  const walls = ['#f2e8d8','#e8d2b0','#f4ddc8','#dfe6ee','#f0d8a8'];
  let xx = 0; while (xx < 1000) { const w = 50 + Math.random()*40, hg = 70 + Math.random()*40; if (xx > 400 && xx < 420) xx = 560; house(xx, w, hg, walls[(xx/7 | 0) % walls.length]); xx += w + 10; }
  // iglesia
  const cx = 470; x.fillStyle = '#efe2c8'; x.fillRect(cx - 70, base - 130, 140, 130); x.fillStyle = 'rgba(0,0,0,.15)'; x.fillRect(cx + 50, base - 130, 20, 130);
  [[-62, 0], [42, 0]].forEach(([o]) => { x.fillStyle = '#e8d8b8'; x.fillRect(cx + o, base - 190, 20, 190); x.fillStyle = '#c8b898'; x.fillRect(cx + o, base - 190, 20, 4); x.fillStyle = '#3a2214'; x.beginPath(); x.arc(cx + o + 10, base - 165, 6, Math.PI, 0); x.fill(); x.fillRect(cx + o + 4, base - 165, 12, 12); x.fillStyle = '#d0a040'; x.fillRect(cx + o + 8, base - 168, 4, 5); x.fillStyle = '#5a7a9a'; x.beginPath(); x.moveTo(cx + o - 2, base - 190); x.lineTo(cx + o + 10, base - 216); x.lineTo(cx + o + 22, base - 190); x.fill(); x.fillStyle = '#ffd23f'; x.fillRect(cx + o + 9, base - 226, 2, 10); x.fillRect(cx + o + 6, base - 222, 8, 2); });
  x.fillStyle = '#4e7aa0'; x.beginPath(); x.arc(cx, base - 130, 30, Math.PI, 0); x.fill(); x.fillStyle = 'rgba(255,255,255,.25)'; x.beginPath(); x.arc(cx - 8, base - 140, 12, Math.PI, 1.6*Math.PI); x.fill();
  x.fillStyle = '#ffd23f'; x.fillRect(cx - 1, base - 176, 2, 16); x.fillRect(cx - 5, base - 170, 10, 2);
  x.fillStyle = '#3a2214'; x.beginPath(); x.arc(cx, base - 34, 16, Math.PI, 0); x.fill(); x.fillRect(cx - 16, base - 34, 32, 34);
  x.fillStyle = '#ffcf6a'; x.beginPath(); x.arc(cx, base - 92, 10, 0, 7); x.fill(); x.strokeStyle = '#3a2214'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - 10, base - 92); x.lineTo(cx + 10, base - 92); x.moveTo(cx, base - 102); x.lineTo(cx, base - 82); x.stroke();
  x.fillStyle = 'rgba(40,10,40,.25)'; x.fillRect(0, base - 6, 1000, 30);
});
const FLOOR = off(1000, 260, (x, w, h) => {
  const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a3a4a'); gr.addColorStop(.3, '#7a5048'); gr.addColorStop(1, '#3a2230');
  x.fillStyle = gr; x.fillRect(0, 0, w, h);
  // adoquines en perspectiva
  for (let r = 0; r < 26; r++) {
    const y0 = Math.pow(r/26, 1.6)*h, y1 = Math.pow((r + 1)/26, 1.6)*h, sh = y1 - y0, bw = 10 + r*2.2;
    for (let c = -2; c < w/bw + 2; c++) {
      const bx = c*bw + (r % 2)*bw/2 + (r*3 % 7);
      x.fillStyle = `rgba(${200 + (c*13 % 40)},${150 + (c*7 % 30)},${130 + (r*5 % 30)},${.12 + (r/26)*.18})`;
      x.beginPath(); x.roundRect ? x.roundRect(bx + 1, y0 + .5, bw - 2, Math.max(1, sh - 1), Math.min(4, sh/2)) : x.rect(bx + 1, y0 + .5, bw - 2, Math.max(1, sh - 1)); x.fill();
    }
  }
  // reflejo del cielo
  const rg = x.createLinearGradient(0, 0, 0, 60); rg.addColorStop(0, 'rgba(255,170,90,.35)'); rg.addColorStop(1, 'rgba(255,170,90,0)'); x.fillStyle = rg; x.fillRect(0, 0, w, 60);
});
let crowd = [];
for (let i = 0; i < 46; i++) crowd.push({x: i*21 + rnd(-6, 6), h: rnd(26, 40), c: ['#2a1438','#341a44','#3e2050','#2e1840'][i % 4], ph: rnd(0, 7), arm: Math.random() < .5});
let cheer = 0, flashBg = 0;
function drawStage(cam, now) {
  const z = cam.z, ox = cam.x - W/2/z, oy = cam.y - H/2/z;
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  // capas con parallax: el desplazamiento depende del centro de cámara
  const layer = (img, f, worldY) => {
    const sx = (img.width - W)/2 + (cam.x - 320)*f, sy = (cam.y - 180)*f;
    g.save(); g.translate(W/2, H/2); g.scale(lerp(1, z, f), lerp(1, z, f)); g.translate(-W/2, -H/2);
    g.drawImage(img, -sx, worldY - sy); g.restore();
  };
  layer(SKY, .05, -20);
  layer(MOUNT, .15, 40);
  layer(HILL, .25, 30);
  layer(CITY, .45, 0);
  // luces colgantes
  g.save(); g.translate(W/2, H/2); const zz = lerp(1, z, .45); g.scale(zz, zz); g.translate(-W/2 - (cam.x - 320)*.45, -H/2 - (cam.y - 180)*.45);
  for (let k = 0; k < 3; k++) { const y0 = 150 + k*16, x0 = -160 + k*60; g.strokeStyle = 'rgba(30,10,30,.8)'; g.lineWidth = 1; g.beginPath(); for (let t = 0; t <= 1; t += .05) { const xx = lerp(x0, x0 + 1000, t), yy = y0 + Math.sin(t*Math.PI*4)*10 + 10; t ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke();
    for (let t = 0; t <= 1; t += .025) { const xx = lerp(x0, x0 + 1000, t), yy = y0 + Math.sin(t*Math.PI*4)*10 + 12; const on = ((t*40 | 0) + (now/300 | 0) + k) % 3; g.fillStyle = ['#ff5a6a','#ffd23f','#38e1ff','#5dff9a'][(t*40 | 0) % 4]; g.globalAlpha = on ? 1 : .35; g.fillRect(xx - 1, yy, 3, 3); g.globalAlpha = .18; g.beginPath(); g.arc(xx, yy + 1, 5, 0, 7); g.fill(); } g.globalAlpha = 1; }
  g.restore();
  // multitud
  g.save(); g.translate(W/2, H/2); const zc = lerp(1, z, .7); g.scale(zc, zc); g.translate(-W/2 - (cam.x - 320)*.7 - 160, -H/2 - (cam.y - 180)*.7);
  const by = 268;
  crowd.forEach(p => { const jump = Math.max(0, Math.sin(now/180 + p.ph))*(2 + cheer*7); const y = by - jump; g.fillStyle = p.c; g.beginPath(); g.ellipse(p.x, y - p.h + 6, 6, 7, 0, 0, 7); g.fill(); g.fillRect(p.x - 8, y - p.h + 12, 16, p.h); if (p.arm || cheer > .3) { g.fillRect(p.x + 5, y - p.h - 6 - cheer*4, 3, 18); } });
  g.fillStyle = '#20102a'; g.fillRect(-100, by - 4, 1200, 4); g.fillStyle = '#5a3a2a'; g.fillRect(-100, by - 18, 1200, 3); for (let i = -100; i < 1100; i += 26) g.fillRect(i, by - 18, 3, 16);
  g.restore();
  // piso (cámara completa)
  g.save(); g.translate(W/2, H/2); g.scale(z, z); g.translate(-cam.x, -cam.y);
  g.drawImage(FLOOR, -180, 262);
  g.restore();
  if (flashBg > 0) { g.fillStyle = `rgba(10,0,20,${Math.min(.75, flashBg)})`; g.fillRect(0, 0, W, H); }
  g.restore();
}

// =================== ESTADO VISUAL DEL COMBATE ===================
const HOME = [230, 410];
function mkF(i, ch, alt) { return {i, c: charDef(ch, alt), ch, x: HOME[i], dir: i ? -1 : 1, anim: 'idle', t: 0, fi: 0, done: null, vhp: 100, flash: 0, slide: null, tag: ''}; }
let F = [mkF(0, 0), mkF(1, 1)];
let cam = {x: 320, y: 196, z: 1}, camT = {x: 320, y: 196, z: 1}, shake = 0, hitstop = 0, slowmo = 1, slowT = 0, impact = 0;
let parts = [], sparks = [], projs = [], timers = [], lines = [];
function play(f, name) { f.anim = name; f.t = 0; f.fi = 0; f.fired = {}; }
function animDone(f) { return new Promise(r => { f.done = r; }); }
function wait(s) { return new Promise(r => timers.push({t: s, r})); }
function curPose(f) {
  const A = ANIM[f.anim], fr = A.f; let t = f.t, i = 0;
  const total = fr.reduce((s, q) => s + q[0], 0);
  if (A.loop) t = t % total; else if (t >= total) { const last = fr[fr.length - 1][1]; return POSE[last]; }
  while (i < fr.length - 1 && t > fr[i][0]) { t -= fr[i][0]; i++; }
  const a = POSE[fr[i][1]], prevP = i > 0 ? POSE[fr[i - 1][1]] : (A.loop ? POSE[fr[fr.length - 1][1]] : POSE.G);
  return mixPose(prevP, a, ease(Math.min(1, t/fr[i][0])));
}
function stepAnim(f, dt) {
  const A = ANIM[f.anim]; f.t += dt;
  // eventos: se disparan al terminar la interpolación hacia la pose del cuadro
  let acc = 0;
  A.f.forEach((q, k) => { acc += q[0]; if (q[2] && !f.fired[k] && f.t >= acc) { f.fired[k] = 1; onEvent(f, q[2]); } });
  const total = A.f.reduce((s, q) => s + q[0], 0);
  if (!A.loop && !A.hold && f.t >= total) { const d = f.done; f.done = null; play(f, 'idle'); if (d) d(); }
  if (A.hold && f.t >= total && f.done) { const d = f.done; f.done = null; d(); }
}
let seq = null; // secuencia en curso: {att, def, move, hits, dmg, ko, idx}
function limbPos(f, which) {
  const J = joints(f.c, curPose(f));
  const map = {fhand: J.fa[2], bhand: J.ba[2], ffoot: J.fl[3], bfoot: J.bl[3]};
  const p = map[which] || J.fa[2];
  return [f.x + p[0]*f.dir, GROUND + J.lift + p[1]];
}
function onEvent(f, e) {
  const S = seq;
  if (e.charge) { flashBg = .8; for (let i = 0; i < 40; i++) parts.push({x: f.x + rnd(-20, 20), y: GROUND - rnd(0, 80), vx: rnd(-10, 10), vy: rnd(-90, -30), life: rnd(.5, 1), c: f.c.aura, s: rnd(2, 4), glow: 1}); }
  if (e.proj) { const p = limbPos(f, 'fhand'); projs.push({x: p[0], y: p[1], vx: 430*f.dir, f, c: f.c.aura, t: 0}); }
  if (e.clash) { if (f.i === 0) clashFX(); }
  if (e.hit && S && S.att === f) landHit(S, e, limbPos(f, e.hit));
}
function landHit(S, e, pos) {
  const def = S.def, power = e.p;
  S.idx++;
  const last = S.idx >= S.hits;
  const dmg = last ? S.dmg - S.dealt : Math.round(S.dmg*power/S.wsum);
  S.dealt += dmg;
  def.vhp = Math.max(0, def.vhp - dmg); updBars();
  def.flash = .12;
  spark(pos[0], pos[1], power, S.att.c.aura);
  hitstop = power === 3 ? .2 : power === 2 ? .11 : .06;
  shake = power*3; camT.z += power*.05; cheer = 1;
  numPop(def.x, GROUND - 120, dmg);
  const push = power === 3 ? 60 : power === 2 ? 30 : 14;
  def.slide = {from: def.x, to: clampX(def.x - def.dir*push), t: 0, d: .22};
  if (last && S.ko) { slowmo = .25; slowT = 1.6; impact = .1; flashBg = 1; play(def, 'ko'); setTimeout(() => banner('K.O.', '', 'red'), 120); def.slide = {from: def.x, to: clampX(def.x - def.dir*110), t: 0, d: .6}; }
  else if (e.kd || e.launch && last) play(def, 'kd');
  else play(def, 'hurt');
  if (power === 3 && !S.ko) impact = .07;
}
const clampX = x => Math.max(70, Math.min(570, x));
function spark(x, y, p, c) {
  sparks.push({x, y, t: 0, p, c, rot: rnd(0, 6.28)});
  for (let i = 0; i < 10 + p*8; i++) { const a = rnd(0, 6.28), v = rnd(60, 160 + p*60); parts.push({x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v, life: rnd(.2, .45), c: i % 3 ? '#fff6c0' : c, s: rnd(1.5, 3), glow: 1}); }
}
function clashFX() {
  const x = (F[0].x + F[1].x)/2, y = GROUND - 92;
  sparks.push({x, y, t: 0, p: 4, c: '#38e1ff', rot: 0});
  for (let i = 0; i < 60; i++) { const a = rnd(0, 6.28), v = rnd(80, 320); parts.push({x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v, life: rnd(.3, .7), c: i % 2 ? '#ffffff' : '#38e1ff', s: rnd(2, 4), glow: 1}); }
  hitstop = .35; shake = 10; impact = .08; cheer = 1;
  F.forEach(f => { f.slide = {from: f.x, to: clampX(f.x - f.dir*70), t: 0, d: .4}; play(f, 'block'); });
}
let nums = [];
function numPop(x, y, d) { nums.push({x, y, t: 0, d}); }

// =================== DIRECTOR: secuencias cinematográficas ===================
async function moveTo(f, x, d, anim = 'dash') { play(f, anim); f.slide = {from: f.x, to: x, t: 0, d}; await wait(d); play(f, 'idle'); }
async function returnHome() { await Promise.all(F.map(f => Math.abs(f.x - HOME[f.i]) > 2 && f.anim !== 'ko' ? moveTo(f, HOME[f.i], .4, f.dir*(HOME[f.i] - f.x) > 0 ? 'dash' : 'back') : null)); }
async function runHit(res) {
  const att = F[res.w], def = F[1 - res.w], mv = MOVES[res.move];
  const frs = ANIM[mv.anim].f.filter(q => q[2] && q[2].hit), wsum = frs.reduce((s, q) => s + q[2].p, 0);
  seq = {att, def, hits: Math.max(1, frs.length) + (mv.anim === 'wave' ? 1 : 0), dealt: 0, idx: 0, dmg: res.dmg, ko: res.ko, wsum: Math.max(1, wsum) + (mv.anim === 'wave' ? 3 : 0)};
  camT = {x: (att.x + def.x)/2, y: 214, z: 1.18};
  if (mv.tier === 'super') { cutin(att.c.name, mv.name, att.c.aura); flashBg = .9; await wait(.9); }
  else showCap(`${att.c.name}: ${mv.name}`);
  if (mv.range) { const tx = clampX(def.x - att.dir*mv.range*att.c.sc); camT.x = (tx + def.x)/2; await moveTo(att, tx, .26); }
  play(att, mv.anim); await animDone(att);
  await wait(res.ko ? 1.4 : .35);
  if (res.ko) { play(att, 'win'); camT = {x: att.x, y: 205, z: 1.35}; return; }
  camT = {x: 320, y: 214, z: 1.05};
  await returnHome();
  seq = null;
}
async function runClash(res) {
  camT = {x: 320, y: 214, z: 1.22};
  showCap('¡Ambos atacan a la vez!');
  await Promise.all([moveTo(F[0], 320 - 44, .3), moveTo(F[1], 320 + 44, .3)]);
  play(F[0], 'clash'); play(F[1], 'clash');
  await wait(.15);
  banner('¡EMPATE!', `Diferencia de ${(res.diff/1000).toFixed(1)} s: el golpe se bloquea`, 'cool');
  await wait(1.2);
  camT = {x: 320, y: 214, z: 1.05};
  await returnHome();
}
async function runWhiff() {
  banner('¡FALLARON!', 'Los dos cometieron 3 errores o más', 'red');
  play(F[0], 'shrug'); play(F[1], 'shrug');
  await wait(1.8);
}
async function runTimeout() {
  banner('¡TIEMPO!', 'Nadie resolvió la ecuación', 'cool');
  play(F[0], 'shrug'); play(F[1], 'shrug');
  await wait(1.6);
}
function resetFighters() { F.forEach(f => { f.x = HOME[f.i]; play(f, 'idle'); f.vhp = 100; f.slide = null; }); seq = null; projs = []; updBars(true); }

// =================== UI ===================
let bannerT = null;
function banner(big, small, cls = '') {
  $('banner').innerHTML = `<div class="big ${cls}">${esc(big)}</div>${small ? `<div class="small">${esc(small)}</div>` : ''}`;
  clearTimeout(bannerT); bannerT = setTimeout(() => { $('banner').innerHTML = ''; }, 1700);
}
function cutin(who, move, c) { $('cutin').innerHTML = `<div style="--c:${c}"><b>${esc(move)}</b><span>${esc(who)} · súper golpe sin errores</span></div>`; setTimeout(() => { $('cutin').innerHTML = ''; }, 1400); }
let capT = null;
function showCap(t, s = 2.6) { $('cap').textContent = t; $('cap').style.opacity = 1; clearTimeout(capT); capT = setTimeout(() => { $('cap').style.opacity = 0; }, s*1000); }
function updBars(instant) {
  F.forEach((f, i) => { const w = f.vhp + '%'; $('hp' + i).style.width = w; if (instant) { $('lag' + i).style.transition = 'none'; $('lag' + i).style.width = w; void $('lag' + i).offsetWidth; $('lag' + i).style.transition = ''; } else $('lag' + i).style.width = w; });
}
function updNames() {
  F.forEach((f, i) => { $('nm' + i).textContent = (G.pl && G.pl[i] && G.pl[i].nm) || f.c.name; $('you' + i).hidden = !(NET.me === i && NET.mode !== 'spec' && NET.mode !== 'prof'); $('w' + i).innerHTML = Array.from({length: G.rtw || 1}, (_, k) => `<span class="${(G.wins || [0, 0])[i] > k ? 'on' : ''}"></span>`).join(''); });
}

// =================== ESTADO DEL JUEGO (anfitrión = autoridad) ===================
let G = {phase: 'lobby', seq: 0};
let NET = {mode: 'none', me: 0, code: '', room: null, groom: null, myPeer: null, opp: null, oppPeer: null};
let local = {name: 'Jugador', ch: 0, prog: null};
let H_ = {firstAt: 0, qStart: 0, until: 0, rid: 0, qid: 0};
let cpu = null;
function gen(diff, round) {
  const tier = diff === 'easy' ? 'easy' : diff === 'hard' ? 'hard' : (Math.random() < (round >= 2 ? .6 : .4) ? 'hard' : 'easy');
  const q = GEN[tier][Math.random()*GEN[tier].length | 0]();
  return {tier, q: {l: q.l, ec: q.ec, sub: q.sub || '', st: q.st}};
}
function publish() {
  G.seq++;
  const snap = JSON.parse(JSON.stringify(G));
  applyState(snap);
  if (NET.mode === 'host' && NET.groom) NET.groom.presence({gs: snap}).catch(() => {});
}
function hostStartMatch() {
  G.wins = [0, 0]; G.round = 0; G.rtw = +$('rtw')?.value || G.rtw || 1; G.diff = $('dif')?.value || G.diff || 'mix';
  hostStartRound();
}
function hostStartRound() {
  G.round++; G.hp = [100, 100]; G.phase = 'intro'; G.result = null; G.qid = 0; G.q = null;
  H_.until = performance.now() + 2800; publish();
}
function hostNewQuestion() {
  let tier, q, src = 'gen';
  const pq = NET.prof && NET.prof.pq, pc = pq && pq.id !== G.usedPq ? cleanQ(pq.q) : null;
  if (pc && G.qsrc !== 'gen') { q = pc; tier = 'hard'; src = 'prof'; G.usedPq = pq.id; }
  else if (G.qsrc === 'prof') { G.phase = 'waitq'; publish(); return; }
  else ({tier, q} = gen(G.diff, G.round));
  G.qid = ++H_.qid; G.q = q; G.tier = tier; G.src = src; G.phase = 'solve';
  H_.qStart = performance.now(); H_.firstAt = 0; publish();
}
function hostResolve(a0, a1) {
  let res;
  const v0 = a0 && a0.err <= 2 ? a0 : null, v1 = a1 && a1.err <= 2 ? a1 : null;
  if (!v0 && !v1) res = {type: 'whiff'};
  else if (v0 && v1 && Math.abs(v0.done - v1.done) <= 2000) res = {type: 'clash', diff: Math.abs(v0.done - v1.done)};
  else {
    const w = !v1 ? 0 : !v0 ? 1 : (v0.done <= v1.done ? 0 : 1), a = w ? v1 : v0, o = w ? a0 : a1;
    const tier = a.err === 0 ? 'super' : a.err === 1 ? 'heavy' : 'light';
    const move = TIER[tier][Math.random()*TIER[tier].length | 0];
    const dmg = Math.round(DMG[tier]*(G.tier === 'hard' ? 1.25 : 1));
    G.hp[1 - w] = Math.max(0, G.hp[1 - w] - dmg);
    res = {type: 'hit', w, move, dmg, ko: G.hp[1 - w] <= 0, t: a.done, err: a.err, lead: o && o.err <= 2 ? o.done - a.done : null, ofail: !!(o && o.err > 2)};
  }
  res.id = ++H_.rid; G.result = res; G.phase = 'anim';
  const dur = res.type === 'clash' ? 3.6 : res.type === 'whiff' ? 2.6 : MOVES[res.move].dur + (res.ko ? 2.4 : 0);
  H_.until = performance.now() + dur*1000; publish();
}
function hostTimeout() { G.result = {id: ++H_.rid, type: 'timeout'}; G.phase = 'anim'; H_.until = performance.now() + 2400; publish(); }
function oppProg() { return NET.mode === 'cpu' ? cpu && cpu.prog : NET.opp && NET.opp.prog; }
function hostTick(now) {
  if (G.phase === 'intro' && now >= H_.until) hostNewQuestion();
  else if (G.phase === 'waitq') { const pq = NET.prof && NET.prof.pq; if (pq && pq.id !== G.usedPq) hostNewQuestion(); }
  else if (G.phase === 'solve') {
    const p0 = local.prog, p1 = oppProg();
    const a0 = p0 && p0.q === G.qid && p0.done != null ? p0 : null, a1 = p1 && p1.q === G.qid && p1.done != null ? p1 : null;
    const ok0 = a0 && a0.err <= 2, ok1 = a1 && a1.err <= 2;
    if ((ok0 || ok1) && !H_.firstAt) H_.firstAt = now;
    if ((a0 && a1) || (H_.firstAt && now - H_.firstAt > 2300)) hostResolve(a0, a1);
    else if (now - H_.qStart > 61000) { if (ok0 || ok1) hostResolve(a0, a1); else hostTimeout(); }
  } else if (G.phase === 'anim' && now >= H_.until) {
    if (G.result && G.result.ko) { G.wins[G.result.w]++; G.phase = 'roundEnd'; H_.until = now + 2600; publish(); }
    else hostNewQuestion();
  } else if (G.phase === 'roundEnd' && now >= H_.until) {
    if (Math.max(...G.wins) >= G.rtw) { G.phase = 'matchEnd'; publish(); } else hostStartRound();
  }
}
// CPU de práctica
function cpuOnQuestion(qid, tier) {
  const base = tier === 'hard' ? rnd(14, 30) : rnd(8, 20), err = Math.random() < .4 ? 0 : Math.random() < .6 ? 1 : 2;
  cpu = {qid, T: (base + err*2.2)*1000, err, start: performance.now(), prog: {q: qid, s: 0, done: null, err: 0}};
}
function cpuTick(now) {
  if (!cpu || G.phase !== 'solve' || cpu.qid !== G.qid) return;
  const el = now - cpu.start, s = Math.min(4, Math.floor(el/cpu.T*4));
  cpu.prog = {q: cpu.qid, s, done: el >= cpu.T ? Math.round(cpu.T) : null, err: Math.min(cpu.err, s)};
  if (s !== cpu.lastS) { cpu.lastS = s; renderOpp(); }
}

// =================== APLICAR ESTADO (todos los clientes) ===================
let last = {seq: -1, phase: null, round: -1, qid: -1, rid: -1};
function applyState(S) {
  if (!S || S.seq === last.seq) return;
  const prev = last; G = S; last = {seq: S.seq, phase: S.phase, round: S.round, qid: S.qid, rid: S.result ? S.result.id : -1};
  if (S.pl) S.pl.forEach((p, i) => { if (p && (F[i].ch !== p.ch || F[i].alt !== (i === 1 && S.pl[0].ch === p.ch))) { const alt = i === 1 && S.pl[0].ch === p.ch; const keep = F[i]; F[i] = {...mkF(i, p.ch, alt), x: keep.x, vhp: keep.vhp}; F[i].alt = alt; } });
  updNames();
  if (S.phase !== 'lobby' && S.phase !== 'wait') { $('hud').hidden = false; $('lobby').hidden = true; }
  if (S.phase === 'intro' && (prev.phase !== 'intro' || prev.round !== S.round)) {
    resetFighters(); hidePanel(); camT = {x: 320, y: 205, z: 1.1};
    banner('RONDA ' + S.round, '', '');
    setTimeout(() => banner('¡PELEA!', 'La misma ecuación para los dos', ''), 1400);
  }
  if (S.phase === 'solve' && S.qid !== prev.qid) { startSolve(S); if (NET.mode === 'cpu') cpuOnQuestion(S.qid, S.tier); }
  if (S.result && S.result.id !== prev.rid) {
    hidePanel();
    const r = S.result;
    if (r.type === 'hit') {
      const who = (S.pl && S.pl[r.w] && S.pl[r.w].nm) || F[r.w].c.name;
      showCap(`${who} resolvió en ${(r.t/1000).toFixed(1)} s${r.lead != null ? ` · ${(r.lead/1000).toFixed(1)} s antes` : ''} · ${r.err ? r.err + (r.err === 1 ? ' error' : ' errores') : 'sin errores'}${r.ofail ? ' · el rival falló 3 pasos' : ''}`, 3.4);
      runHit(r).then(() => { if (!r.ko) syncHp(); });
    } else if (r.type === 'clash') runClash(r);
    else if (r.type === 'whiff') runWhiff();
    else runTimeout();
  }
  if (S.phase === 'roundEnd' && prev.phase !== 'roundEnd') { const w = S.result && S.result.w; setTimeout(() => banner(`${(S.pl && S.pl[w] && S.pl[w].nm) || F[w].c.name} GANA`, `Ronda ${S.round}`, ''), 300); }
  if (S.phase === 'matchEnd' && prev.phase !== 'matchEnd') showEnd(S);
  if (S.phase === 'wait' || S.phase === 'lobby') { hidePanel(); }
  if (S.phase === 'waitq' && prev.phase !== 'waitq') { hidePanel(); showCap(NET.mode === 'prof' ? '⏳ Los jugadores esperan tu ecuación (panel de abajo)' : '⏳ Esperando la ecuación del profesor…', 600); $('timer').textContent = '--'; }
  if (S.phase === 'solve' && prev.phase === 'waitq') showCap('✦ Ecuación enviada por el profesor', 2.5);
  pfQueue();
}
function syncHp() { F.forEach((f, i) => { if (G.hp) f.vhp = G.hp[i]; }); updBars(); }

// =================== PANEL DE RESOLUCIÓN ===================
let solve = null;
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.random()*(i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }
function startSolve(S) {
  if (NET.mode === 'spec' || NET.mode === 'prof') { solve = {qid: S.qid, q: S.q, spec: true, start: performance.now()}; renderPanel(); return; }
  solve = {qid: S.qid, q: S.q, s: 0, err: 0, start: performance.now(), lockUntil: 0, order: shuffle([0, 1, 2]), done: null};
  local.prog = {q: S.qid, s: 0, done: null, err: 0}; pushProg();
  renderPanel();
}
function pushProg() { if (NET.groom) NET.groom.presence({prog: local.prog}).catch(() => {}); }
function hidePanel() { $('panel').hidden = true; }
function gemsHtml(n) { return [0, 1, 2, 3].map(i => `<i class="${i < n ? 'on' : i === n ? 'cur' : ''}"></i>`).join(''); }
function renderPanel() {
  const P = $('panel'), S = solve; if (!S) return;
  const q = S.q, me = NET.me, opp = 1 - me;
  const myName = (G.pl && G.pl[me] && G.pl[me].nm) || 'Tú', opName = (G.pl && G.pl[opp] && G.pl[opp].nm) || 'Rival';
  let mid;
  if (S.spec) mid = `<div class="eqbox"><div class="eq">${esc(q.ec)}${q.sub ? `<small>${esc(q.sub)}</small>` : ''}</div><div class="step">${esc(TN(q))} · los dos resuelven la misma ecuación${G.src === 'prof' ? ' · ✦ enviada por el profesor' : ''}</div></div>`;
  else if (S.done != null) mid = `<div class="eqbox"><div class="eq">${esc(q.ec)}${q.sub ? `<small>${esc(q.sub)}</small>` : ''}</div>${S.err >= 3 ? `<div class="done" style="color:var(--grave)">${S.err} errores: tu golpe fallará. Esperando al rival…</div>` : `<div class="done">¡Terminaste en ${(S.done/1000).toFixed(1)} s con ${S.err} error${S.err === 1 ? '' : 'es'}! Esperando…</div>`}</div>`;
  else mid = `<div class="eqbox"><div class="eq">${esc(q.ec)}${q.sub ? `<small>${esc(q.sub)}</small>` : ''}</div>
     <div class="step">Paso ${S.s + 1} de 4 · ${esc(TT(q)[S.s])} <span style="color:#cfc6ef">(${esc(TN(q))}${G.src === 'prof' ? ' · ✦ del profesor' : ''}) · un solo intento</span></div>
     <div class="opts">${S.order.map((i, k) => `<button class="opt" data-i="${i}"><kbd>${k + 1}</kbd><span>${esc(q.st[S.s][i][0])}</span></button>`).join('')}</div></div>`;
  const left = S.spec ? sideHtml(0) : `<div class="pp"><span class="lab" style="color:var(--cyan)">${esc(myName)}</span><div class="gems">${gemsHtml(S.done != null ? 4 : S.s)}</div>${S.err ? `<span style="color:var(--leve)">${S.err} error${S.err > 1 ? 'es' : ''}</span>` : 'sin errores'}</div>`;
  const right = S.spec ? sideHtml(1) : `<div class="pp" id="oppBox"></div>`;
  P.innerHTML = left + mid + right + `<div class="lock" id="lock" hidden></div>`;
  P.hidden = false;
  P.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => pick(+b.dataset.i)));
  renderOpp();
}
function sideHtml(i) { const p = i === NET.me ? local.prog : progOf(i); const nm = (G.pl && G.pl[i] && G.pl[i].nm) || F[i].c.name; return `<div class="pp" id="spec${i}"><span class="lab">${esc(nm)}</span><div class="gems">${gemsHtml(p && p.q === G.qid ? (p.done != null ? 4 : p.s) : 0)}</div>${p && p.done != null ? '¡Resuelta!' : 'resolviendo…'}</div>`; }
function progOf(i) { if (NET.mode === 'spec' || NET.mode === 'prof') return NET.specProg ? NET.specProg[i] : null; return i === NET.me ? local.prog : oppProg(); }
function renderOpp() {
  if (solve && solve.spec) { [0, 1].forEach(i => { const el = $('spec' + i); if (el) el.outerHTML = sideHtml(i); }); return; }
  const el = $('oppBox'); if (!el) return;
  const p = oppProg(), opp = 1 - NET.me, nm = (G.pl && G.pl[opp] && G.pl[opp].nm) || 'Rival';
  const n = p && p.q === G.qid ? (p.done != null ? 4 : p.s) : 0;
  el.innerHTML = `<span class="lab" style="color:var(--leve)">${esc(nm)}</span><div class="gems">${gemsHtml(n)}</div>${n >= 4 ? '<b style="color:var(--grave)">¡Terminó!</b>' : 'resolviendo…'}`;
}
function pick(i) {
  const S = solve; if (!S || S.spec || S.done != null || G.phase !== 'solve' || S.qid !== G.qid) return;
  const now = performance.now(); if (now < S.lockUntil) return;
  const op = S.q.st[S.s][i], sev = op[1], step = S.s, right = S.q.st[step].find(o => o[1] === 0)[0];
  if (sev) S.err++;
  S.s++;
  if (S.s >= 4) { S.done = Math.round(now - S.start); local.prog = {q: S.qid, s: 4, done: S.done, err: S.err}; }
  else { local.prog = {q: S.qid, s: S.s, done: null, err: S.err}; S.order = shuffle([0, 1, 2]); }
  pushProg(); renderPanel();
  if (sev) {
    const d = sev === 1 ? 1500 : 2500; S.lockUntil = now + d; S.lockD = d;
    const L = $('lock'); L.hidden = false;
    L.innerHTML = `<span style="color:${sev === 1 ? 'var(--leve)' : 'var(--grave)'}">${sev === 1 ? 'Error leve' : 'Error grave'} · ${S.err} de 3 permitidos · bloqueado ${(d/1000).toFixed(1)} s</span><span style="font-weight:600;font-size:.85em">${esc(op[2])} Correcto: ${esc(right)}</span><div class="lb"><i id="lbar" style="width:100%"></i></div>`;
  }
}

// =================== RED (presencia en una sala con código) ===================
async function getRoom() {
  if (NET.room !== null) return NET.room;
  if (!(window.claude && claude.use)) { NET.room = false; return false; }
  try { NET.room = (await claude.use('room')) || false; } catch (e) { NET.room = false; }
  return NET.room;
}
function myPresence(extra) { return {v: 1, nm: local.name, ch: local.ch, ...extra}; }
async function joinRoom(code, role) {
  const room = await getRoom(); if (!room) { lobbyMsg('El modo en línea no está disponible aquí.'); return false; }
  try { NET.groom = await room.join('duelo-' + code.toLowerCase()); }
  catch (e) { lobbyMsg('No se pudo entrar a la sala. Intenta otra vez.'); return false; }
  NET.code = code; NET.mode = role; NET.me = role === 'host' ? 0 : role === 'guest' ? 1 : -1;
  await NET.groom.presence(myPresence({role, prog: null}));
  NET.groom.onPeers(onPeers, () => { lobbyMsg('Se perdió la conexión con la sala.'); });
  return true;
}
function onPeers(ch) {
  const peers = ch.peers;
  const meP = peers.find(p => p.sameTab); if (meP) NET.myPeer = meP.peer;
  const others = peers.filter(p => !p.sameTab && p.kind === 'viewer');
  if (NET.mode === 'host') {
    let gp = others.find(p => p.peer === G.guestPeer && p.presence && p.presence.role === 'guest');
    if (!gp) gp = others.find(p => p.presence && p.presence.role === 'guest');
    const pp = others.find(p => p.presence && p.presence.role === 'prof'); NET.prof = pp ? pp.presence : null;
    if (!!pp !== !!G.hasProf) { G.hasProf = !!pp; if (G.phase === 'wait') { if (pp && !G.qsrcSet) G.qsrc = 'prof'; publish(); } else if (!pp && G.qsrc === 'prof') banner('PROFESOR DESCONECTADO', 'La pelea espera a que vuelva', 'red'); }
    const had = !!NET.opp;
    NET.opp = gp ? gp.presence : null; NET.oppPeer = gp ? gp.peer : null;
    if (gp && G.guestPeer !== gp.peer) { G.guestPeer = gp.peer; }
    const pl = [{nm: local.name.slice(0, 14), ch: local.ch}, gp ? {nm: String(gp.presence.nm || 'Rival').slice(0, 14), ch: Math.max(0, Math.min(3, gp.presence.ch | 0))} : null];
    const changed = JSON.stringify(pl) !== JSON.stringify(G.pl);
    if (changed) { G.pl = pl; if (G.phase === 'wait') publish(); }
    if (had && !gp && G.phase !== 'wait') { G.phase = 'wait'; publish(); banner('RIVAL DESCONECTADO', 'Vuelve a compartir el código', 'red'); showLobbyRoom(); }
    if (G.phase === 'wait') renderRoomLobby();
    renderOpp();
  } else {
    const hp = others.find(p => p.presence && p.presence.role === 'host');
    if (!hp) { if (G.phase !== 'lobby' && G.phase !== 'wait') { banner('SALA CERRADA', 'El anfitrión salió', 'red'); } G = {phase: 'wait', seq: G.seq}; renderRoomLobby(true); return; }
    const gs = hp.presence.gs;
    if (gs) {
      if (NET.mode === 'guest' && gs.guestPeer && NET.myPeer && gs.guestPeer !== NET.myPeer) { NET.mode = 'spec'; }
      if (NET.mode === 'spec' || NET.mode === 'prof') { const gp = others.find(p => p.peer === gs.guestPeer); NET.specProg = [hp.presence.prog, gp ? gp.presence.prog : null]; }
      NET.opp = hp.presence;
      if (gs.seq !== last.seq) applyState(gs);
      if (gs.phase === 'wait') renderRoomLobby();
    } else renderRoomLobby();
    renderOpp();
  }
}

// =================== LOBBY ===================
const thumbs = {};
function thumb(i, alt, size = 120) {
  const k = i + (alt ? 'a' : ''); if (thumbs[k]) return thumbs[k];
  const c = off(size, Math.round(size*1.05), (x, w, h) => {
    const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a1e5a'); gr.addColorStop(1, '#ff6a3a'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.ellipse(w*.5, h*.92, 26, 5, 0, 0, 7); x.fill();
    const f = mkF(0, i, alt); x.save(); x.scale(w/120*.74, w/120*.74); drawFighter(x, f, POSE.G, 78, 160, 1); x.restore();
  });
  thumbs[k] = c; return c;
}
function lobbyHome() {
  showProf(false); NET.prof = null;
  NET.mode = 'none'; G = {phase: 'lobby', seq: G.seq || 0};
  $('hud').hidden = true; hidePanel(); $('lobby').hidden = false;
  $('lobby').innerHTML = `<div class="menu">
   <h1 class="logo">DUELO DIFERENCIAL</h1>
   <p class="tag">Pelea en línea: la misma EDO para los dos. Quien la resuelve primero, golpea.</p>
   <div class="roster" id="roster">${FIGHTERS.map((f, i) => `<button class="card${i === local.ch ? ' sel' : ''}" data-i="${i}" aria-label="${f.name}"><canvas width="120" height="126"></canvas><b>${f.name}</b><span>${f.style}</span></button>`).join('')}</div>
   <div class="row"><label for="nm">Tu nombre</label><input id="nm" maxlength="14" value="${esc(local.name)}"></div>
   <div class="row">
    <button class="btn" id="bHost">Crear sala</button>
    <input id="code" maxlength="4" placeholder="CÓDIGO" style="width:13cqw;text-transform:uppercase;text-align:center;font:400 1.8cqw Bungee;background:#120c24;color:#fff;border:.2cqw solid #4a3a80;border-radius:.6cqw;min-height:4.4cqw">
    <button class="btn alt" id="bJoin">Unirse</button>
    <button class="btn ghost" id="bCpu">Práctica vs CPU</button>
   </div>
   <div class="row"><button class="btn ghost" id="bProf" style="font-size:1.5cqw">Entrar como profesor (envía ecuaciones desde una foto)</button></div>
   <p class="note" id="lmsg">Crea una sala y comparte el código con tu rival. Cada uno abre esta misma página en su computadora o celular.</p>
  </div>`;
  document.querySelectorAll('#roster .card').forEach(b => { const i = +b.dataset.i; const c = b.querySelector('canvas'); c.getContext('2d').drawImage(thumb(i), 0, 0); b.addEventListener('click', () => { local.ch = i; document.querySelectorAll('#roster .card').forEach(x => x.classList.toggle('sel', x === b)); }); });
  $('nm').addEventListener('input', e => { local.name = e.target.value.trim().slice(0, 14) || 'Jugador'; });
  $('bHost').addEventListener('click', async () => { const code = Array.from({length: 4}, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random()*32 | 0]).join(''); lobbyMsg('Creando sala…'); if (await joinRoom(code, 'host')) { G = {phase: 'wait', seq: 0, pl: [{nm: local.name, ch: local.ch}, null], rtw: 1, diff: 'mix', wins: [0, 0], qsrc: 'gen'}; showLobbyRoom(); publish(); } });
  $('bJoin').addEventListener('click', async () => { const code = $('code').value.trim().toUpperCase(); if (code.length !== 4) { lobbyMsg('Escribe el código de 4 letras que te dio el anfitrión.'); return; } lobbyMsg('Entrando…'); if (await joinRoom(code, 'guest')) { G = {phase: 'wait', seq: -1}; showLobbyRoom(); } });
  $('bCpu').addEventListener('click', startCpu);
  $('bProf').addEventListener('click', async () => { const code = $('code').value.trim().toUpperCase(); if (code.length !== 4) { lobbyMsg('Escribe el código de la sala y pulsa de nuevo.'); return; } lobbyMsg('Entrando como profesor…'); if (await joinRoom(code, 'prof')) { G = {phase: 'wait', seq: -1}; showProf(true); showLobbyRoom(); } });
  getRoom().then(r => { if (!r) { ['bHost', 'bJoin', 'bProf'].forEach(id => { const b = $(id); if (b) b.disabled = true; }); lobbyMsg('No se pudo conectar el modo en línea. Revisa tu internet y recarga; mientras tanto, prueba la práctica contra la CPU.'); } });
}
function lobbyMsg(t) { const el = $('lmsg'); if (el) el.textContent = t; }
function showLobbyRoom() { $('lobby').hidden = false; $('hud').hidden = true; renderRoomLobby(); }
function renderRoomLobby(hostGone) {
  if (G.phase !== 'wait' && G.phase !== 'lobby') return;
  const host = NET.mode === 'host', pl = G.pl || [], p0 = pl[0], p1 = pl[1];
  const card = (p, i) => p ? `<div><canvas id="vs${i}" width="120" height="126"></canvas><div>${esc(p.nm)}</div></div>` : `<div style="opacity:.5"><div style="width:16cqw;aspect-ratio:1/1.05;border:.3cqw dashed #4a3a80;display:flex;align-items:center;justify-content:center;font:400 1.4cqw Bungee">ESPERANDO…</div></div>`;
  $('lobby').innerHTML = `<div class="menu">
   <p class="tag">Código de la sala</p><div class="code">${esc(NET.code)}</div>
   <div class="vs">${card(p0, 0)}<span class="x">VS</span>${card(p1, 1)}</div>
   ${host ? `<div class="row" ${G.qsrc === 'prof' ? 'style="opacity:.45"' : ''}><label for="dif">Dificultad</label><select id="dif"><option value="mix">Mixta</option><option value="easy">Básica (separables)</option><option value="hard">Avanzada</option></select>
     <label for="rtw">Rondas para ganar</label><select id="rtw"><option value="1">1</option><option value="2">2</option></select></div>
     <div class="row"><label>Modo</label><button class="btn ghost mode${G.qsrc !== 'prof' ? ' sel' : ''}" data-m="gen">Sin profesor</button><button class="btn ghost mode${G.qsrc === 'prof' ? ' sel' : ''}" data-m="prof">Con profesor</button></div>
     <p class="note">${G.qsrc === 'prof' ? (G.hasProf ? '✓ Profesor conectado. No saldrá ningún ejercicio hasta que el profesor lo envíe.' : 'Esperando al profesor: debe entrar con este mismo código y pulsar «Entrar como profesor».') : 'Los ejercicios saldrán al azar del generador.'}</p>
     <div class="row"><button class="btn" id="bGo" ${p1 && (G.qsrc !== 'prof' || G.hasProf) ? '' : 'disabled'}>¡Comenzar!</button><button class="btn ghost" id="bLeave">Salir</button></div>
     <p class="note">${p1 ? '¡Rival conectado!' + (G.qsrc === 'prof' && !G.hasProf ? ' Falta el profesor para comenzar.' : ' Ya pueden comenzar.') : 'Comparte el código. Tu rival debe abrir esta misma página, escribirlo y pulsar Unirse.'}</p>`
   : `<p class="note">${hostGone ? 'Esperando al anfitrión… (revisa el código)' : NET.mode === 'prof' ? (G.qsrc === 'gen' ? 'Conectado como profesor, pero la sala está en modo «Sin profesor»: pide al anfitrión que elija «Con profesor».' : 'Conectado como profesor. Prepara la primera ecuación en el panel de abajo: no saldrá ninguna hasta que la envíes.') : NET.mode === 'spec' ? 'La sala ya tiene dos luchadores: entrarás como espectador.' : 'Conectado. Esperando a que el anfitrión comience.'}${G.qsrc ? ` · Modo: ${G.qsrc === 'prof' ? 'con profesor' : 'sin profesor'}` : ''}</p><div class="row"><button class="btn ghost" id="bLeave">Salir</button></div>`}
  </div>`;
  if (p0) $('vs0').getContext('2d').drawImage(thumb(p0.ch), 0, 0);
  if (p1) { const c = $('vs1').getContext('2d'); c.save(); c.translate(120, 0); c.scale(-1, 1); c.drawImage(thumb(p1.ch, p0 && p0.ch === p1.ch), 0, 0); c.restore(); }
  if (host) { $('dif').value = G.diff || 'mix'; $('rtw').value = String(G.rtw || 1); $('dif').onchange = e => { G.diff = e.target.value; }; $('rtw').onchange = e => { G.rtw = +e.target.value; }; document.querySelectorAll('.mode').forEach(b => b.addEventListener('click', () => { G.qsrc = b.dataset.m; G.qsrcSet = true; publish(); renderRoomLobby(); }));
    $('bGo').addEventListener('click', () => { if (!NET.opp) return; hostStartMatch(); }); }
  $('bLeave').addEventListener('click', leave);
}
async function leave() {
  showProf(false); try { if (NET.groom) await NET.groom.leave(); } catch (e) {} NET.groom = null; NET.opp = null; cpu = null; lobbyHome(); }
function startCpu() {
  NET.mode = 'cpu'; NET.me = 0; NET.code = '';
  const ai = (local.ch + 1 + Math.random()*3 | 0) % 4;
  G = {phase: 'wait', seq: 0, pl: [{nm: local.name, ch: local.ch}, {nm: 'CPU', ch: ai}], rtw: 1, diff: 'mix', wins: [0, 0], qsrc: 'mix'};
  $('lobby').hidden = true; showProf(true); hostStartMatch();
}
function showEnd(S) {
  const w = S.wins[0] > S.wins[1] ? 0 : 1, nm = (S.pl && S.pl[w] && S.pl[w].nm) || F[w].c.name;
  setTimeout(() => {
    hidePanel(); $('lobby').hidden = false;
    $('lobby').innerHTML = `<div class="menu"><h1 class="logo">${esc(nm)} GANA</h1><p class="tag">${S.wins[0]} – ${S.wins[1]}</p>
     <div class="vs"><div><canvas id="ew" width="120" height="126"></canvas></div></div>
     <div class="row">${NET.mode === 'host' || NET.mode === 'cpu' ? '<button class="btn" id="bAgain">Revancha</button>' : '<p class="note">El anfitrión puede iniciar la revancha.</p>'}<button class="btn ghost" id="bMenu">Menú</button></div></div>`;
    $('ew').getContext('2d').drawImage(thumb(S.pl[w].ch, w === 1 && S.pl[0].ch === S.pl[1].ch), 0, 0);
    const a = $('bAgain'); if (a) a.addEventListener('click', () => { $('lobby').hidden = true; if (NET.mode === 'cpu') startCpu(); else hostStartMatch(); });
    $('bMenu').addEventListener('click', leave);
  }, 1800);
}

// =================== BUCLE ===================
let lastT = performance.now();
function frame(now) {
  const dtR = Math.min(.05, (now - lastT)/1000); lastT = now;
  if (NET.mode === 'host' || NET.mode === 'cpu') hostTick(now);
  if (NET.mode === 'cpu') cpuTick(now);
  // temporizador visual
  if (G.phase === 'solve' && solve) { const left = Math.max(0, 60 - (now - solve.start)/1000); $('timer').textContent = Math.ceil(left); $('timer').classList.toggle('low', left <= 10); }
  if (solve && solve.lockUntil) { const lb = $('lbar'); const rem = solve.lockUntil - now; if (rem <= 0) { solve.lockUntil = 0; const L = $('lock'); if (L) L.hidden = true; } else if (lb) lb.style.width = (rem/solve.lockD*100) + '%'; }
  // tiempo de juego
  let dt = dtR;
  if (hitstop > 0) { hitstop -= dtR; dt = 0; }
  if (slowT > 0) { slowT -= dtR; dt *= slowmo; if (slowT <= 0) slowmo = 1; }
  F.forEach(f => {
    stepAnim(f, dt);
    if (f.slide) { f.slide.t += dt; const k = Math.min(1, f.slide.t/f.slide.d); f.x = lerp(f.slide.from, f.slide.to, ease(k)); if (k >= 1) f.slide = null; if (f.anim === 'dash' && Math.random() < .4) parts.push({x: f.x - f.dir*10, y: GROUND - 2, vx: -f.dir*rnd(20, 60), vy: rnd(-30, -5), life: .4, c: 'rgba(230,200,170,.7)', s: rnd(2, 4)}); }
    f.flash = Math.max(0, f.flash - dtR);
    if (G.phase !== 'anim' && !seq && f.anim === 'idle') f.dir = f.x < F[1 - f.i].x ? 1 : -1;
  });
  timers.forEach(t => { t.t -= dt; }); timers.filter(t => t.t <= 0).forEach(t => t.r()); timers = timers.filter(t => t.t > 0);
  projs.forEach(p => { p.t += dt; p.x += p.vx*dt; parts.push({x: p.x - Math.sign(p.vx)*6, y: p.y + rnd(-5, 5), vx: -p.vx*.1, vy: rnd(-20, 20), life: .3, c: p.c, s: rnd(2, 4), glow: 1});
    const def = F[1 - p.f.i]; if (Math.abs(p.x - def.x) < 22) { p.dead = 1; if (seq) { seq.idx = seq.hits - 1; landHit(seq, {p: 3, kd: 1}, [p.x, p.y]); } } });
  projs = projs.filter(p => !p.dead && p.t < 2);
  parts.forEach(p => { p.life -= dt; p.x += p.vx*dt; p.y += p.vy*dt; p.vy += 120*dt; }); parts = parts.filter(p => p.life > 0);
  sparks.forEach(s => s.t += dt); sparks = sparks.filter(s => s.t < .35);
  nums.forEach(n => n.t += dtR); nums = nums.filter(n => n.t < 1.1);
  cheer = Math.max(0, cheer - dtR*.6); flashBg = Math.max(0, flashBg - dtR*1.3); impact = Math.max(0, impact - dtR); shake = Math.max(0, shake - dtR*20);
  // cámara
  const base = G.phase === 'solve' ? {x: 320, y: 258, z: .96} : camT;
  if (G.phase === 'solve') camT = {x: 320, y: 214, z: 1.05};
  cam.x = lerp(cam.x, base.x, Math.min(1, 4*dtR)); cam.y = lerp(cam.y, base.y, Math.min(1, 4*dtR)); cam.z = lerp(cam.z, base.z, Math.min(1, 4*dtR));
  camT.z = lerp(camT.z, Math.min(1.4, camT.z), .1);
  render(now);
  requestAnimationFrame(frame);
}
function render(now) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  const c = {x: cam.x + (shake ? rnd(-shake, shake) : 0), y: cam.y + (shake ? rnd(-shake, shake) : 0), z: cam.z};
  if (impact > 0) { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); }
  else drawStage(c, now);
  g.save(); g.translate(W/2, H/2); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  // sombras
  F.forEach(f => { g.fillStyle = impact > 0 ? 'rgba(0,0,0,.0)' : 'rgba(20,0,20,.35)'; g.beginPath(); g.ellipse(f.x, GROUND + 2, 30*f.c.sc, 6, 0, 0, 7); g.fill(); });
  // aura en súper
  if (seq && MOVES && seq.att && flashBg > .2) { const a = seq.att; const gr = g.createRadialGradient(a.x, GROUND - 70, 5, a.x, GROUND - 70, 90); gr.addColorStop(0, a.c.aura + 'aa'); gr.addColorStop(1, a.c.aura + '00'); g.fillStyle = gr; g.fillRect(a.x - 100, GROUND - 170, 200, 180); }
  const order = seq ? [seq.def, seq.att] : [F[0], F[1]];
  order.forEach(f => drawFighter(g, f, curPose(f), f.x, GROUND, f.dir, {solid: impact > 0 ? '#000' : f.flash > 0 ? '#ffffff' : null}));
  // proyectiles
  projs.forEach(p => { g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(p.x, p.y, 2, p.x, p.y, 26); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.3, p.c); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(p.x, p.y, 26, 0, 7); g.fill(); g.restore(); });
  // partículas
  g.save(); g.globalCompositeOperation = 'lighter';
  parts.forEach(p => { g.globalAlpha = Math.max(0, Math.min(1, p.life*2.5)); g.fillStyle = p.c; g.fillRect(p.x - p.s/2, p.y - p.s/2, p.s, p.s); });
  g.globalAlpha = 1;
  sparks.forEach(s => { const k = s.t/.35, R = (14 + s.p*12)*(.4 + k); g.save(); g.translate(s.x, s.y); g.rotate(s.rot); g.strokeStyle = s.c; g.lineWidth = (4 - k*3)*(s.p > 2 ? 1.6 : 1); g.globalAlpha = 1 - k;
    for (let i = 0; i < 10; i++) { const a = i/10*Math.PI*2; const r1 = R*.35, r2 = R*(i % 2 ? .8 : 1.25); g.beginPath(); g.moveTo(Math.cos(a)*r1, Math.sin(a)*r1); g.lineTo(Math.cos(a)*r2, Math.sin(a)*r2); g.stroke(); }
    g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, R*.32*(1 - k), 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, R*1.1, 0, 7); g.stroke(); g.restore(); });
  g.restore();
  // números de daño
  nums.forEach(n => { const k = n.t/1.1; g.font = '400 22px Bungee, sans-serif'; g.textAlign = 'center'; g.lineWidth = 5; g.strokeStyle = '#1a0820'; g.globalAlpha = 1 - Math.max(0, k - .7)/.3; const y = n.y - k*30; g.strokeText('-' + n.d, n.x, y); g.fillStyle = '#ffd23f'; g.fillText('-' + n.d, n.x, y); g.globalAlpha = 1; });
  g.restore();
  // líneas de velocidad en súper
  if (flashBg > .3 && impact <= 0) { g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1; for (let i = 0; i < 24; i++) { const y = (i*37 + now/4) % H; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
  // viñeta
  const vg = g.createRadialGradient(W/2, H/2, H*.35, W/2, H/2, H*.85); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
  if (['1', '2', '3'].includes(e.key) && solve && !solve.spec && solve.done == null && G.phase === 'solve') { const i = solve.order[+e.key - 1]; pick(i); }
});
window.__duelo_dbg = {get G() { return G; }, get solve() { return solve; }, get F() { return F; }, get cpu() { return cpu; }, pick, startCpu, applyState, lobbyHome, NET, setCpuFast: () => { if (cpu) cpu.T = 1500; }};
