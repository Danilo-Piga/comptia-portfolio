function v4(t) {
const m = t.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
if (!m) return null;
const o = m.slice(1).map(Number);
return o.every((x) => x < 256) ? o : null;
}
function v6(t) {
let s = t.replace(/%.*$/, '').toLowerCase();
const dots = s.match(/^(.*:)(\d+\.\d+\.\d+\.\d+)$/);
if (dots) {
const o = v4(dots[2]);
if (!o) return null;
s = dots[1] + ((o[0] << 8) | o[1]).toString(16) + ':' + ((o[2] << 8) | o[3]).toString(16);
}
const halves = s.split('::');
if (halves.length > 2) return null;
const part = (x) => (x === '' ? [] : x.split(':'));
const a = part(halves[0]), b = halves.length === 2 ? part(halves[1]) : [];
const all = a.concat(b);
if (!all.every((g) => /^[0-9a-f]{1,4}$/.test(g))) return null;
if (halves.length === 1 ? all.length !== 8 : all.length > 7) return null;
return a.concat(Array(8 - all.length).fill('0'), b).map((g) => parseInt(g, 16));
}
function short(g) {
let best = -1, len = 1;
for (let i = 0; i < 8; i++) { let n = 0; while (i + n < 8 && g[i + n] === 0) n++; if (n > len) { best = i; len = n; } }
const h = g.map((x) => x.toString(16));
return best < 0 ? h.join(':') : h.slice(0, best).join(':') + '::' + h.slice(best + len).join(':');
}
function kind4(o) {
const [a, b, c, d] = o;
if (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) return ['Private IPv4', 'For use inside a home or office network.', 'Only through NAT'];
if (a === 127) return ['IPv4 loopback', 'Always points back to the device you are on.', 'No'];
if (a === 169 && b === 254) return ['APIPA address', 'Self-assigned, usually because no DHCP server answered.', 'No'];
if (a === 100 && b >= 64 && b <= 127) return ['Shared IPv4', 'Used by internet providers for carrier-grade NAT.', 'Only through NAT'];
if (o.join('.') === '255.255.255.255') return ['IPv4 broadcast', 'Reaches every device on the local network.', 'No'];
if (a >= 224 && a <= 239) return ['IPv4 multicast', 'One sender, many receivers that asked to listen.', 'Depends on the network'];
if (a >= 240 || a === 0) return ['Reserved IPv4', 'Set aside and not given to normal devices.', 'No'];
if ((a === 192 && b === 0 && c === 2) || (a === 198 && b === 51 && c === 100) || (a === 203 && b === 0 && c === 113)) return ['Example IPv4', 'Kept for documentation and teaching.', 'No'];
if ((a === 198 && (b === 18 || b === 19)) || (a === 192 && b === 0 && c === 0)) return ['Special-use IPv4', 'Kept for testing and protocol use.', 'No'];
return ['Public IPv4', 'Unique across the whole internet.', 'Yes'];
}
function kind6(g) {
const zero = (n) => g.slice(0, n).every((x) => x === 0);
if (zero(8)) return ['Unspecified IPv6', 'All zeros. Means the device has no address yet.', 'No'];
if (zero(7) && g[7] === 1) return ['IPv6 loopback', 'Always points back to the device you are on.', 'No'];
if (zero(5) && g[5] === 0xffff) return ['IPv4-mapped IPv6', 'An IPv4 address written in IPv6 form for software to use.', 'No'];
if (g[0] >= 0xff00) return ['IPv6 multicast', 'One sender, many receivers. IPv6 has no broadcast.', 'Depends on the network'];
if ((g[0] & 0xffc0) === 0xfe80) return ['Link-local IPv6', 'Created automatically. Works on the local link only.', 'No'];
if ((g[0] & 0xfe00) === 0xfc00) return ['Unique local IPv6', 'The IPv6 answer to private addresses.', 'No'];
if ((g[0] === 0x2001 && g[1] === 0xdb8) || (g[0] === 0x3fff && g[1] < 0x1000)) return ['Example IPv6', 'Kept for documentation and teaching.', 'No'];
if ((g[0] & 0xe000) === 0x2000) return ['Global IPv6', 'Unique across the whole internet.', 'Yes'];
return ['Reserved IPv6', 'Not given to normal devices.', 'No'];
}
class Component extends Live {
constructor(props) { super(props); this.state = { q: '192.168.1.165' }; }
renderVals() {
const t = this.state.q.trim(), a = v4(t), b = a ? null : t.includes(':') ? v6(t) : null, ok = !!(a || b);
const base = {
q: this.state.q, setQ: (e) => this.setState({ q: e.target.value }),
examples: ['8.8.8.8', '169.254.10.7', 'fe80::1', '2606:4700:4700::1111', '::1'].map((text) => ({ text, pick: () => this.setState({ q: text }) })),
ok, bad: !ok, error: t ? 'Not a valid address' : 'Waiting for an address', title: '', about: '', facts: []
};
if (!ok) return base;
const [title, about, net] = a ? kind4(a) : kind6(b);
return {
...base, title, about,
facts: a
? [{ k: 'On the internet', v: net }, { k: 'Length', v: '32 bits' }, { k: 'In binary', v: a.map((x) => x.toString(2).padStart(8, '0')).join(' ') }]
: [{ k: 'On the internet', v: net }, { k: 'Short form', v: short(b) }, { k: 'Full form', v: b.map((x) => x.toString(16).padStart(4, '0')).join(':') }]
};
}
}
start(Component);
