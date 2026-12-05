/* =====================================================================
   النسخة الإنجليزية: بطاقة «الصوت» في لوحة الكبار (يُحقن في بناء --lang en وحده؛ وتناديه رقعة 85_panel.js بعد رسم اللوحة)
   · لا حزمة صوتٍ عربية في الإنجليزية: زرّا الاستيراد والحذف وشرح الحزمة ورسالتها مخفيّة، والتحميل معطّل (رقعة 90_boot.js).
   · السطر يقول أيّ أصوات الجهاز موجودة: الإنجليزي للجمل، والعربي والصيني لنطق المصطلح.
   · وإن غاب الصوت الإنجليزي فتنبيهٌ كما في العربية: الجمل تُقرأ مكتوبةً، والمصطلح يُنطق بالعربية والصينية إن وُجد صوتاهما.
   النصوص هنا إنجليزية مكتوبة (لا تمرّ بالكتالوج).
   ===================================================================== */
function enVoiceStat() { if (!VOICES) try { pickVoice(); } catch (e) {} const V = VOICES || {}, nm = v => v ? (v.name || v.lang) : 'none';
  if (window.AndroidBridge && window.AndroidBridge.ttsState) return 'Device voice: ' + ({ ok: 'English ready', none: 'no English voice', wait: 'checking…' })[voiceState()];
  return `Device voices — English: ${nm(V.en)} · Arabic: ${nm(V.ar)} · Chinese: ${nm(V.zh)}`; }
function enVoiceHow() { const ua = navigator.userAgent || '';
  if (window.AndroidBridge) return 'To add it: Settings → Language & input → Text-to-speech → Google engine → Install voice data → English. Then reopen the app.';
  if (/iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'To add it: Settings → Accessibility → Spoken Content → Voices → English. Then reopen the app.';
  return 'To add it: install an English voice in the device’s speech settings, or open the app in Chrome or Edge, then reopen the app.'; }
function enVoiceCard() { const pk = $('#vpPick'), card = pk && pk.closest('.card'); if (!card) return;
  /* الحزمة: كل ما يخصّها مخفيّ (العناصر باقية لأن 85_panel.js يربط بها أحداثه) */
  card.dataset.enVoice = 1; pk.closest('.seg').hidden = true; $('#vpIn').hidden = true; $('#vpMsg').hidden = true;
  card.querySelectorAll('p.muted').forEach(p => { if (p.id !== 'vpMsg' && p.querySelector('code')) p.hidden = true; });
  const st = $('#vpStat'); if (st) st.textContent = enVoiceStat();
  /* التنبيه: لا صوت إنجليزي في الجهاز */
  const old = $('#noTts'); if (old) old.remove();
  if (voiceState() === 'none') { const V = VOICES || {}, also = [V.ar && 'Arabic', V.zh && 'Chinese'].filter(Boolean);
    const p = document.createElement('p'); p.className = 'note'; p.id = 'noTts';
    p.textContent = 'There is no English voice on this device, so the sentences are shown written, for their reading time, and not heard. '
      + (also.length ? `Math terms are still spoken in ${also.join(' and ')}. ` : '') + enVoiceHow();
    (st ? st.parentNode : card).insertBefore(p, st ? st.nextSibling : card.firstChild); } }
