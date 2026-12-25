/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"HSRP","big":"HSRP","text":"Hot Standby Router Protocol. One router works while another waits to take over.","facts":[["Roles","Active and standby"],["Owner","Cisco"]]},
    {"name":"VRRP","big":"VRRP","text":"Virtual Router Redundancy Protocol. The same idea, open to every maker.","facts":[["Roles","Active, once called master, and backup"],["Owner","Open standard"]]},
    {"name":"GLBP","big":"GLBP","text":"Gateway Load Balancing Protocol. Every router shares the load, instead of one sitting idle.","facts":[["Roles","One active gateway, several forwarders"],["Owner","Cisco"]]},
    {"name":"OSPF","big":"OSPF","text":"Open Shortest Path First. Routers map the whole network and pick the cheapest route.","facts":[["Used","Inside one organisation"],["Owner","Open standard"]]},
    {"name":"BGP","big":"BGP","text":"Border Gateway Protocol. The postal service of the internet, passing routes between providers.","facts":[["Used","Between organisations"],["Port","TCP 179"]]},
    {"name":"Static","big":"Static route","text":"A route you type in yourself. Simple, but it will not adapt if a link fails.","facts":[["Used","Small networks and fixed links"]]}
  ],
  q: [
    ["Which backup gateway protocol shares the load?","GLBP."],
    ["Which one works with any maker’s routers?","VRRP. It is an open standard."],
    ["What does BGP stand for?","Border Gateway Protocol."],
    ["Which route wins: a /24 or a /26?","The /26. The closest match wins."],
    ["Which UDP port does HSRP use?","1985."]
  ],
  s: false
};
