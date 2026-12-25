/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"Fibre","big":"Fibre","text":"Light through glass. Very fast over long distances, but dearer to install and repair.","facts":[["Connects with","An ONT"],["Watch for","Installation cost"]]},
    {"name":"Cable","big":"Cable broadband","text":"Uses the cable TV network. Data, voice and video share the same coax.","facts":[["Standard","DOCSIS"],["Typical","50 to 1,000+ Mbit/s"]]},
    {"name":"DSL","big":"DSL","text":"Broadband over a phone line. The further from the exchange or cabinet, the slower it gets.","facts":[["Typical","Up to 200 down, 20 up Mbit/s"],["Watch for","Distance"]]},
    {"name":"Cellular","big":"Cellular","text":"4G or 5G from a phone network. Share it with other devices by tethering.","facts":[["Good for","Travel and backup"],["Watch for","Signal and data limits"]]},
    {"name":"Satellite","big":"Satellite","text":"Reaches almost anywhere with a clear view of the sky.","facts":[["Good for","Remote places"],["Watch for","Delay, cost and heavy rain"]]},
    {"name":"WISP","big":"Wireless provider","text":"A wireless internet service provider beams broadband to an antenna on your roof.","facts":[["Good for","Rural areas"],["Typical","About 10 to 1,000 Mbit/s"]]}
  ],
  q: [
    ["Which standard does cable broadband use?","DOCSIS."],
    ["Which connection slows down with distance from the exchange?","DSL."],
    ["Why does high orbit satellite have a long delay?","The signal travels a very long way up and back down."],
    ["What does WISP stand for?","Wireless internet service provider."],
    ["What does the A in ADSL mean?","Asymmetric. Downloads are faster than uploads."]
  ],
  s: false
};
