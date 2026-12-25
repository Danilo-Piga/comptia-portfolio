/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"USB 1.1","big":"USB 1.1","text":"Where it began. Fine for a mouse or keyboard.","facts":[["Speed","1.5 or 12 Mbit/s"],["Length","3 or 5 metres"]]},
    {"name":"USB 2.0","big":"USB 2.0","text":"Still used for printers, keyboards and older drives.","facts":[["Speed","480 Mbit/s"],["Length","5 metres"]]},
    {"name":"USB 3","big":"USB 3.2","text":"One name now covers 3.0, 3.1 and 3.2, so go by the speed on the label.","facts":[["Speed","5, 10 or 20 Gbit/s"],["Length","About 3 metres at 5 Gbit/s"]]},
    {"name":"USB4","big":"USB4","text":"USB-C only. Shares its technology with Thunderbolt.","facts":[["Speed","20, 40 or 80 Gbit/s"]]},
    {"name":"Thunderbolt","big":"Thunderbolt","text":"Data, video and power on one cable. You can chain up to six devices.","facts":[["Speed","20 to 80 Gbit/s"],["Connector","USB-C since version 3"]]},
    {"name":"Serial","big":"Serial, RS-232","text":"An old standard that still matters. It gets you into a switch or router when nothing else works.","facts":[["Connector","DB-9 or RJ45 console port"],["Needs","A USB adapter on most laptops"]]}
  ],
  q: [
    ["How fast is USB 2.0?","480 Mbit/s."],
    ["Which connector does Thunderbolt 3 use?","USB-C."],
    ["You cannot reach a switch over the network. Which cable helps?","A serial console cable."],
    ["Does USB-C tell you the speed of a cable?","No. It only describes the connector."],
    ["How fast is Thunderbolt 4?","40 Gbit/s."]
  ],
  s: false
};
