const PORTS = [
['FTP', '20, 21', 'TCP', 'File Transfer Protocol', 'Moves files. Port 21 is control, port 20 is data in active mode. Not encrypted.'],
['SSH', '22', 'TCP', 'Secure Shell', 'Encrypted remote command line.'],
['Telnet', '23', 'TCP', 'Telecommunication Network', 'Remote command line with no encryption.'],
['SMTP', '25', 'TCP', 'Simple Mail Transfer Protocol', 'Sends email between servers. Today, mail apps usually send through port 465 or 587 with encryption.'],
['DNS', '53', 'UDP, TCP', 'Domain Name System', 'Converts domain names to IP addresses. Most lookups use UDP. Zone transfers and large replies use TCP.'],
['DHCP', '67, 68', 'UDP', 'Dynamic Host Configuration Protocol', 'Gives devices an IP address and subnet mask automatically. The server listens on 67, the client on 68.'],
['HTTP', '80', 'TCP', 'Hypertext Transfer Protocol', 'Web traffic with no encryption.'],
['POP3', '110', 'TCP', 'Post Office Protocol v3', 'Receives email. Basic download only. The encrypted version uses port 995.'],
['NetBIOS', '137, 138, 139', 'UDP, TCP', 'NetBIOS over TCP/IP', 'Older Windows networking. UDP 137 is the name service, UDP 138 is datagrams, TCP 139 is sessions.'],
['IMAP', '143', 'TCP', 'Internet Message Access Protocol v4', 'Receives email and keeps the inbox in sync across devices. The encrypted version uses port 993.'],
['LDAP', '389', 'TCP', 'Lightweight Directory Access Protocol', 'Reads and updates a network directory, such as Active Directory. Not encrypted by default.'],
['HTTPS', '443', 'TCP', 'Hypertext Transfer Protocol Secure', 'Encrypted web traffic. The newest version, HTTP/3, uses UDP port 443.'],
['SMB', '445', 'TCP', 'Server Message Block', 'Windows file and printer sharing, directly over TCP without NetBIOS.'],
['LDAPS', '636', 'TCP', 'LDAP Secure', 'LDAP with encryption. Not on the A+ exam list, but useful to know.'],
['RDP', '3389', 'TCP', 'Remote Desktop Protocol', 'Shares a desktop, or a single app, from a remote computer. Modern Windows also uses UDP port 3389.']
].map(([name, port, proto, full, use]) => ({ name, port, proto, full, use }));
class Component extends Live {
constructor(props) { super(props); this.state = { q: '22', card: 12, open: false }; }
renderVals() {
const q = this.state.q.trim().toLowerCase();
const hits = !q ? [] : /^\d+$/.test(q) ? PORTS.filter((p) => p.port.split(', ').includes(q)).concat(PORTS.filter((p) => !p.port.split(', ').includes(q) && new RegExp('(^|[ ,])' + q + '(?=[ ,.]|$)').test(p.use)))
: PORTS.filter((p) => p.name.toLowerCase() === q).concat(PORTS.filter((p) => p.name.toLowerCase() !== q && (p.name + ' ' + p.full + ' ' + p.use).toLowerCase().includes(q)));
const c = PORTS[this.state.card], open = this.state.open;
return {
q: this.state.q, setQ: (e) => this.setState({ q: e.target.value }),
found: hits.length > 0, missing: !!q && !hits.length, hit: hits[0] || {},
count: !q ? 'Ready' : hits.length > 1 ? 'Also: ' + hits.slice(1, 5).map((h) => h.name + ' ' + h.port).join(' / ') : hits.length ? '1 match' : '0 matches',
rows: PORTS,
cardNo: (this.state.card + 1) + ' of ' + PORTS.length,
cardMain: open ? 'Port ' + c.port : 'Which port is ' + c.name + '?',
cardSub: open ? c.name + ' uses ' + c.proto + '. ' + c.use : c.full,
flipLabel: open ? 'Hide answer' : 'Show answer',
flip: () => this.setState({ open: !open }),
next: () => this.setState({ card: (this.state.card + 1) % PORTS.length, open: false })
};
}
}
start(Component);
