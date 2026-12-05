// رقع الرموز للنسخة الإنجليزية (براهين المرحلة الرابعة، والمعادلات، والإحداثيات):
//   · حرفٌ واحدٌ رمزاً في الشيفرة («أ»، «هـ»، «ب′») يُبدَّل آلياً من i18n/en/letters.json (build/en/jscode.mjs، letterOf)، فجداول الحروف
//     (PF_TRI وPF_LMAP وLTR…) تصير لاتينية بلا رقعة؛ والفاصلة العربية وحدها في صيغة («(${x} ، ${y})») تصير «, » آلياً (punct).
//   · وما بقي منطقاً عربياً (تعبيرٌ نمطي بحروف عربية، أو رموزٌ تُرصف من اليمين أو تُعكس لتُقرأ من اليمين) له هنا بديله.
// والأرقام غربية دائماً في الإنجليزية (رقعة SET.digits في patches.mjs)، فـ MF وvisualLine وcoPair تكتب من اليسار وحدها.
const S = (file, find, replace, why, n) => ({ file, find, replace, why: 'رموز: ' + why, ...(n ? { n } : {}) });
export const SYM_PATCHES = [
  /* البرهان (M4): صور البرهان بحروفٍ أخرى. الحروف اللاتينية في الجملة المترجمة كلمةٌ من حروفٍ كبيرة («AB»، «∠ABC»، «A»)؛
     و«A» وحدها في أول الجملة وبعدها كلمةٌ صغيرة أداةُ تنكير لا نقطة */
  S('49_m4_c_proof.js', 'const pfLetters = (s, v) => { const M = PF_LMAP[v]; return M ? String(s).replace(/(^|[^\\u0621-\\u064A\\u064B-\\u0652]|وَ)([أبجدمنرقو])(?![\\u0621-\\u064A\\u064B-\\u0652])/g, (m, p, c) => p + (M[c] || c)) : s; };',
    'const pfLetters = (s, v) => { const M = PF_LMAP[v]; if (!M) return s; const str = String(s); return str.replace(/(?<![A-Za-z])[A-Z]+(?![A-Za-z])/g, (w, at) => { if (![...w].every(c => M[c])) return w;'
    + ' if (w === \'A\' && /^(|[\\s\\S]*[.!?:]\\s+)$/.test(str.slice(0, at)) && /^\\s+[a-z]/.test(str.slice(at + 1))) return w; return [...w].map(c => M[c].toUpperCase()).join(\'\'); }); };',
    'pfLetters يبدّل حروف النقاط اللاتينية في جمل البرهان المترجمة (وأداة التنكير «A» لا تُمسّ)، وبحرفٍ كبير دائماً (ع في الجدول مجهولٌ z في letters.json، وهنا نقطة Z)'),
  /* س ص ع رؤوسُ مثلثٍ في صور البرهان (PF_TRI وPF_INEQ) ونقطةٌ في الرسم (برهان ASA في m4.u3.d2): نقاطٌ بحروفٍ كبيرة X Y Z، لا مجاهيل x y z
     (letters.json يجعلها مجاهيل، وهي كذلك في المعادلات والمحورين) */
  S('49_m4_c_proof.js', "{ L: ['س', 'ص', 'ع'],", "{ L: ['X', 'Y', 'Z'],", 'رؤوس المثلث الرابع في صور البرهان وفي صور المتباينة: X Y Z', 2),
  S('49_m4_d_cong.js', "pfLab(g, X[0] - 12, X[1] - 6, 'س', { col: CG.q, fs: 16 })", "pfLab(g, X[0] - 12, X[1] - 6, 'X', { col: CG.q, fs: 16 })", 'النقطة الأخرى على الضلع في برهان ASA: X'),
  /* فيثاغورس: أ وب وج في رسم المربع (ضلعه أ + ب) أطوالٌ لا نقاط: a وb وc كما في «a² + b² = c²» */
  S('49_m4_e_pyth.js', "O[1] - 4, 'أ', { fs: 14 }); pfLab(g, (P(a, 0)[0] + P(a + b, 0)[0]) / 2, O[1] - 4, 'ب', { fs: 14 }); pfLab(g, (Q[0][0] + Q[1][0]) / 2 - 6, (Q[0][1] + Q[1][1]) / 2 + 14, 'ج', { fs: 14, col: PY.c });",
    "O[1] - 4, 'a', { fs: 14 }); pfLab(g, (P(a, 0)[0] + P(a + b, 0)[0]) / 2, O[1] - 4, 'b', { fs: 14 }); pfLab(g, (Q[0][0] + Q[1][0]) / 2 - 6, (Q[0][1] + Q[1][1]) / 2 + 14, 'c', { fs: 14, col: PY.c });",
    'أطوال برهان فيثاغورس بحروفٍ صغيرة a b c'),
  S('49_m4_c_proof.js', 'String(txt).split(/(?<=،)\\s+/)', 'String(txt).split(/(?<=,)\\s+/)', 'بطاقة المستوى الثاني تُقسم عند الفاصلة اللاتينية'),
  S('49_m4_d_cong4b.js', "sd + ' ج = ' + MS(String(it.L))", "sd + 'C = ' + MS(String(it.L))", 'الضلع الثالث المعلوم «AC = 5» بلا مسافة بين حرفيه'),
  /* المعادلة y = mx + b: الذرّات كانت تُعكس دائماً لتُقرأ من اليمين (فيها س وص)؛ وبالحروف اللاتينية تُقرأ من اليسار */
  S('49_m4_f_coord4.js', "const c4EqVis = (m, b) => c4EqAtoms(m, b).map(t => /\\d/.test(t) ? MS(t) : t).reverse().join('');", "const c4EqVis = (m, b) => c4EqAtoms(m, b).map(t => /\\d/.test(t) ? MS(t) : t).join('');",
    'المعادلة y = mx + b من اليسار'),
  /* قاعدة التحويل (x, y) → (−x, y): الرموز من اليسار، والسهم إلى اليمين */
  S('49_m4_j_xf9.js', 'const ws = tok.map(t => W[t] || 15), tot = ws.reduce((a, b) => a + b, 0); let x = cx + tot / 2;', 'const ws = tok.map(t => W[t] || 15), tot = ws.reduce((a, b) => a + b, 0); let x = cx - tot / 2;', 'قاعدة التحويل تبدأ من اليسار'),
  S('49_m4_j_xf9.js', "tok.forEach((t, i) => { const c = x - ws[i] / 2; x -= ws[i]; if (t === '←') { geoLine(g, c + 10, y + 16, c - 9, y + 16, { color: col, w: 2.6 }); geoArrow(g, c - 10, y + 16, 180, col, 7); return; }",
    "tok.forEach((t, i) => { const c = x + ws[i] / 2; x += ws[i]; if (t === '←') { geoLine(g, c - 10, y + 16, c + 9, y + 16, { color: col, w: 2.6 }); geoArrow(g, c + 10, y + 16, 0, col, 7); return; }",
    'كل رمزٍ في موضعه من اليسار، والسهم المرسوم إلى اليمين'),
  S('49_m4_j_xf9.js', "const e = el('text', { x: c, y: y + 22, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: col, direction: 'rtl' }, g); e.textContent = sub(t); });",
    "const e = el('text', { x: c, y: y + 22, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: col, direction: 'ltr' }, g); e.textContent = sub(t); });", 'والقوسان لا ينعكسان'),
  /* «△ABC ≅ △DEF» من اليسار، والرؤوس بلا مسافات */
  S('49_m3_f_xf.js', "t1 = ['a', 'b', 'j'].map(k => LTR[k]).join(' '), t2 = (o.n2 || ['d', 'h', 'w']).map(k => LTR[k]).join(' ');", "t1 = ['a', 'b', 'j'].map(k => LTR[k]).join(''), t2 = (o.n2 || ['d', 'h', 'w']).map(k => LTR[k]).join('');",
    'رؤوس المثلث متلاصقة «ABC»'),
  S('49_m3_f_xf.js', 'let x = cx + W / 2;\n  xfTriSym(g, x - 7, y, 1, col); x -= 20; a.setAttribute(\'x\', x - wa / 2); x -= wa + 12; xfCongSym(g, x - 8, y + 1, 1, col); x -= 28; xfTriSym(g, x - 7, y, 1, col); x -= 20; b.setAttribute(\'x\', x - wb / 2);',
    'let x = cx - W / 2;\n  xfTriSym(g, x + 7, y, 1, col); x += 20; a.setAttribute(\'x\', x + wa / 2); x += wa + 12; xfCongSym(g, x + 8, y + 1, 1, col); x += 28; xfTriSym(g, x + 7, y, 1, col); x += 20; b.setAttribute(\'x\', x + wb / 2);',
    'عبارة التطابق من اليسار: المثلث ورؤوسه، ثم ≅، ثم صورته'),
  /* تعبير الرموز «AB ∥ CD» من اليسار */
  S('49_m2_lines2_cross.js', 'W = parts.reduce((a, p) => a + p.w + gap, -gap); cx = x + W / 2;', 'W = parts.reduce((a, p) => a + p.w + gap, -gap); cx = x - W / 2;', 'تعبير الرموز يبدأ من اليسار'),
  S('49_m2_lines2_cross.js', 'for (const p of parts) { const mid = cx - p.w / 2;', 'for (const p of parts) { const mid = cx + p.w / 2;', 'موضع كل رمز'),
  S('49_m2_lines2_cross.js', 't.textContent = p.txt; } cx -= p.w + gap; }', 't.textContent = p.txt; } cx += p.w + gap; }', 'والتالي على يمينه'),
  /* «sin 30° = ?» من اليسار: الدالة ثم الزاوية ثم المساواة؛ والذيل «0.5 =» يصير «= 0.5» */
  S('49_m4_i_trig.js', "function c8FnLabel(g, x, y, fn, deg, o = {}) { const fs = o.fs || 19, col = o.col || C8.ink; preLab(g, x + 36, y, labelText('c8Fn.' + fn), { dir: 'rtl', fs, col }); if (deg != null) degText(g, x, y, deg, { size: fs, color: col }); preLab(g, deg != null ? x - 22 : x + 12, y, o.tail ?? '؟ =', { fs, col, anchor: 'end' }); }",
    "function c8FnLabel(g, x, y, fn, deg, o = {}) { const fs = o.fs || 19, col = o.col || C8.ink, tail = String(o.tail ?? '? =').replace(/^(.*?)\\s*=\\s*$/, '= $1');"
    + " if (deg != null) { preLab(g, x - 28, y, labelText('c8Fn.' + fn), { fs, col, anchor: 'end' }); degText(g, x, y, deg, { size: fs, color: col }); preLab(g, x + 30, y, tail, { fs, col, anchor: 'start' }); }"
    + " else { preLab(g, x + 20, y, labelText('c8Fn.' + fn), { fs, col, anchor: 'end' }); preLab(g, x + 28, y, tail, { fs, col, anchor: 'start' }); } }",
    'الدالة المثلثية من اليسار'),
  S('49_m4_b_pre.js', "preLab(t, 210, 44, labelText('preSin'), { dir: 'rtl', fs: 19 }); degText(t, 176, 44, item.deg, { size: 19, color: PRE.ink }); preLab(t, 138, 44, '؟ =', { fs: 19 });",
    "preLab(t, 148, 44, labelText('preSin'), { fs: 19, anchor: 'end' }); degText(t, 176, 44, item.deg, { size: 19, color: PRE.ink }); preLab(t, 206, 44, '= ?', { fs: 19, anchor: 'start' });",
    '«sin 30° = ?» من اليسار'),
];
