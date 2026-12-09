// =================== PROFESOR: foto → ejercicio con IA ===================
const TT = q => (q.tt && q.tt.length === 4 ? q.tt : ETAPAS[q.l]) || ['Paso 1','Paso 2','Paso 3','Paso 4'];
const TN = q => q.tn || LVLNAME[q.l] || 'EDO';
const clip = (v, n) => String(v == null ? '' : v).slice(0, n);
function cleanQ(o) { // valida lo que llega por la sala (no confiable)
  try {
    if (!o || typeof o !== 'object' || !Array.isArray(o.st) || o.st.length !== 4) return null;
    const st = o.st.map(p => { if (!Array.isArray(p) || p.length !== 3) throw 0; const sv = p.map(x => x[1]).slice().sort().join(''); if (sv !== '012') throw 0; return p.map(x => [clip(x[0], 90), x[1] | 0, clip(x[2], 110)]); });
    const l = ['sep','lin','ber','exa','pvi','otra'].includes(o.l) ? o.l : 'otra';
    const tt = Array.isArray(o.tt) && o.tt.length === 4 ? o.tt.map(t => clip(t, 40)) : undefined;
    if (l === 'otra' && !tt) return null;
    return {l, ec: clip(o.ec, 90), sub: clip(o.sub, 40), st, tt, tn: o.tn ? clip(o.tn, 30) : undefined};
  } catch (e) { return null; }
}
const PF = {sample: null, img: null, pending: null, busy: false};
function pfStatus(t) { $('pfStatus').textContent = t; }
async function pfImage(file) {
  const bmp = await createImageBitmap(file); const k = Math.min(1, 1400/Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width*k); c.height = Math.round(bmp.height*k); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return await new Promise(r => c.toBlob(r, 'image/jpeg', .85));
}
async function pfGenerate() {
  if (PF.busy) return;
  const file = $('pfFile').files[0], text = $('pfText').value.trim();
  if (!file && !text) { pfStatus('Elige una foto o escribe la ecuación.'); return; }
  if (!PF.sample) { try { PF.sample = window.claude && claude.use ? await claude.use('sample') : null; } catch (e) { PF.sample = null; } }
  if (!PF.sample) { pfStatus('La IA no está disponible ahora. Revisa tu conexión.'); return; }
  PF.busy = true; $('pfGo').disabled = true; pfStatus(file ? 'Leyendo la foto…' : 'Preparando el ejercicio…');
  const etapas = Object.entries(ETAPAS).map(([k, v]) => `${k}: ${v.join(' | ')}`).join('\n');
  const prompt = `Eres profesor de Ecuaciones Diferenciales Ordinarias y preparas un ejercicio para un juego de pelea educativo.
${file ? 'La imagen adjunta contiene una ecuación diferencial (puede estar escrita a mano). Transcríbela con cuidado; si hay varias, usa la primera.' : 'La ecuación es: ' + text}
${file && text ? 'Indicación del profesor: ' + text : ''}
Clasifícala y resuélvela en exactamente 4 pasos. Si es de tipo conocido usa "tipo" y estos títulos:
${etapas}
Si es de otro tipo (homogénea, segundo orden, etc.) usa "tipo":"otra", "tipoNombre" (máx. 25 caracteres) y "titulos" con 4 títulos cortos.
En cada paso da exactamente 3 opciones: una correcta (s=0), una con error leve (s=1: signo, coeficiente o detalle algebraico) y una con error grave (s=2: método o concepto equivocado). Las incorrectas deben ser creíbles y parecerse a la correcta.
Reglas:
- Textos en notación Unicode bonita (y′, x², e⁻²ˣ, √, ln|y|, sen x, μ, →), máximo 60 caracteres por opción.
- "e" en español, máximo 70 caracteres, solo para s=1 y s=2.
- "verificacion" en ASCII con * explícito, ^ y funciones exp, ln, sin, cos, sqrt; variables x, y, C:
  primer orden: {"f": "f(x,y) de y' = f", "sol": "solución general explícita y(x,C)"}; exacta: {"M":"...","N":"...","F":"..."}; si no es posible, {}.
- Si hay condición inicial ponla en "condicion" (por ejemplo "y(0) = 2").
- Si la imagen no tiene una EDO legible responde {"error":"motivo breve"}.
Responde SOLO con JSON: {"leida":"lo que leíste","tipo":"...","tipoNombre":"","titulos":[],"ecuacion":"...","condicion":"","verificacion":{},"pasos":[[{"t":"...","s":0},{"t":"...","s":1,"e":"..."},{"t":"...","s":2,"e":"..."}], ...4 pasos]}`;
  try {
    const opts = {modelTier: 'complex'};
    if (file) { let ok = true; try { const lim = PF.sample.limits ? await PF.sample.limits() : null; ok = !lim || lim.images !== false; } catch (e) {} if (!ok) throw {message: 'Esta vista no permite enviar imágenes a la IA: escribe la ecuación.'}; opts.images = [await pfImage(file)]; }
    const o = await PF.sample.json(prompt, opts);
    if (!o || o.error) throw {message: o && o.error ? 'La IA no pudo leerla: ' + o.error : 'Respuesta vacía.'};
    const q = cleanQ({l: o.tipo, ec: o.ecuacion, sub: o.condicion, tt: o.tipo === 'otra' || !ETAPAS[o.tipo] ? o.titulos : undefined, tn: o.tipo === 'otra' || !ETAPAS[o.tipo] ? o.tipoNombre : undefined,
      st: (o.pasos || []).map(p => (p || []).map(x => [x && x.t, x && x.s, x && x.e]))});
    if (!q) throw {message: 'El ejercicio generado no tenía el formato correcto. Vuelve a generarlo.'};
    const v = o.verificacion && Object.keys(o.verificacion).length ? verify(o.verificacion) : null;
    PF.pending = {id: Date.now() % 1e9, q, verified: v, read: clip(o.leida, 120)};
    pfPreview(); pfStatus('');
  } catch (err) {
    pfStatus(err && err.code === 'rate_limited' ? 'La IA está ocupada; espera un minuto.' : err && err.code === 'not_granted' ? 'No se dio permiso a la IA.' : (err && err.message) || 'No se pudo preparar el ejercicio.');
  }
  PF.busy = false; $('pfGo').disabled = false;
}
function pfPreview() {
  const P = PF.pending; if (!P) { $('pfPrev').innerHTML = ''; return; }
  const q = P.q, img = PF.img ? `<img src="${PF.img}" alt="Foto enviada">` : '<div></div>';
  const badge = P.verified === true ? '<span class="badge ok">Solución verificada numéricamente</span>' : P.verified === false ? '<span class="badge no">La verificación numérica falló: revisa antes de enviar</span>' : '<span class="badge no">Sin verificación automática: revísala</span>';
  $('pfPrev').innerHTML = `<div class="pgrid">${img}<div><div class="pq">${esc(q.ec)}${q.sub ? ` <small style="font-size:.6em;color:#cfc6ef">${esc(q.sub)}</small>` : ''}</div>
   <div style="margin-bottom:6px">${esc(TN(q))}${badge}${P.read ? `<br><span style="color:#bfb3e6">Leído en la foto: ${esc(P.read)}</span>` : ''}</div>
   <ol class="psteps">${q.st.map((p, i) => `<li>${esc(TT(q)[i])}: <b>${esc(p.find(x => x[1] === 0)[0])}</b></li>`).join('')}</ol></div></div>`;
  $('pfSend').disabled = false; $('pfRedo').disabled = false;
}
function pfSend() {
  const P = PF.pending; if (!P) return;
  const pq = {id: P.id, q: P.q};
  if (NET.mode === 'cpu') NET.prof = {pq};
  else if (NET.groom) NET.groom.presence({pq}).catch(() => pfStatus('No se pudo enviar. Revisa la conexión.'));
  P.sent = true; pfQueue();
}
function pfQueue() {
  const P = PF.pending, el = $('pfQueue'); if (!el) return;
  if (G.phase === 'waitq' && (!P || !P.sent || G.usedPq === P.id)) { el.textContent = '⏳ Los jugadores están esperando tu ecuación.'; return; }
  if (!P || !P.sent) { el.textContent = ''; return; }
  el.textContent = G.usedPq === P.id ? '✓ Ya se usó en la pelea. Puedes preparar otra.' : 'En cola: aparecerá en la siguiente ecuación.';
}
function showProf(on) { $('profPanel').hidden = !on; }
$('pfFile').addEventListener('change', e => { const f = e.target.files[0]; if (PF.img) URL.revokeObjectURL(PF.img); PF.img = f ? URL.createObjectURL(f) : null; });
$('pfGo').addEventListener('click', pfGenerate);
$('pfRedo').addEventListener('click', pfGenerate);
$('pfSend').addEventListener('click', pfSend);

lobbyHome();
requestAnimationFrame(frame);
// respaldo: el anfitrión sigue arbitrando aunque su pestaña quede en segundo plano
setInterval(() => { const now = performance.now(); if (NET.mode === 'host' || NET.mode === 'cpu') hostTick(now); if (NET.mode === 'cpu') cpuTick(now); }, 400);
