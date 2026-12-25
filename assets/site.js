/* Small helper that runs the live screens: lookups, flashcards and calculators.
   Each live area in a page is marked data-live="name". Its layout is in the
   matching <script type="text/template" id="view-name">, near the end of the page.
   {{ name }} prints a value, <sc-if> shows or hides, <sc-for> repeats. */
(function (root) {
  const read = (scope, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), scope);
  const safe = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  function render(tpl, scope, actions) {
    let out = '', at = 0, m;
    const open = /<sc-(for|if)\b([^>]*)>/g;
    const print = (s) => s
      .replace(/\son([A-Z][a-z]+)="\{\{\s*([^}]+?)\s*\}\}"/g, (_, type, path) => ` data-on-${type.toLowerCase()}="${actions.push(read(scope, path)) - 1}"`)
      .replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_, path) => { const v = read(scope, path); return v == null ? '' : safe(v); });
    while ((open.lastIndex = at, m = open.exec(tpl))) {
      out += print(tpl.slice(at, m.index));
      const tag = new RegExp(`<(/?)sc-${m[1]}\\b[^>]*>`, 'g');
      let depth = 1, x; const start = tag.lastIndex = open.lastIndex;
      while (depth && (x = tag.exec(tpl))) depth += x[1] ? -1 : 1;
      const inner = tpl.slice(start, x.index); at = tag.lastIndex;
      const value = read(scope, m[2].match(/(?:list|value)="\{\{\s*([^}]+?)\s*\}\}"/)[1]);
      if (m[1] === 'if') { if (value) out += render(inner, scope, actions); }
      else { const as = m[2].match(/\bas="(\w+)"/)[1]; for (const item of value || []) out += render(inner, { ...scope, [as]: item }, actions); }
    }
    return out + print(tpl.slice(at));
  }

  /* Update only what changed, so typing keeps its place and animations keep running. */
  function patch(from, to) {
    const a = [...from.childNodes], b = [...to.childNodes];
    b.forEach((n, i) => {
      const o = a[i];
      if (!o) return from.appendChild(n);
      if (o.nodeName !== n.nodeName) return from.replaceChild(n, o);
      if (o.nodeType !== 1) { if (o.data !== n.data) o.data = n.data; return; }
      for (const { name } of [...o.attributes]) if (!n.hasAttribute(name)) o.removeAttribute(name);
      for (const { name, value } of [...n.attributes]) if (o.getAttribute(name) !== value) o.setAttribute(name, value);
      patch(o, n);
      if (/^(INPUT|SELECT)$/.test(o.nodeName) && o.value !== n.getAttribute('value')) o.value = n.getAttribute('value');
    });
    a.slice(b.length).forEach((n) => n.remove());
  }

  class Live {
    constructor() { this.state = {}; }
    setState(change) { Object.assign(this.state, change); if (this.draw) this.draw(); }
  }

  function start(Component) {
    const app = new Component(), areas = [...document.querySelectorAll('[data-live]')];
    app.draw = () => {
      const values = app.renderVals();
      for (const el of areas) {
        const next = document.createElement('div');
        el.actions = [];
        next.innerHTML = render(document.getElementById('view-' + el.dataset.live).textContent.trim(), values, el.actions);
        patch(el, next);
      }
    };
    for (const el of areas) for (const type of ['click', 'input', 'change'])
      el.addEventListener(type, (e) => {
        const hit = e.target.closest(`[data-on-${type}]`);
        if (hit) el.actions[hit.getAttribute(`data-on-${type}`)]({ target: hit });
      });
    app.draw();
  }

  root.Live = Live; root.start = start;
  if (typeof module !== 'undefined') module.exports = { render, Live };
})(typeof window === 'undefined' ? globalThis : window);
