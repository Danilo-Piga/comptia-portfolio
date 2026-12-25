const BITS = { bit: 1, kbit: 1e3, Mbit: 1e6, Gbit: 1e9, B: 8, kB: 8e3, MB: 8e6, GB: 8e9, TB: 8e12, KiB: 8 * 1024, MiB: 8 * 1048576, GiB: 8 * 1073741824, TiB: 8 * 1099511627776 };
function read(text) {
const t = text.trim();
if (!t) return NaN;
if (!/^(\d{1,3}(,\d{3})+|\d+)?(\.\d+)?$/.test(t) || !/\d/.test(t)) return NaN;
return Number(t.replace(/,/g, ''));
}
const commas = (s) => { const [a, b] = s.split('.'); return a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); };
function show(n) {
if (n === 0) return { text: '0', exact: true };
if (n >= 1e18 || n < 1e-9) { const [m, e] = n.toExponential(2).split('e'); return { text: m + 'e' + Number(e), exact: false }; }
const places = n >= 1000 ? 2 : n >= 1 ? 4 : Math.min(15, 3 - Math.floor(Math.log10(n)));
let s = n.toFixed(places);
if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
return { text: commas(s), exact: Math.abs(Number(s) - n) <= n * 1e-13 };
}
function clock(sec) {
if (sec < 1) return 'Under 1 sec';
let s = Math.round(sec);
if (s < 60) return s + ' sec';
if (s < 3600) return Math.floor(s / 60) + ' min' + (s % 60 ? ' ' + (s % 60) + ' sec' : '');
let m = Math.round(sec / 60);
if (m < 1440) return Math.floor(m / 60) + ' hr' + (m % 60 ? ' ' + (m % 60) + ' min' : '');
const h = Math.round(sec / 3600);
return commas(String(Math.floor(h / 24))) + (h < 48 ? ' day' : ' days') + (h % 24 ? ' ' + (h % 24) + ' hr' : '');
}
class Component extends Live {
constructor(props) { super(props); this.state = { amt: '1', from: 'TB', to: 'GiB', size: '50', speed: '100' }; }
renderVals() {
const s = this.state, n = read(s.amt), ok = Number.isFinite(n), bits = ok ? n * BITS[s.from] : 0;
const res = show(bits / BITS[s.to]), big = res.text + ' ' + s.to;
const col = (title, units) => ({ title, rows: units.map((u) => ({ u, v: show(bits / BITS[u]).text })) });
const gb = read(s.size), mb = read(s.speed), good = gb >= 0 && mb > 0 && Number.isFinite(gb / mb);
const secs = (v) => (gb * 8000) / v;
return {
amt: s.amt, from: s.from, to: s.to, size: s.size, speed: s.speed,
setAmt: (e) => this.setState({ amt: e.target.value }),
setFrom: (e) => this.setState({ from: e.target.value }),
setTo: (e) => this.setState({ to: e.target.value }),
setSize: (e) => this.setState({ size: e.target.value }),
setSpeed: (e) => this.setState({ speed: e.target.value }),
swap: () => this.setState({ from: s.to, to: s.from }),
examples: [['1 TB drive', '1', 'TB', 'GiB'], ['16 GiB memory', '16', 'GiB', 'GB'], ['100 Mbit', '100', 'Mbit', 'MB'], ['4.7 GB DVD', '4.7', 'GB', 'MB']].map(([text, amt, from, to]) => ({ text, pick: () => this.setState({ amt, from, to }) })),
ok, bad: !ok, error: s.amt.trim() ? 'Number not recognised' : 'Waiting for a number',
status: !ok ? 'Check input' : res.exact ? 'Exact' : 'Rounded',
big, bigSize: big.length > 22 ? '34px' : big.length > 14 ? 'clamp(34px, 4vw, 50px)' : 'clamp(40px, 5.6vw, 72px)',
columns: [col('Decimal', ['kB', 'MB', 'GB', 'TB']), col('Binary', ['KiB', 'MiB', 'GiB', 'TiB']), col('Bits', ['kbit', 'Mbit', 'Gbit'])],
time: good ? clock(secs(mb)) : 'Check the numbers',
timeNote: good ? show(mb / 8).text + ' MB/s at full speed. Real downloads are usually slower.' : 'Use a file size and a speed above zero.',
bars: [10, 50, 100, 500, 1000].map((v) => ({ label: v === 1000 ? '1 Gbit/s' : v + ' Mbit/s', w: good && gb > 0 ? 1000 / v + '%' : '0%', time: good ? clock(secs(v)) : '-' }))
};
}
}
start(Component);
