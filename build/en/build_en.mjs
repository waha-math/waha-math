// بناء النسخة الإنجليزية «Math Oasis» من المصدر نفسه (قرار فراس: تطبيقٌ مستقل بتقدّمٍ مستقل، لا يمسّ العربية):
//   node build/build.mjs --lang en [--dev] [--draft] [--term-repeat first]
//     ← dist/math_oasis.html (أو math_oasis.dev.html)
//   --draft: يسمح بنصوصٍ غير مترجمة (تبقى عربية) ويطبع تقرير التغطية؛ وبدونه يتوقّف البناء عند أي نصٍّ معروض بلا ترجمة.
// الخطوات: فحص المحتوى العربي (lint نفسه) → ترجمة المحتوى من i18n/en وتوسيع علامة المصطلح → رقع المنطق العربي وترجمة نصوص الشيفرة →
//   src/en/*.js في مواضعها → بادئة التخزين mo_ → قلب الأنماط إلى اليسار + src/en/en.css → خطوط assets/fonts/en (D256) وفحص التغطية → فحص الإنجليزية (lint_en)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { lint } from '../lint.mjs';
import { matNums } from '../d240.mjs';
import { loadContent, readModules } from '../content.mjs';
import { stripHooks } from '../build.mjs';
import { ROOT, loadGlossary, loadConfig, translateContent, loadPart } from './catalog.mjs';
import { enModules, translateHtml, translateGuard } from './jscode.mjs';
import { flipCss } from './flipcss.mjs';
import { lintEn } from './lint_en.mjs';
import { applyContentPatches } from '../../src/en/content_en.mjs';
const SRC = join(ROOT, 'src'), DIST = process.env.EN_DIST || join(ROOT, 'dist'),   /* EN_DIST: مجلّد الإخراج للفحص (test/en_run.py) */
  FONTS = join(ROOT, 'assets', 'fonts', 'en');
const read = p => readFileSync(p, 'utf8');
export const OUT_NAME = dev => dev ? 'math_oasis.dev.html' : 'math_oasis.html';

/* ---------- الخطوط (D256): كل حرفٍ في نصٍّ يُرى يغطّيه وجهٌ مضمَّن من assets/fonts/en/fonts.json ---------- */
const TEXT_RANGES = [[0x20, 0x7E], [0xA0, 0x24F], [0x2B0, 0x36F], [0x600, 0x6FF], [0x750, 0x77F], [0x8A0, 0x8FF], [0xFB50, 0xFDFF], [0xFE70, 0xFEFE], [0x2010, 0x2027], [0x2030, 0x205E], [0x2190, 0x21FF], [0x2200, 0x22FF], [0x25A0, 0x25FF], [0x2E80, 0x9FFF], [0xF900, 0xFAFF], [0xFF00, 0xFFEF]];
const FORMAT_CHARS = c => (c >= 0x200B && c <= 0x200F) || (c >= 0x2060 && c <= 0x2069) || c === 0xAD;
const urange = covers => covers.map(([a, b]) => a === b ? `U+${a.toString(16)}` : `U+${a.toString(16)}-${b.toString(16)}`).join(', ');
export function embedFontsEn(head, texts) {
  const man = join(FONTS, 'fonts.json'); if (!existsSync(man)) throw new Error('assets/fonts/en/fonts.json غير موجود: شغّل tools/fonts/make_fonts_en.py (D256)');
  const M = JSON.parse(read(man)); const G = loadGlossary();
  const css = M.faces.map(f => { const p = join(FONTS, f.file); if (!existsSync(p)) throw new Error('ملف الخط غير موجود: ' + p);
    return `@font-face { font-family: "${f.family}"; font-style: normal; font-weight: ${f.weight}; font-display: block; src: url(data:font/${f.format};base64,${readFileSync(p).toString('base64')}) format("${f.format}"); unicode-range: ${urange(f.covers)}; }\n`; }).join('');
  const cov = new Set(); for (const f of M.faces) for (const [a, b] of f.covers) for (let c = a; c <= b; c++) cov.add(c);
  const bad = new Map();
  for (const t of texts) for (const ch of t) { const c = ch.codePointAt(0); if (TEXT_RANGES.some(([a, b]) => c >= a && c <= b) && !FORMAT_CHARS(c) && !cov.has(c)) bad.set(ch, (bad.get(ch) || 0) + 1); }
  /* والمسرد كلّه (لا ما ظهر منه في الدرس وحده): حرفٌ صيني في المسرد لا يغطّيه الخط المقتطع يعني أن الخط اقتُطع من مسردٍ أقدم */
  for (const t of Object.values(G.terms)) for (const ch of [t.zh || '', t.py || '', t.en || '', t.ar || ''].join('')) { const c = ch.codePointAt(0); if (!FORMAT_CHARS(c) && c > 0x20 && !cov.has(c)) bad.set(ch, (bad.get(ch) || 0) + 1); }
  if (bad.size) throw new Error('حروف لا يغطّيها خطٌّ مضمَّن في النسخة الإنجليزية (D256): ' + [...bad].map(([ch, n]) => `U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')} «${ch}» ×${n}`).join('، ') + ' — أعد tools/fonts/make_fonts_en.py (والصيني من المسرد ' + G.file + ')');
  return { head: head.replace('<style>\n', '<style>\n' + css), faces: M.faces };
}

