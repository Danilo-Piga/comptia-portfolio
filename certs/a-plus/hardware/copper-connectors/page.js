/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"RJ45","big":"RJ45","text":"The network plug. Slightly wider than a phone plug, with all eight positions wired.","facts":[["Pins","8 positions, 8 contacts"],["Used for","Ethernet"]]},
    {"name":"RJ11","big":"RJ11","text":"The smaller phone plug.","facts":[["Pins","6 positions, 2 contacts"],["Used for","Phones and DSL"]]},
    {"name":"F-connector","big":"F-connector","text":"A threaded plug that screws onto coax. The cable’s own core is the centre pin.","facts":[["Used for","Cable TV and cable modems"]]},
    {"name":"Molex","big":"Molex","text":"A chunky 4-pin power plug inside older PCs.","facts":[["Supplies","12 V and 5 V"],["Used for","Drives, fans and extras"]]},
    {"name":"Lightning","big":"Lightning","text":"Apple’s own 8-pin connector. Fits either way up.","facts":[["Used for","iPhones up to the 14 range"],["Now","Replaced by USB-C"]]},
    {"name":"DB-9","big":"DB-9","text":"Nine pins in two rows. Strictly called DE-9.","facts":[["Used for","RS-232 serial and console ports"]]},
    {"name":"Punchdown","big":"Punchdown block","text":"Not a plug. Bare wires are pushed into a block that grips and connects them.","facts":[["Used for","Patch panels and phone wiring"],["Tool","Punch-down tool"]]}
  ],
  q: [
    ["How many contacts does an RJ45 plug have?","Eight."],
    ["Which connector does a cable modem use?","An F-connector on coaxial cable."],
    ["Which voltages does a Molex plug supply?","12 V and 5 V."],
    ["Which serial connector has nine pins?","DB-9, strictly called DE-9."]
  ],
  s: false
};
