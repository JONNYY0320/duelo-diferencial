// =================== VERIFICADOR NUMÉRICO (para lo que genera la IA) ===================
const FN = {sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, log: Math.log, sqrt: Math.sqrt, abs: Math.abs, atan: Math.atan, arctan: Math.atan, asin: Math.asin, acos: Math.acos, sinh: Math.sinh, cosh: Math.cosh};
function parseExpr(src) {
  const s = String(src).replace(/\s+/g, '').replace(/\*\*/g, '^'); let i = 0;
  const primary = () => {
    const c = s[i];
    if (c === '(') { i++; const v = expr(); if (s[i] !== ')') throw 0; i++; return v; }
    if (/[0-9.]/.test(c)) { const j = i; while (/[0-9.]/.test(s[i] || '')) i++; const n = parseFloat(s.slice(j, i)); if (isNaN(n)) throw 0; return () => n; }
    if (/[a-zA-Z]/.test(c || '')) { const j = i; while (/[a-zA-Z_0-9]/.test(s[i] || '')) i++; const id = s.slice(j, i);
      if (s[i] === '(') { const fn = FN[id]; if (!fn) throw 0; i++; const a = expr(); if (s[i] !== ')') throw 0; i++; return e => fn(a(e)); }
      if (id === 'x' || id === 'y' || id === 'C') return e => e[id]; if (id === 'e') return () => Math.E; if (id === 'pi') return () => Math.PI; throw 0; }
    throw 0;
  };
  const unary = () => { if (s[i] === '-') { i++; const v = unary(); return e => -v(e); } if (s[i] === '+') { i++; return unary(); } return power(); };
  const power = () => { const b = primary(); if (s[i] === '^') { i++; const p = unary(); return e => Math.pow(b(e), p(e)); } return b; };
  const termP = () => { let v = unary(); while (s[i] === '*' || s[i] === '/') { const op = s[i++], r = unary(), l = v; v = op === '*' ? e => l(e)*r(e) : e => l(e)/r(e); } return v; };
  const expr = () => { let v = termP(); while (s[i] === '+' || s[i] === '-') { const op = s[i++], r = termP(), l = v; v = op === '+' ? e => l(e) + r(e) : e => l(e) - r(e); } return v; };
  const r = expr(); if (i !== s.length) throw 0; return r;
}
function verify(chk) {
  try {
    let good = 0;
    const close = (a, b) => Math.abs(a - b) <= 1e-3*(1 + Math.abs(b));
    if (chk.f && chk.sol) {
      const f = parseExpr(chk.f), sol = parseExpr(chk.sol);
      for (let k = 0; k < 12 && good < 5; k++) {
        const x = 0.6 + Math.random()*1.4, C = 0.5 + Math.random()*1.5, h = 1e-5;
        const y = sol({x, C}), d = (sol({x: x + h, C}) - sol({x: x - h, C}))/(2*h), fv = f({x, y, C});
        if (![y, d, fv].every(Number.isFinite)) continue;
        if (!close(d, fv)) return false; good++;
      }
    } else if (chk.M && chk.N && chk.F) {
      const M = parseExpr(chk.M), N = parseExpr(chk.N), F = parseExpr(chk.F);
      for (let k = 0; k < 12 && good < 5; k++) {
        const x = 0.6 + Math.random()*1.4, y = 0.6 + Math.random()*1.4, h = 1e-5;
        const Fx = (F({x: x + h, y}) - F({x: x - h, y}))/(2*h), Fy = (F({x, y: y + h}) - F({x, y: y - h}))/(2*h), m = M({x, y}), n = N({x, y});
        if (![Fx, Fy, m, n].every(Number.isFinite)) continue;
        if (!close(Fx, m) || !close(Fy, n)) return false; good++;
      }
    } else return false;
    return good >= 4;
  } catch (e) { return false; }
}

