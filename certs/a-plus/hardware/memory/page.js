/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"RAM","big":"Random access memory","text":"Holds what the computer is working on. Any part can be reached directly, in any order.","facts":[["When off","Everything is lost"]]},
    {"name":"DIMM","big":"DIMM","text":"A full-size memory module for desktops and servers. The contacts on each side are separate.","facts":[["Data width","64 bits"]]},
    {"name":"SO-DIMM","big":"SO-DIMM","text":"A shorter module for laptops and small PCs.","facts":[["Data width","64 bits"],["Fits","Laptops and mini PCs"]]},
    {"name":"DRAM","big":"Dynamic RAM","text":"Dynamic means it needs constant refreshing. Without that, the data fades away.","facts":[["Found on","Every DIMM"]]},
    {"name":"SDRAM","big":"Synchronous DRAM","text":"Works in time with the system clock, so requests can be lined up one after another.","facts":[["Older DRAM","Ignored the clock"]]},
    {"name":"SDR","big":"Single data rate","text":"Moves data once per clock cycle.","facts":[["Status","Long out of date"]]},
    {"name":"DDR","big":"Double data rate","text":"Moves data twice per clock cycle, on the way up and on the way down.","facts":[["Current","DDR4 and DDR5"]]}
  ],
  q: [
    ["Which memory module fits most laptops?","SO-DIMM."],
    ["What does DDR stand for?","Double data rate. It moves data twice per clock cycle."],
    ["Can DDR5 go in a DDR4 slot?","No. The pin count matches, but the notch is in a different place."],
    ["Why is DRAM called dynamic?","It needs constant refreshing to keep its data."]
  ],
  s: false
};
