/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"ping","big":"ping","text":"Asks a device to answer. Shows if it is reachable and how long it takes.","facts":[["Try","ping 192.168.1.1"],["Uses","ICMP"]]},
    {"name":"traceroute","big":"traceroute","text":"Lists every router between you and the destination, so you can see the route and where it stops.","facts":[["Try","traceroute example.com"],["On Windows","tracert"]]},
    {"name":"ipconfig","big":"ipconfig","text":"Shows your own address, gateway and DNS server on Windows.","facts":[["Try","ipconfig /all"],["On Mac","ifconfig"],["On Linux","ip addr"]]},
    {"name":"dig","big":"dig","text":"Asks DNS a question and shows the full answer.","facts":[["Try","dig example.com mx"],["On Windows","nslookup"]]},
    {"name":"whois","big":"whois","text":"Shows who looks after a domain name.","facts":[["Try","whois example.com"]]},
    {"name":"netstat","big":"netstat","text":"Lists the connections and open ports on your own machine.","facts":[["Try","netstat -an"]]},
    {"name":"curl","big":"cURL","text":"Fetches from a web address without a browser. Good for testing a site or API.","facts":[["Try","curl -I https://example.com"]]},
    {"name":"ssh","big":"SSH","text":"Opens an encrypted command line on another machine.","facts":[["Try","ssh dan@192.168.1.10"],["Port","22"]]},
    {"name":"nc","big":"Netcat","text":"Reads and writes raw data over TCP or UDP. Handy for testing one port.","facts":[["Try","nc -vz 192.168.1.10 443"]]},
    {"name":"nmap","big":"Nmap","text":"Finds devices and scans for open ports.","facts":[["Try","nmap 192.168.1.0/24"],["Only scan","Networks you own or may test"]]},
    {"name":"Wireshark","big":"Wireshark","text":"Captures traffic so you can read it packet by packet.","facts":[["Type","An app with windows and filters"],["Shines at","Seeing what really happened"]]}
  ],
  q: [
    ["Which tool lists every router on the way?","traceroute, or tracert on Windows."],
    ["Which protocol does ping use?","ICMP."],
    ["Which tool captures traffic to read it packet by packet?","Wireshark."],
    ["What must you have before you scan a network?","Permission from its owner."],
    ["Ping works to 1.1.1.1 but not to a website name. What is wrong?","Probably DNS."]
  ],
  s: false
};
