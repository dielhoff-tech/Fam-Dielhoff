/* Eenvoudig slot: vraagt één keer om de code en onthoudt die op dit apparaat.
   Houdt toevallige bezoekers tegen, het is geen echte beveiliging.
   Andere code: vervang SLOT door de sha256 van 'fam-dielhoff:' + de nieuwe code (alleen cijfers). */
(() => {
  const SLOT = '44dc7a24d296e19c02cfc23a6dc29886d6d1b26520e11643299c139179bfcb11';
  const KEY = 'fam-slot', root = document.documentElement;
  const lees = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  if (lees() === SLOT) return;
  const css = document.createElement('style');
  css.textContent = `
    html.dicht body > *:not(#slot) { display: none !important; }
    #slot { position: fixed; inset: 0; z-index: 9999; display: grid; place-items: center; padding: 20px; background: linear-gradient(135deg,#d06a2b,#b34e31); color: #fff; font: 17px/1.5 Nunito, system-ui, sans-serif; }
    #slot form { width: 100%; max-width: 320px; text-align: center; }
    #slot h1 { font-size: 32px; font-weight: 800; line-height: 1.1; margin: 0 0 10px; color: #fff; }
    #slot label { display: block; margin-bottom: 12px; }
    #slot input { width: 100%; height: 60px; border: 0; border-radius: 14px; text-align: center; font: 800 28px Nunito, system-ui, sans-serif; letter-spacing: 8px; background: #fdf6ec; color: #3b2a1a; }
    #slot button { width: 100%; min-height: 50px; margin-top: 12px; border: 0; border-radius: 14px; background: #3b2a1a; color: #fff; font: 800 17px Nunito, system-ui, sans-serif; cursor: pointer; }
    #slot :focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
    #slot p { min-height: 26px; margin: 12px 0 0; }`;
  document.head.append(css);
  root.classList.add('dicht');
  const hash = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
  addEventListener('DOMContentLoaded', () => {
    const el = document.createElement('div');
    el.id = 'slot';
    el.innerHTML = '<form><h1>Familie Dielhoff</h1><label for="slotcode">Vul onze code in</label><input id="slotcode" type="password" inputmode="numeric" autocomplete="off"><button>Naar binnen</button><p role="alert"></p></form>';
    document.body.append(el);
    const inp = el.querySelector('input'), msg = el.querySelector('p');
    inp.focus();
    el.querySelector('form').onsubmit = async e => {
      e.preventDefault();
      if (await hash('fam-dielhoff:' + inp.value.replace(/\D/g, '')) === SLOT) {
        try { localStorage.setItem(KEY, SLOT); } catch {}
        root.classList.remove('dicht'); el.remove(); css.remove();
        dispatchEvent(new Event('resize'));
        const doel = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
        if (doel) doel.scrollIntoView();
      } else { msg.textContent = 'Dat is niet de goede code.'; inp.value = ''; inp.focus(); }
    };
  });
})();
