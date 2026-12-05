/* =====================================================================
   النسخة الإنجليزية: النطق بثلاث لغات (يُحقن في بناء --lang en وحده، ويحلّ محلّ pickVoice وvoiceState وspeakNow وfillBubble في 10_speech.js،
   وأسماء الأصلية فيه صارت *_ar برقع src/en/patches.mjs)
   الجملة مقاطع: الإنجليزية بصوت en، ثم المصطلح بالعربية (ar) ثم بالصينية (zh-CN)، ثم ما بعده بالإنجليزية… مقطعٌ بعد مقطع،
   وتلوين الكلمات (#say .w) يتبع المقطع الجاري. ولغةٌ ليس لها صوتٌ في الجهاز تُتخطّى مقاطعها صامتةً ويبقى العرض. والـpinyin لا يُنطق.
   ولا تسجيلات بشرية (voice/ عربية)، و«تخطَّ» و«أعد الجملة» وإيقاف الدرس والقراءة الأبطأ كما في العربي (cutNow وcurrentFinish والطابور نفسه)
   ===================================================================== */
var VOICES;   /* var بلا قيمة: 10_speech.js ينادي pickVoice قبل أن يبلغ التنفيذ هذا الملف */
function pickVoice() { try { const v = speechSynthesis.getVoices(), f = (...rx) => { for (const r of rx) { const x = v.find(y => r.test(y.lang)); if (x) return x; } return null; };
    VOICES = { en: f(/^en[-_](US|GB)/i, /^en/i), ar: f(/^ar[-_](EG|SA)/i, /^ar/i), zh: f(/^zh[-_](CN|Hans)/i, /^(zh|cmn)(?![-_](TW|HK|Hant))/i, /^(zh|cmn)/i) };
    VOICE = VOICES.en;
    if (VOICE && NO_TTS === 'novoice') NO_TTS = false; else if (!VOICE && v.length && !NO_TTS) NO_TTS = 'novoice'; } catch (e) { VOICE = null; VOICES = { en: null, ar: null, zh: null }; } }
/* حال الصوت للكبار: صوتٌ إنجليزي في الجهاز (لا حزمة صوت بشري في الإنجليزية) */
function voiceState() { if (window.AndroidBridge && window.AndroidBridge.ttsState) { let s = 0; try { s = window.AndroidBridge.ttsState(); } catch (e) {} return s === 1 ? 'ok' : s >= 2 ? 'none' : 'wait'; }   /* Math Oasis على أندرويد: 1 صوت إنجليزي، 3 محركٌ بلا إنجليزي (المصطلح بالعربية والصينية إن وُجدتا)، 2 لا محرك */
  if (VOICE) return 'ok'; if (NO_TTS) return 'none'; return 'wait'; }
try { pickVoice(); speechSynthesis.addEventListener('voiceschanged', () => { pickVoice(); if (typeof voiceNote === 'function') voiceNote(); }); } catch (e) {}
const SEG_LANG = { en: 'en-US', ar: 'ar-SA', zh: 'zh-CN' };
/* الفقاعة: كلماتٌ (span.w) لكلٍّ منها مقطعه (dataset.seg: رقمه، وdataset.lang)، والمصطلح بعقدته المزيّنة (03_en_terms.js). والنصّ كما هو (textContent) */
function fillBubble(b, text, sep) { if (sep == null) b.textContent = ''; else b.appendChild(document.createTextNode(sep)); const out = []; let seg = 0, cur = 'en';
  const words = (host, s, lang) => { if (lang === 'py') { host.textContent = s; return; }   /* pinyin يُرى ولا يُنطق: لا يتلوّن */
    if (lang !== cur) { seg++; cur = lang; }
    for (const part of String(s).split(/(\s+)/)) { if (!part) continue; if (/^\s+$/.test(part) || /^[⁦-⁩]+$/.test(part)) { host.appendChild(document.createTextNode(part)); continue; }
      const w = document.createElement('span'); w.className = 'w'; w.textContent = part; w.dataset.seg = seg; w.dataset.lang = lang; host.appendChild(w); out.push(w); } };
  for (const p of termParts(text)) { if (p.k === 't') words(b, p.s, 'en'); else { b.appendChild(termNode(p, (span, s, lang) => words(span, s, lang))); cur = 'zh'; } }
  return out; }
/* مقاطع النطق بترتيبها: [{lang, text, words}] — والمصطلح: سطحه مع الإنجليزي قبله، ثم عربيّه، ثم صينيّه */
function speechSegs(text, words) { const segs = []; let cur = null;
  const push = (lang, s) => { s = termPlain(s); if (!s.trim()) return; if (cur && cur.lang === lang) cur.text += s; else { cur = { lang, text: s, words: [] }; segs.push(cur); } };
  for (const p of termParts(text)) { if (p.k === 't') push('en', p.s); else { push('en', p.en); push('ar', p.ar); push('zh', p.zh); cur = null; } }
  /* كلمات الفقاعة لكل مقطع بترتيبها (رقم المقطع في fillBubble يطابق ترتيب المقاطع هنا) */
  const byIdx = new Map(); for (const w of words) { const k = +w.dataset.seg; if (!byIdx.has(k)) byIdx.set(k, []); byIdx.get(k).push(w); }
  [...byIdx.keys()].sort((a, b) => a - b).forEach((k, i) => { if (segs[i]) segs[i].words = byIdx.get(k); });
  return segs; }