export function buildEn({ dev = false, draft = false, termRepeat = null } = {}) {
  const cfg = loadConfig(); const repeat = termRepeat || cfg.TERM_REPEAT || 'every';
  if (!['every', 'first'].includes(repeat)) throw new Error('TERM_REPEAT: every أو first، لا ' + repeat);
  const arContent = loadContent();
  /* المحتوى العربي يُفحص كما في البناء العربي (المصدر واحد) */
  const L = lint(arContent, readModules()); if (L.errors.length) { console.error(L.summary); for (const e of L.errors) console.error('  مخالفة:', e); throw new Error('أوقف البناءَ فحصُ المحتوى'); }
  const G = loadGlossary();
  const T = translateContent(arContent, G, repeat); const content = applyContentPatches(T.content, arContent);   /* خطواتٌ وجملٌ لا معنى لها في الإنجليزية (src/en/content_en.mjs) */
  for (const u of content.units) for (const Ls of u.lessons) for (const st of Ls.flow || []) if (st && st.mat && Array.isArray(st.mat.facts)) st.mat.avoid = [...matNums(st.mat.facts).nums].filter(n => n !== 10).sort((a, b) => a - b);
  const M = enModules({ termRepeat: repeat, glossary: G });
  /* HTML: الرأس والجسم والحارس */
  const hcat = loadPart('html'), hmiss = new Set();
  let head = translateHtml(read(join(SRC, 'head.html')), hcat, hmiss).replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">');
  const body = translateHtml(read(join(SRC, 'body.html')), hcat, hmiss), tail = read(join(SRC, 'tail.html'));
  const guard = translateGuard(read(join(SRC, 'guard.html')), hcat, hmiss);
  const fl = flipCss(read(join(SRC, 'styles.css'))); const styles = fl.css + '\n/* ===== src/en/en.css ===== */\n' + read(join(SRC, 'en', 'en.css'));
  head = head.replace('@@STYLES@@', styles);
  /* الفحص */
  const LE = lintEn({ content, glossary: G, draft, missing: { content: T.missing, js: M.missing, html: hmiss } });
  const problems = [...T.problems, ...LE.errors];
  if (problems.length) { for (const p of problems) console.error('  مخالفة:', p); throw new Error('أوقف البناءَ الإنجليزيَّ فحصُ الإنجليزية (' + problems.length + ')'); }
  if (!draft && LE.untranslated) throw new Error(`نصوص بلا ترجمة: ${LE.untranslated} (ابنِ بـ --draft للمسودّة، أو node build/i18n.mjs extract لقائمتها في i18n/en/_todo/)`);
  const codeText = M.js.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`\\])\/\/[^\n]*/g, '$1');
  const font = embedFontsEn(head, [JSON.stringify(content), codeText, body, tail, guard]);
  const js = stripHooks(M.js, dev);
  if (/<\/script/i.test(js)) throw new Error('«</script» في الشيفرة يُغلق السكربت قبل نهايته');
  const BUILD_ID = createHash('sha256').update('en').update(JSON.stringify(content)).update(M.js).digest('hex').slice(0, 8);
  const html = font.head + body + guard + '<script>\n\'use strict\';\nwindow.wahaParsed = true;\nconst BUILD_ID = \'' + BUILD_ID + '\';\nconst CONTENT = ' + JSON.stringify(content).replace(/</g, '\\u003c') + ';\n' + js + '</script>\n' + tail;
  if (/\bhp_/.test(html)) throw new Error('بقي مفتاح تخزين hp_ في النسخة الإنجليزية: يختلط تقدّمها بالعربية');
  return { html, content, lint: L, lintEn: LE, fonts: font.faces, buildId: BUILD_ID, repeat, cssFlips: fl.n };
}

export function mainEn(argv) {
  const dev = argv.includes('--dev'), draft = argv.includes('--draft'); const ti = argv.indexOf('--term-repeat'); const termRepeat = ti >= 0 ? argv[ti + 1] : null;
  mkdirSync(DIST, { recursive: true });
  const r = buildEn({ dev, draft, termRepeat });
  const out = join(DIST, OUT_NAME(dev)); writeFileSync(out, r.html);
  console.log(r.lint.summary);
  console.log(r.lintEn.report);
  console.log('الخطوط:', [...new Set(r.fonts.map(f => f.family))].join('، '), '— مضمّنة (D256)؛ TERM_REPEAT =', r.repeat, '؛ تصريحات CSS قُلبت:', r.cssFlips);
  console.log('كُتب', out, Math.round(r.html.length / 1024), 'KB', dev ? '(نسخة الفحص --dev)' : '(نسخة الأطفال)', draft ? '— مسودّة' : '');
}
