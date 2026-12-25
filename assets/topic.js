/* Runs the lookup screen and flashcards on the A+ topic, Network+ and Resources pages.
   The words come from DATA, in the page.js file beside each page. */
class Component extends Live {
constructor(props) { super(props); this.state = { i: 0, q: '', card: 0, open: false }; }
renderVals() {
const E = DATA.e, n = E.length, s = this.state, q = s.q.trim().toLowerCase();
const all = (x) => (x.name + ' ' + x.big + ' ' + x.text + ' ' + x.facts.map((f) => f.join(' ')).join(' ')).toLowerCase();
let i = s.i, hits = 0;
if (q) {
const rank = E.map((x, k) => [x.name.toLowerCase() === q || x.big.toLowerCase() === q ? 0 : (x.name + ' ' + x.big).toLowerCase().includes(q) ? 1 : all(x).includes(q) ? 2 : 9, k]).filter((r) => r[0] < 9).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
hits = rank.length; i = hits ? rank[0][1] : -1;
}
const x = i < 0 ? null : E[i], Q = DATA.q[s.card] || ['', ''];
return {
q: s.q, setQ: (e) => this.setState({ q: e.target.value }),
chips: E.map((c, k) => ({ name: c.name, on: k === i, bg: k === i ? 'var(--ph)' : 'transparent', fg: k === i ? '#030a05' : 'var(--ph)', pick: () => this.setState({ i: k, q: '' }) })),
back: () => this.setState({ i: (s.i + n - 1) % n }), fwd: () => this.setState({ i: (s.i + 1) % n }), fwdLabel: s.i === n - 1 ? 'START AGAIN' : 'NEXT STEP',
found: !!x, missing: !x, big: x ? x.big : '', text: x ? x.text : '', facts: x ? x.facts.map(([k, v]) => ({ k, v })) : [],
status: DATA.s ? 'Step ' + (s.i + 1) + ' of ' + n : q ? hits + (hits === 1 ? ' match' : ' matches') : 'Ready',
cardNo: (s.card + 1) + ' of ' + DATA.q.length, cardQ: Q[0], cardA: s.open ? Q[1] : '',
flipLabel: s.open ? 'Hide answer' : 'Show answer', flip: () => this.setState({ open: !s.open }), next: () => this.setState({ card: (s.card + 1) % DATA.q.length, open: false })
};
}
}
start(Component);
