/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"1","big":"Leaving home","text":"Your laptop asks for a web page using its private address.","facts":[["From","192.168.1.20"],["To","The web server"]]},
    {"name":"2","big":"The swap","text":"The router replaces the private address with a public one and makes a note of it.","facts":[["From","203.0.113.5"],["Noted","192.168.1.20 and its port"]]},
    {"name":"3","big":"The reply","text":"The web server answers the only address it has seen.","facts":[["To","203.0.113.5"]]},
    {"name":"4","big":"Back again","text":"The router checks its notes and passes the reply to the right laptop.","facts":[["To","192.168.1.20"]]}
  ],
  q: [
    ["Which type of NAT lets many devices share one address?","PAT, also called overload."],
    ["What does the access list do in NAT?","It says which private addresses may be translated."],
    ["What tells devices apart when they share an address?","The port number."],
    ["Why was NAT needed?","There are not enough IPv4 addresses to go round."]
  ],
  s: true
};
