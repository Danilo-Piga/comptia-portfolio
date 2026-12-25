const dot = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.');
const maskOf = (p) => (p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0);
const num = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
function parse(text) {
const m = text.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(?:\s*\/\s*(\d{1,2})|\s+(\d{1,3}(?:\.\d{1,3}){3}))?$/);
if (!m) return { error: text.trim() ? 'Address not recognised' : 'Waiting for an address' };
const o = m.slice(1, 5).map(Number);
if (o.some((x) => x > 255)) return { error: 'Each number stops at 255' };
const ip = ((o[0] << 24) | (o[1] << 16) | (o[2] << 8) | o[3]) >>> 0;
if (m[6]) {
let p = -1;
for (let i = 0; i <= 32; i++) if (dot(maskOf(i)) === m[6]) p = i;
return p < 0 ? { error: 'Not a valid subnet mask' } : { ip, p };
}
if (m[5] === undefined) return { error: 'Add a prefix, such as /24', ip };
const p = Number(m[5]);
return p > 32 ? { error: 'The prefix stops at /32' } : { ip, p };
}
function kind(ip, p) {
const last = (ip & maskOf(p) | ~maskOf(p)) >>> 0, first = (ip & maskOf(p)) >>> 0;
const inside = (a, b, c, d, q) => { const n = ((a << 24) | (b << 16) | (c << 8) | d) >>> 0; return p >= q && ((first & maskOf(q)) >>> 0) === n && ((last & maskOf(q)) >>> 0) === n; };
if (inside(10, 0, 0, 0, 8) || inside(172, 16, 0, 0, 12) || inside(192, 168, 0, 0, 16)) return 'Private';
if (inside(127, 0, 0, 0, 8)) return 'Loopback';
if (inside(169, 254, 0, 0, 16)) return 'APIPA (link-local)';
if (inside(100, 64, 0, 0, 10)) return 'Shared (carrier NAT)';
if (inside(224, 0, 0, 0, 4)) return 'Multicast';
if (inside(240, 0, 0, 0, 4) || inside(0, 0, 0, 0, 8)) return 'Reserved';
if (inside(192, 0, 2, 0, 24) || inside(198, 51, 100, 0, 24) || inside(203, 0, 113, 0, 24)) return 'Documentation';
return p < 8 ? 'Mixed ranges' : 'Public';
}
function calc(ip, p) {
const mask = maskOf(p), net = (ip & mask) >>> 0, last = (net | ~mask) >>> 0, size = Math.pow(2, 32 - p);
return { mask, net, last, size, usable: p === 32 ? 1 : p === 31 ? 2 : size - 2, first: p >= 31 ? net : net + 1, end: p >= 31 ? last : last - 1 };
}
class Component extends Live {
constructor(props) { super(props); this.state = { q: '192.168.1.130/26' }; }
step(d) {
const r = parse(this.state.q);
if (r.ip === undefined) return;
const p = r.p === undefined ? 24 : Math.max(0, Math.min(32, r.p + d));
this.setState({ q: dot(r.ip) + '/' + p });
}
renderVals() {
const r = parse(this.state.q), ok = !r.error;
const base = {
q: this.state.q, setQ: (e) => this.setState({ q: e.target.value }),
shorter: () => this.step(-1), longer: () => this.step(1),
examples: ['192.168.1.0/24', '10.0.0.0/8', '172.16.5.20/20', '203.0.113.9/30'].map((text) => ({ text, pick: () => this.setState({ q: text }) })),
ok, bad: !ok, error: r.error || '', status: ok ? 'Ready' : 'Check input',
hosts: '', facts: [], binary: [], netBits: '', hostBits: ''
};
if (!ok) return base;
const { ip, p } = r, c = calc(ip, p);
const row = (name, n) => {
const bits = n.toString(2).padStart(32, '0');
return { name, dotted: dot(n), label: name + ' in binary: ' + bits.match(/.{8}/g).join(' '), octets: [0, 1, 2, 3].map((i) => ({ bits: bits.slice(i * 8, i * 8 + 8).split('').map((v, j) => (i * 8 + j < p ? { v, bg: '#0b46c9', fg: '#ffffff' } : { v, bg: '#ffc91a', fg: '#0a0a0a' })) })) };
};
return {
...base,
hosts: num(c.usable) + (c.usable === 1 ? ' usable host' : ' usable hosts'),
facts: [
{ k: 'Network', v: dot(c.net) + '/' + p },
{ k: 'Broadcast', v: p >= 31 ? 'None' : dot(c.last) },
{ k: 'First usable', v: dot(c.first) },
{ k: 'Last usable', v: dot(c.end) },
{ k: 'Subnet mask', v: dot(c.mask) },
{ k: 'Wildcard mask', v: dot(~c.mask >>> 0) },
{ k: 'Total addresses', v: num(c.size) },
{ k: 'Type', v: kind(ip, p) }
],
netBits: p + ' network bits', hostBits: (32 - p) + ' host bits',
binary: [row('Your address', ip), row('Subnet mask', c.mask), row('Network', c.net), row(p >= 31 ? 'Last address' : 'Broadcast', c.last)]
};
}
}
start(Component);