function speakNow(who, id, text, opt = {}) {
  if (!opt.keep && !opt.num && !opt.aside && !opt.hideText && !opt.cover && !opt.back) { HIST.push([who, id, text]); if (HIST.length > 40) HIST.shift(); BACK_I = null; }
  if (!opt.keep && !opt.num && !opt.aside) lastLine = { who, id, text, lesson: CUR ? CUR.id : null, hideText: !!opt.hideText };
  if (opt.onStart) try { opt.onStart(); } catch (e) {}
  const raw = text; text = G(text);
  /* opt.lc: مقطعٌ يُلحق في وسط جملة وهو يُقال وحده أيضاً بحرفٍ كبير («We measure it» + «With a ruler.» ← «with a ruler.»؛ رقعة 49_m2_r_len.js) */
  if (opt.lc) text = String(text).replace(/^([\s⁦-⁩]*)(\p{Lu})(?=\p{Ll})/u, (m, a, c) => a + c.toLowerCase());
  /* وعكسه: مقطعٌ يُلحق بعد جملةٍ تامّة («Touch its end.» + «four centimetres») يبدأ بحرفٍ كبير */
  { const bb = opt.cover ? opt.cover.querySelector('.coversay') : $('#say'); if (opt.append && bb && /[.!?][”’")]?\s*$/.test(bb.textContent || '')) text = String(text).replace(/^([\s⁦-⁩]*)(\p{Ll})/u, (m, a, c) => a + c.toUpperCase()); }
  const bubble = opt.cover ? opt.cover.querySelector('.coversay') : $('#say');
  if (!opt.cover) { $('#who').innerHTML = CHAR[who](); $('#bubble').classList.toggle('chaos', who === 'chaos'); $('#bubble').classList.toggle('hidetext', !!opt.hideText); }
  let words = [];
  if (bubble && !opt.keep && !opt.num) { if (opt.hideText) bubble.textContent = '?'; else words = fillBubble(bubble, text, opt.append && bubble.textContent ? (opt.sep != null ? opt.sep : ' ') : null); }
  if (!opt.cover && !opt.keep && !opt.num) { const sy = $('#say'); if (sy) { sy.scrollTop = 0; bubbleMore(); } }
  const talk = $('#talk'); talk.classList.add('speaking');
  const full = (id.startsWith('gen.') ? id : (CUR ? CUR.id : 'm1.u1') + '.' + id) + gSuffix(raw);
  /*T*/if (TESTHOOK) { const cv = openCover(); if (document.hidden) testBug('جملةٌ تبدأ والصفحة مخفية: ' + full); if (cv && !opt.cover) testBug('جملةٌ لغير الغطاء الظاهر (' + cv.id + '): ' + full); if (STALE) testBug('جملةٌ بعد مهلةٍ من شاشةٍ تُركت: ' + full); }/*/T*/
  /*T*/if (TESTHOOK) { (window.__clips = window.__clips || []).push(full); (window.__voiceSrc = window.__voiceSrc || []).push([full, 'device']); (window.__clipT = window.__clipT || []).push([full, 's', performance.now(), !$('#exitCover').hidden]); }/*/T*/
  return new Promise(resolve => {
    speaking = true; updateSkip(); let done = false, poll = null, safety = null, silent = null; let HL = hiliter(words);
    const finish = () => { if (done) return; done = true; HL.stop(); clearInterval(poll); clearTimeout(safety); clearTimeout(silent); speaking = false; currentFinish = null; talk.classList.remove('speaking'); updateSkip();
      /*T*/if (TESTHOOK) (window.__clipT = window.__clipT || []).push([full, 'e', performance.now(), !$('#exitCover').hidden]);/*/T*/
      if (!opt.cover && !opt.keep && !opt.num) { const sy = $('#say'); if (sy && sy.scrollHeight > sy.clientHeight + 8) try { sy.scrollTo({ top: sy.scrollHeight, behavior: RM ? 'auto' : 'smooth' }); } catch (e) { sy.scrollTop = sy.scrollHeight; } }
      resolve(); };
    currentFinish = finish;
    const plainT = termPlain(text); let quietRead = false;
    const readSilently = () => { if (done || quietRead) return; quietRead = true; if (opt.onSilent && !FAST) try { opt.onSilent(); } catch (e) {} clearTimeout(safety); clearInterval(poll); HL.stop(); HL = hiliter(words); silent = setTimeout(finish, readTime(plainT)); HL.start(readTime(plainT) * .85); };
    if (SKIPPING && !opt.cover) { if (opt.onSilent) try { opt.onSilent(); } catch (e) {} finish(); return; }
    if (SET.muted || READ.mode === 'none' || (READ.mode === 'questions' && !inItem() && !opt.cover && !opt.question)) { readSilently(); return; }
    let synth; try { synth = window.speechSynthesis; } catch (e) {}
    if (!VOICES) pickVoice();
    const anyVoice = VOICES && (VOICES.en || VOICES.ar || VOICES.zh);
    /* NO_TTS 'novoice' (لا صوت إنجليزي) لا يُسكت الجملة كلها: المصطلح يُنطق بعربيّه وصينيّه إن كان لهما صوت، والإنجليزي يُقرأ صامتاً */
    if (!synth || FAST || NO_TTS === 'fail' || ttsBridgeDown() || !anyVoice) { if (ttsBridgeDown()) NO_TTS = 'fail'; readSilently(); return; }
    /* الخطة: مقاطع بترتيبها، والإنجليزي الطويل جملٌ قصيرة (كروم يقطع الكلام الطويل)، وما لا حرف فيه (فاصلة وحدها بعد المصطلح) لا يُنطق.
       ومقطعٌ ليس للغته صوتٌ في الجهاز يُتخطّى صامتاً: زمن قراءته بلا صوت وكلماته تتلوّن، ثم ما بعده. مقطعاً بعد مقطع، لا طابور المحرّك كله */
    const segs = speechSegs(text, words), plan = [];
    for (const sg of segs) { const v = VOICES[sg.lang];
      if (!v) { plan.push({ sg, silent: true }); continue; }
      const parts = sg.lang === 'en' ? sg.text.replace(/([.!?:;,…])\s+/g, '$1\u0000').split('\u0000').filter(x => /[\p{L}\p{N}]/u.test(x)) : [sg.text.trim()];
      parts.forEach((t, j) => plan.push({ sg, t, v, first: j === 0, base: sg.text.indexOf(t) })); }
    if (!plan.some(x => !x.silent)) { readSilently(); return; }
    let started = false, i = 0, cur = null, quiet = 0, hush0 = null;
    const segMs = sg => Math.max(300, termPlain(sg.text).length * ({ slow: 105, normal: 82, fast: 66 })[SPD()]);
    const begin = () => { if (started) return; started = true; TTS_MISS = 0; clearTimeout(safety); safety = setTimeout(() => { try { synth.cancel(); } catch (e) {} finish(); }, plainT.length * (SET.slow ? 165 : 130) + 2000 + segs.length * 1500); };
    const step = () => { clearTimeout(hush0); if (done || quietRead) return; if (i >= plan.length) { finish(); return; } const x = cur = plan[i++]; x.started = false; quiet = 0;
      if (x.silent) { HL.stop(); HL = hiliter(x.sg.words); const ms = FAST ? 1 : readTime(x.sg.text) * (x.sg.lang === 'en' ? 1 : .6); HL.start(ms * .85); hush0 = setTimeout(step, ms); return; }
      const u = new SpeechSynthesisUtterance(x.t); u.lang = x.v.lang || SEG_LANG[x.sg.lang]; u.voice = x.v; u.rate = ({ slow: .72, normal: .9, fast: 1.12 })[SPD()]; u.pitch = who === 'chaos' ? 1.3 : 1;
      u.onstart = () => { if (cur !== x || done) return; x.started = true; begin(); if (x.first) { HL.stop(); HL = hiliter(x.sg.words); HL.start(segMs(x.sg)); } };
      u.onend = () => { if (cur === x) step(); };
      u.onboundary = e => { if (cur === x && e && e.name !== 'sentence' && x.base >= 0) HL.sync(x.base + (e.charIndex || 0)); };
      u.onerror = e => { if (cur !== x) return; const er = e && e.error; if (!started && !done && er !== 'interrupted' && er !== 'canceled') { NO_TTS = 'fail'; try { synth.cancel(); } catch (z) {} readSilently(); return; }
        if (er === 'interrupted' || er === 'canceled') return; step(); };
      synth.speak(u); };
    /* مراقبة: بعض الأجهزة لا تُطلق حدث النهاية؛ فمقطعٌ بدأ ثم سكت المحرّك نصف ثانية انتهى */
    poll = setInterval(() => { if (!cur || cur.silent) return; const busy = synth.speaking || synth.pending; if (busy) { if (!cur.started) { cur.started = true; begin(); } quiet = 0; } else if (cur.started && ++quiet >= 2) { const x = cur; cur = null; if (x === plan[i - 1]) step(); } }, 250);
    setTimeout(() => { if (!started && !done && !quietRead) { try { synth.cancel(); } catch (e) {} if (++TTS_MISS >= 2) NO_TTS = 'fail'; readSilently(); } }, 3000 + (plan[0] && plan[0].silent ? readTime(plan[0].sg.text) : 0));
    safety = setTimeout(finish, Math.max(12000, plainT.length * 260 + segs.length * 1500));
    const fin0 = finish; currentFinish = () => { clearTimeout(hush0); fin0(); };
    step();
  });
}
