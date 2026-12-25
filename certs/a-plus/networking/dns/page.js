/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"A","big":"A record","text":"Points a name to an IPv4 address. The most common lookup of all.","facts":[["Example","www.example.com to 192.0.2.10"]]},
    {"name":"AAAA","big":"AAAA record","text":"The same job for IPv6. Four As, because the address is four times longer.","facts":[["Example","www.example.com to 2001:db8::10"]]},
    {"name":"CNAME","big":"CNAME record","text":"An alias. Points one name to another name, never to an address.","facts":[["Example","shop.example.com to www.example.com"]]},
    {"name":"MX","big":"MX record","text":"Names the server that receives email for the domain.","facts":[["Example","example.com to mail.example.com"],["Remember","It holds a name, not an IP address"]]},
    {"name":"TXT","big":"TXT record","text":"Holds plain text. Used to prove you own a domain and for email security.","facts":[["Check it","dig example.com txt"]]},
    {"name":"SPF","big":"SPF","text":"Lists the servers allowed to send email for your domain.","facts":[["Lives in","A TXT record"],["Stops","Senders pretending to be you"]]},
    {"name":"DKIM","big":"DKIM","text":"Adds a digital signature to outgoing mail. Your public key sits in DNS so others can check it.","facts":[["Lives in","A TXT record"]]},
    {"name":"DMARC","big":"DMARC","text":"Tells other mail servers what to do when SPF and DKIM checks fail.","facts":[["Lives in","A TXT record"],["Choices","None, quarantine or reject"]]}
  ],
  q: [
    ["Which record points a name to an IPv6 address?","AAAA."],
    ["Which record tells the world where to send email?","MX."],
    ["Which record makes one name an alias of another?","CNAME."],
    ["Which three email protections live in TXT records?","SPF, DKIM and DMARC."],
    ["Which DMARC policy blocks failing mail completely?","Reject."]
  ],
  s: false
};
