// ====== Versión web (Netlify): salas con Supabase Realtime y lectura de fotos con Gemini ======
const CFG = window.DUELO_CONFIG;
const roomShim = (() => {
  let sb = null;
  const client = () => { if (!sb && window.supabase) sb = window.supabase.createClient(CFG.supaUrl, CFG.supaKey, {realtime: {params: {eventsPerSecond: 20}}}); return sb; };
  return {
    async join(name) {
      const c = client(); if (!c) throw {code: 'upstream_error'};
      const me = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random())).replace(/-/g, '').slice(0, 12);
      const ch = c.channel(name, {config: {presence: {key: me}}});
      let mine = {}, fns = [], timer = null;
      const snap = () => Object.entries(ch.presenceState()).map(([k, metas]) => { const m = metas[metas.length - 1] || {}; return {peer: k, presence: m.p || {}, sameTab: k === me, isMe: k === me, kind: 'viewer', guest: false, by: null}; });
      const fire = () => { const s = snap(); if (!s.some(p => p.sameTab)) s.push({peer: me, presence: mine, sameTab: true, isMe: true, kind: 'viewer', guest: false, by: null}); fns.forEach(f => { try { f({peers: s, joined: [], left: [], updated: []}); } catch (e) { console.error(e); } }); };
      ch.on('presence', {event: 'sync'}, fire);
      await new Promise((res, rej) => { const t = setTimeout(() => rej({code: 'upstream_error'}), 12000); ch.subscribe(st => { if (st === 'SUBSCRIBED') { clearTimeout(t); res(); } else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { clearTimeout(t); rej({code: 'upstream_error'}); } }); });
      const flush = () => { timer = null; ch.track({p: mine}); };
      return {
        name,
        async presence(patch) { mine = {...mine, ...patch}; for (const k in patch) if (patch[k] === null) delete mine[k]; if (!timer) timer = setTimeout(flush, 50); },
        onPeers(fn) { fns.push(fn); setTimeout(fire, 0); return () => { fns = fns.filter(f => f !== fn); }; },
        peers: snap, connected: () => true,
        async leave() { try { await ch.untrack(); await c.removeChannel(ch); } catch (e) {} }
      };
    }
  };
})();
const sampleShim = {
  limits: async () => ({images: true}),
  async json(prompt, opts = {}) {
    if (!CFG.geminiKey) throw {message: 'Falta la clave de Gemini: créala en src/config.local.js (ver README).'};
    const parts = [{text: prompt}];
    for (const b of (opts.images || [])) {
      const data = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1]); fr.onerror = rej; fr.readAsDataURL(b); });
      parts.push({inline_data: {mime_type: b.type || 'image/jpeg', data}});
    }
    let last = null;
    for (const model of CFG.geminiModels) {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {method: 'POST', headers: {'Content-Type': 'application/json', 'x-goog-api-key': CFG.geminiKey},
        body: JSON.stringify({contents: [{role: 'user', parts}], generationConfig: {responseMimeType: 'application/json', temperature: 0.4}})});
      if (r.status === 429) { last = 429; continue; }
      if (r.status === 404 || r.status === 503 || r.status === 500) { last = r.status; continue; }
      if (!r.ok) throw {message: 'Gemini respondió con el error ' + r.status + '.'};
      const j = await r.json();
      const txt = ((j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).map(p => p.text || '').join('');
      try { return JSON.parse(txt.replace(/^\s*```(json)?/i, '').replace(/```\s*$/, '')); } catch (e) { throw {message: 'La IA no devolvió un ejercicio válido. Vuelve a intentarlo.'}; }
    }
    if (last === 429) throw {code: 'rate_limited'};
    throw {message: last === 503 ? 'Gemini está saturado en este momento. Intenta de nuevo en un minuto.' : 'No encontré un modelo de Gemini disponible (' + last + ').'};
  }
};
window.claude = {use: async n => n === 'room' ? roomShim : n === 'sample' ? sampleShim : null};
