/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"Blocking","big":"Blocking","text":"The port is connected but held back, in case it would create a loop.","facts":[["Learns MACs","No"],["Forwards","No"]]},
    {"name":"Listening","big":"Listening","text":"The switches compare notes and agree which ports should be open.","facts":[["Learns MACs","No"],["Forwards","No"],["Lasts","15 seconds"]]},
    {"name":"Learning","big":"Learning","text":"The port starts filling in its MAC address table.","facts":[["Learns MACs","Yes"],["Forwards","No"],["Lasts","15 seconds"]]},
    {"name":"Forwarding","big":"Forwarding","text":"Open for business. A port only stays here if it is safe from loops.","facts":[["Learns MACs","Yes"],["Forwards","Yes"]]}
  ],
  q: [
    ["What does a switch do with an unknown address?","It floods the frame out of every port except the one it came in on."],
    ["Which switching mode checks the whole frame?","Store and forward."],
    ["How many port states does RSTP have?","Three: discarding, learning and forwarding."],
    ["What is another name for the MAC address table?","The CAM table, for content addressable memory."],
    ["What does spanning tree prevent?","Loops between switches."]
  ],
  s: true
};
