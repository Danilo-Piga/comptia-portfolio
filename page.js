class Component extends Live {
constructor() { super(); this.state = { cert: 1 }; }
renderVals() {
const pick = this.state.cert;
const names = ['A+', 'Network+', 'Later'];
const L = [['Status: passed', '20 topics on file'], ['Starts: January 2027', 'Loading Network+'], ['After Network+', 'Security+, then CySA+']][pick];
return {
certs: names.map((n, i) => ({ label: i === pick ? '[' + n + ']' : n, on: i === pick, fg: i === pick ? '#030a05' : 'var(--ph)', bg: i === pick ? 'var(--ph)' : 'transparent', pick: () => this.setState({ cert: i }) })),
line1: L[0], line2: L[1],
barLeft: '0%', barWidth: ['100%', '28%', '6%'][pick],
barAnim: pick === 1 ? 'slide 1.8s steps(14) infinite alternate' : 'none'
};
}
}
start(Component);
