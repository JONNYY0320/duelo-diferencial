// =================== GENERADOR DE EDO (variantes infinitas, siempre correctas) ===================
const SUPM = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
const sup = n => String(n).split('').map(c => SUPM[c]).join('');
const ri = (a, b) => a + Math.floor(Math.random()*(b - a + 1));
const sg = () => Math.random() < .5 ? -1 : 1;
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const mn = s => String(s).replace(/-/g, '−');
function fr(n, d) { if (d < 0) { n = -n; d = -d; } const k = gcd(n, d) || 1; n /= k; d /= k; return d === 1 ? String(n) : n + '/' + d; }
function cf(c, v) { const s = String(c); if (v === '') return mn(s); if (s === '1') return v; if (s === '-1') return '−' + v; return mn(s.includes('/') ? '(' + s + ')' : s) + v; }
const xp = n => n === 0 ? '' : n === 1 ? 'x' : 'x' + sup(n);
const term = (c, n) => n === 0 ? mn(c) : cf(c, xp(n));
const ex = a => 'e' + (a === 1 ? '' : a === -1 ? '⁻' : sup(a)) + 'ˣ';
const st = (c, v) => (c > 0 ? '+ ' : '− ') + cf(Math.abs(c), v);
const GEN = {
 easy: [
  () => { const a = sg()*ri(1, 4), n = ri(0, 3), k = fr(a, n + 1), t = term(a, n);
    const rhs = t === '1' ? 'y' : t === '−1' ? '−y' : t + '·y';
    return {l: 'sep', ec: 'y′ = ' + rhs, chk: {f: `${a}*x^${n}*y`, sol: `C*exp(${a}/${n + 1}*x^${n + 1})`}, st: [
     [['Separable', 0], ['Lineal de primer orden', 1, 'Funciona, pero separar es más directo.'], ['Exacta', 2, 'No está escrita como M dx + N dy = 0 exacta.']],
     [[`dy / y = ${term(a, n)} dx`, 0], [`dy / y = ${term(-a, n)} dx`, 1, 'Signo cambiado al separar.'], [`y dy = ${term(a, n)} dx`, 2, 'y debía pasar dividiendo.']],
     [[`ln|y| = ${term(k, n + 1)} + C`, 0], n > 0 ? [`ln|y| = ${term(a, n + 1)} + C`, 1, `Al integrar se divide para ${n + 1}.`] : [`ln|y| = ${term(-a, 1)} + C`, 1, 'Signo cambiado al integrar.'], [`1/y = ${term(k, n + 1)} + C`, 2, '∫dy/y es ln|y|, no 1/y.']],
     [[`y = C·e^(${term(k, n + 1)})`, 0], [`y = e^(${term(k, n + 1)}) + C`, 1, 'e^(a + C) = C·eᵃ: la constante multiplica.'], [`y = ${term(k, n + 1)} + C`, 2, 'Para quitar ln se aplica exponencial.']]]}; },
  () => { const a = sg()*ri(1, 4), n = ri(0, 2), k = fr(a, n + 1), k2 = fr(2*a, n + 1);
    return {l: 'sep', ec: `y′ = ${term(a, n)} / y`, chk: {f: `${a}*x^${n}/y`, sol: `sqrt(2*${a}/${n + 1}*x^${n + 1}+C+20)`}, st: [
     [['Separable', 0], ['Bernoulli (n = −1)', 1, 'Sirve, pero separar es más corto.'], ['Lineal de primer orden', 2, 'y está dividiendo: no es lineal.']],
     [[`y dy = ${term(a, n)} dx`, 0], [`y dy = ${term(-a, n)} dx`, 1, 'Signo cambiado.'], [`dy / y = ${term(a, n)} dx`, 2, 'y estaba dividiendo: pasa multiplicando.']],
     [[`y²/2 = ${term(k, n + 1)} + C`, 0], n > 0 ? [`y²/2 = ${term(a, n + 1)} + C`, 1, `Al integrar se divide para ${n + 1}.`] : [`y²/2 = ${term(-k, 1)} + C`, 1, 'Signo cambiado.'], [`ln|y| = ${term(k, n + 1)} + C`, 2, '∫y dy = y²/2, no ln|y|.']],
     [[`y = ±√(${term(k2, n + 1)} + C)`, 0], [`y = ±√(${term(k, n + 1)} + C)`, 1, 'Faltó multiplicar por 2 antes de la raíz.'], [`y = ${term(k, n + 1)} + C`, 2, 'Desapareció y²: no despejaste.']]]}; },
  () => { const a = sg()*ri(1, 3), b = sg()*ri(2, 3), k = fr(a, b), E = ex(b), e2 = c => cf(c, E);
    return {l: 'sep', ec: `y′ = ${e2(a)}·y`, chk: {f: `${a}*exp(${b}*x)*y`, sol: `C*exp(${a}/${b}*exp(${b}*x))`}, st: [
     [['Separable', 0], ['Lineal de primer orden', 1, 'Funciona, pero separar es más directo.'], ['Bernoulli', 2, 'No hay término yⁿ con n ≠ 0, 1.']],
     [[`dy / y = ${e2(a)} dx`, 0], [`dy / y = ${e2(-a)} dx`, 1, 'Signo cambiado al separar.'], [`y dy = ${e2(a)} dx`, 2, 'y debía pasar dividiendo.']],
     [[`ln|y| = ${e2(k)} + C`, 0], [`ln|y| = ${e2(a*b)} + C`, 1, `Al integrar e^(${b}x) se divide para ${b}.`], [`ln|y| = ${e2(a)}·x + C`, 2, 'La exponencial no se integra como constante.']],
     [[`y = C·e^(${e2(k)})`, 0], [`y = e^(${e2(k)}) + C`, 1, 'La constante multiplica.'], [`y = ${e2(k)} + C`, 2, 'Para quitar ln se aplica exponencial.']]]}; }
 ],
 hard: [
  () => { const a = sg()*ri(2, 5), b = sg()*ri(1, 9), p = fr(b, a);
    return {l: 'lin', ec: `y′ ${st(a, 'y')} = ${mn(b)}`, chk: {f: `${b}-${a}*y`, sol: `${b}/${a}+C*exp(-${a}*x)`}, st: [
     [['Lineal de primer orden', 0], ['Separable', 1, 'También sale separando, pero lineal es el método del tema.'], ['Bernoulli', 2, 'No hay término yⁿ con n ≠ 0, 1.']],
     [[`μ = ${ex(a)}`, 0], [`μ = ${ex(-a)}`, 1, 'μ = e^(+∫P dx): signo cambiado.'], [`μ = ${cf(a, 'x')}`, 2, 'Faltó la exponencial en μ.']],
     [[`${ex(a)}·y = ${cf(p, ex(a))} + C`, 0], [`${ex(a)}·y = ${cf(b*a, ex(a))} + C`, 1, `Al integrar e^(${a}x) se divide para ${a}.`], [`${ex(a)}·y = ${cf(b, 'x')} + C`, 2, 'Faltó multiplicar el lado derecho por μ.']],
     [[`y = ${mn(p)} + C·${ex(-a)}`, 0], [`y = ${mn(p)} + C`, 1, 'La C también se divide para μ.'], [`y = ${cf(b, 'x')} + C·${ex(a)}`, 2, 'Arrastraste un error grave.']]]}; },
  () => { const n = ri(1, 3), m = ri(0, 2), s = m + n + 1, R = m === 0 ? '1' : xp(m);
    return {l: 'lin', ec: `y′ + ${n === 1 ? '' : n}y/x = ${R}`, sub: 'x > 0', chk: {f: `x^${m}-${n}*y/x`, sol: `x^${m + 1}/${s}+C*x^(-${n})`}, st: [
     [['Lineal de primer orden', 0], ['Exacta con factor integrante', 1, 'Llegas, pero es el camino largo.'], ['Separable', 2, 'No se separa como g(x)·h(y).']],
     [[`μ = ${xp(n)}`, 0], [`μ = 1/${xp(n)}`, 1, 'Signo: μ = e^(+∫P dx).'], [`μ = ${n === 1 ? '' : n + '·'}ln x`, 2, 'Faltó la exponencial: e^(n·ln x) = xⁿ.']],
     [[`${xp(n)}·y = ${cf(fr(1, s), xp(s))} + C`, 0], [`${xp(n)}·y = ${cf(fr(1, s + 1), xp(s))} + C`, 1, `Al integrar x^${s - 1} se divide para ${s}.`], [`${xp(n)}·y = ${R} + C`, 2, 'No integraste ni multiplicaste por μ.']],
     [[`y = ${cf(fr(1, s), xp(m + 1))} + C/${xp(n)}`, 0], [`y = ${cf(fr(1, s), xp(m + 1))} + C`, 1, 'La C también se divide para μ.'], [`y = ${cf(fr(1, s), xp(s))} + C`, 2, 'No dividiste para μ.']]]}; },
  () => { const a = ri(1, 4), b = ri(1, 4), p = fr(b, a);
    return {l: 'ber', ec: `y′ ${st(a, 'y')} = ${cf(b, 'y²')}`, chk: {f: `${b}*y^2-${a}*y`, sol: `1/(${b}/${a}+C*exp(${a}*x))`}, st: [
     [['Bernoulli (n = 2)', 0], ['Separable', 1, 'Sirve, pero requiere fracciones parciales.'], ['Lineal de primer orden', 2, 'El término y² la hace no lineal.']],
     [[`v = 1/y → v′ ${st(-a, 'v')} = ${mn(-b)}`, 0], [`v = 1/y → v′ ${st(a, 'v')} = ${mn(b)}`, 1, 'v′ = −y′/y²: se perdió el signo.'], [`v = y² → v′ ${st(2*a, 'v')} = ${mn(2*b)}`, 2, 'El cambio correcto es v = y^(1−n) = 1/y.']],
     [[`v = ${mn(p)} + C·${ex(a)}`, 0], [`v = ${mn(fr(-b, a))} + C·${ex(a)}`, 1, 'Signo de la solución particular.'], [`v = ${cf(-b, 'x')} + C`, 2, 'Faltó el factor integrante.']],
     [[`y = 1 / (${mn(p)} + C·${ex(a)})`, 0], [`y = ${mn(p)} + C·${ex(a)}`, 1, 'Ese es v: falta regresar con y = 1/v.'], [`y = 1 / (${cf(-b, 'x')} + C)`, 2, 'Arrastraste el error de la lineal.']]]}; },
  () => { const a = ri(1, 3), b = sg()*ri(1, 5), c = sg()*ri(1, 5);
    return {l: 'exa', ec: `(${cf(2*a, 'xy')} ${st(b, '')}) dx + (${cf(a, 'x²')} ${st(c, '')}) dy = 0`, chk: {M: `2*${a}*x*y+${b}`, N: `${a}*x^2+${c}`, F: `${a}*x^2*y+${b}*x+${c}*y`}, st: [
     [['Exacta', 0], ['Lineal de primer orden', 1, 'También es lineal en y, pero ya es exacta.'], ['Separable', 2, 'x y y están mezcladas.']],
     [[`M_y = ${cf(2*a, 'x')} = N_x;  F = ${cf(a, 'x²y')} ${st(b, 'x')} + h(y)`, 0], [`M_y = ${cf(2*a, 'x')} = N_x;  F = ${cf(a, 'x²y')} ${st(b, 'x')}`, 1, 'Faltó la función h(y).'], [`M_y = ${cf(2*a, 'y')} ≠ N_x: no es exacta`, 2, `∂M/∂y = ${cf(2*a, 'x')}: sí es exacta.`]],
     [[`h′(y) = ${mn(c)} → h = ${cf(c, 'y')}`, 0], [`h′(y) = ${mn(c)} → h = ${cf(-c, 'y')}`, 1, 'Signo de h(y).'], [`h(y) = ${cf(fr(c, 2), 'y²')}`, 2, 'Integraste algo que no era h′(y).']],
     [[`${cf(a, 'x²y')} ${st(b, 'x')} ${st(c, 'y')} = C`, 0], [`${cf(a, 'x²y')} ${st(b, 'x')} ${st(-c, 'y')} = C`, 1, 'El signo de h(y) quedó mal.'], [`${cf(a, 'x²y')} = C`, 2, 'Perdiste términos de F.']]]}; },
  () => { const k = sg()*ri(2, 4), y0 = ri(2, 6);
    return {l: 'pvi', ec: `y′ = ${cf(k, 'y')}`, sub: `y(0) = ${y0}`, chk: {f: `${k}*y`, sol: `C*exp(${k}*x)`}, st: [
     [['Separable', 0], ['Lineal de primer orden', 1, 'Sirve, pero separar es inmediato.'], ['Exacta', 2, 'No está en forma exacta.']],
     [[`dy / y = ${mn(k)} dx`, 0], [`dy / y = ${fr(1, k)} dx`.replace('-', '−'), 1, `El ${mn(k)} multiplica, no divide.`], [`y dy = ${mn(k)} dx`, 2, 'y debe pasar dividiendo.']],
     [[`y = C·${ex(k)}`, 0], [`y = ${ex(k)} + C`, 1, 'La constante multiplica.'], [`y = C·x${sup(Math.abs(k) + 1)}`, 2, 'ln|y| = kx + C da una exponencial.']],
     [[`y = ${y0}·${ex(k)}`, 0], [`y = ${y0}·${ex(-k)}`, 1, 'Signo cambiado en el exponente.'], [`y = ${y0} + ${ex(k)}`, 2, `C multiplica: y(0) = C = ${y0}.`]]]}; }
 ]
};

