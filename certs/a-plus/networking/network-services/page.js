/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"DNS","big":"DNS server","text":"Turns names into IP addresses.","facts":[["Port","53"]]},
    {"name":"DHCP","big":"DHCP server","text":"Hands out IP addresses and settings.","facts":[["Port","UDP 67 and 68"]]},
    {"name":"File","big":"File share","text":"Central storage for documents and media. Windows uses SMB.","facts":[["Port","TCP 445"]]},
    {"name":"Print","big":"Print server","text":"Shares a printer with the whole network.","facts":[["Port","IPP 631, LPD 515"]]},
    {"name":"Email","big":"Email server","text":"Stores incoming mail and sends outgoing mail.","facts":[["Port","25, 465, 587, 993, 995"]]},
    {"name":"Web","big":"Web server","text":"Answers browser requests with web pages.","facts":[["Port","80 and 443"]]},
    {"name":"AAA","big":"Authentication server","text":"The login server. Checks who you are, what you can do and what you did.","facts":[["Port","RADIUS UDP 1812"]]},
    {"name":"Database","big":"Database server","text":"Stores linked tables and answers SQL queries.","facts":[["Port","SQL Server 1433, MySQL 3306"]]},
    {"name":"Syslog","big":"Syslog server","text":"Collects logs from every device in one place, often feeding a SIEM.","facts":[["Port","UDP 514"]]},
    {"name":"NTP","big":"Time server","text":"Keeps every clock in step. Logins, encryption and logs depend on it.","facts":[["Port","UDP 123"]]},
    {"name":"SNMP","big":"Network monitoring","text":"Agents on each device report to a management system.","facts":[["Port","UDP 161 and 162"]]},
    {"name":"Proxy","big":"Proxy server","text":"Makes requests on your behalf, so it can filter, scan and cache.","facts":[]},
    {"name":"Load balancer","big":"Load balancer","text":"Shares requests across several servers and skips any that fail.","facts":[]},
    {"name":"Spam","big":"Spam gateway","text":"Stops junk email before it reaches people.","facts":[]},
    {"name":"UTM","big":"Unified threat management","text":"One box with a firewall, filtering, malware checks and VPN.","facts":[]},
    {"name":"SCADA","big":"SCADA / ICS","text":"Controls power, factories and other critical equipment. Keep it well separated.","facts":[]},
    {"name":"IoT","big":"Internet of Things","text":"Smart speakers, doorbells and thermostats. Put them on their own network.","facts":[]}
  ],
  q: [
    ["Which service keeps clocks in step?","NTP, on UDP port 123."],
    ["What sits between users and the web to filter and cache?","A proxy server."],
    ["What do the three As in AAA stand for?","Authentication, authorisation and accounting."],
    ["Which appliance shares traffic across several servers?","A load balancer."],
    ["Where do logs from every device get collected?","On a syslog server."]
  ],
  s: false
};
