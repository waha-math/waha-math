/* يُحقن قبل الصفحة (INIT_JS في test/auto_run.py، والنتيجة في TRACE_OUT) في النسخة الإنجليزية: يلتقط الجمل المركّبة من مقاطع
   (سؤال + عدد + تتمّة، يُلحق كلٌّ بما قبله بـ append؛ قائمتها في آخر i18n/js_audit.md): معرّفات المقاطع ونصوصها والفاصل بينها (sep)،
   ونصّ الفقاعة كما صار بعد آخر مقطع. يقرؤه test/en_compound.py فيفحص الترتيب والترقيم، ويعيد نطقها بمحاكاة speechSynthesis */
(() => {
  let T; try { T = JSON.parse(sessionStorage.getItem('__en_comp')); } catch (e) {} if (!T || !T.chains) T = { chains: {}, n: 0 }; window.__trace = T;
  let cur = null;
  const save = () => { try { sessionStorage.setItem('__en_comp', JSON.stringify(T)); } catch (e) {} };
  const wrap = () => { if (typeof speakNow !== 'function' || speakNow.__comp) return false; const orig = speakNow;
    const w = function (who, id, text, opt = {}) { const r = orig.apply(this, arguments);
      try { if (!opt.keep && !opt.num && !opt.cover && !opt.hideText) {
        if (opt.append && cur) { cur.parts.push([id, String(text), opt.sep == null ? null : opt.sep]); cur.bubble = (document.querySelector('#say') || {}).textContent || '';
          const k = cur.parts.map(p => p[0]).join(' + '); if (!T.chains[k] && Object.keys(T.chains).length < 600) { T.chains[k] = { ...cur, scene: window.__scene || '', parts: cur.parts.slice() }; T.n++; save(); } }
        else cur = { who, parts: [[id, String(text), null]], bubble: '' }; } } catch (e) { T.err = String(e).slice(0, 200); save(); }
      return r; };
    w.__comp = true; window.speakNow = w; try { speakNow = w; } catch (e) {} return true; };
  const iv = setInterval(() => { try { if (wrap()) clearInterval(iv); } catch (e) {} }, 20);
})();
