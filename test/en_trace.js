/* يُحقن قبل الصفحة (INIT_JS في test/auto_run.py) في النسخة الإنجليزية: كل ربع ثانية يمرّ على ما يُرى في الصفحة (النصوص، وaria-label، وتسميات الرسم)
   ويسجّل كل نصٍّ فيه حرف عربي أو صيني خارج بيان المصطلح (⁨surface (⁧عربي⁩ · 中文 pinyin)⁩)، بمشهده (window.__scene). يقرؤه test/en_run.py */
(() => {
  /* يبقى في sessionStorage عبر إعادة التحميل (السائق يعيد فتح الصفحة في آخره)، لا في localStorage فلا يُخلط بتخزين التطبيق */
  let T; try { T = JSON.parse(sessionStorage.getItem('__en_trace')); } catch (e) {} if (!T || !T.seen) T = { seen: {}, terms: 0 }; window.__trace = T;
  const GLOSS = /⁨[^⁨⁩]*? \(⁧[^⁩]*⁩ · \S+ [^)⁩]*\)⁩/g, BAD = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿⺀-鿿]/;
  const vis = e => { try { if (!e || !e.isConnected) return false; if (e.closest('[hidden]')) return false; if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; } catch (x) { return false; } };
  const rec = (s, where) => { const t = String(s).replace(GLOSS, ''); if (!BAD.test(t)) return; const k = String(s).trim(); if (!T.seen[k]) T.seen[k] = { where, scene: window.__scene || '', n: 0 }; T.seen[k].n++; };
  const scan = () => { if (!document.body) return; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) { if (!BAD.test(n.data)) continue; const p = n.parentElement; if (!p || p.closest('script,style')) continue; const box = p.closest('text') || p;
      if (vis(box)) { const host = p.closest('#say, .coversay, text, .term') || p;
        /* تسميةٌ في الرسم زيّنها عرض المصطلح أسطراً (tspan.t-arw وt-zh): عربيّها وصينيّها بيانُ مصطلح، وما سواهما يُفحص */
        if (host.tagName === 'text' && host.querySelector('tspan.t-arw')) { if (p.closest('tspan.t-arw, tspan.t-zh')) continue; rec(n.data, 'text'); continue; }
        rec(host.textContent, 'text'); } }
    for (const e of document.querySelectorAll('[aria-label]')) { const a = e.getAttribute('aria-label'); if (BAD.test(a) && vis(e)) rec(a, 'aria'); }
    T.terms = Math.max(T.terms, document.querySelectorAll('.term, tspan.t-arw').length); try { sessionStorage.setItem('__en_trace', JSON.stringify(T)); } catch (e) {} };
  /* وعرضٌ أو ارتفاعٌ سالب يُكتب في الرسم (المتصفح يرفضه برسالة console لا تقول مشهدها): يُسجَّل بمشهده ونصّ ما حوله */
  try { const sa = Element.prototype.setAttribute; Element.prototype.setAttribute = function (k, v) { if ((k === 'width' || k === 'height') && this instanceof SVGElement && +v < 0) { (T.neg = T.neg || []).length < 40 && T.neg.push([window.__scene || '', this.tagName, k, String(v).slice(0, 12), ((this.parentNode && this.parentNode.textContent) || '').replace(/[⁦-⁩]/g, '').slice(0, 80)]); try { sessionStorage.setItem('__en_trace', JSON.stringify(T)); } catch (e) {} } return sa.call(this, k, v); }; } catch (e) {}
  setInterval(() => { try { scan(); } catch (e) { T.err = String(e && e.stack || e).slice(0, 300); try { sessionStorage.setItem('__en_trace', JSON.stringify(T)); } catch (x) {} } }, 250);
})();
