/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"SATA 1","big":"SATA Revision 1","text":"The first version, sometimes called SATA I.","facts":[["Speed","1.5 Gbit/s"],["Cable","Up to 1 metre"]]},
    {"name":"SATA 2","big":"SATA Revision 2","text":"Doubled the speed with the same connector.","facts":[["Speed","3 Gbit/s"],["Cable","Up to 1 metre"]]},
    {"name":"SATA 3","big":"SATA Revision 3","text":"The one you will meet most often. About 600 MB/s in real use.","facts":[["Speed","6 Gbit/s"],["Cable","Up to 1 metre"]]},
    {"name":"SATA 3.2","big":"SATA Express","text":"Reached higher speeds by using PCI Express lanes instead. Hardly any drives ever used it.","facts":[["Speed","16 Gbit/s"],["Cable","Its own special type"]]},
    {"name":"eSATA","big":"External SATA","text":"A tougher connector for drives outside the case. Mostly replaced by USB.","facts":[["Speed","6 Gbit/s"],["Cable","Up to 2 metres"]]}
  ],
  q: [
    ["How fast is SATA Revision 3?","6 Gbit/s, or about 600 MB/s in real use."],
    ["How long can an internal SATA cable be?","1 metre."],
    ["How long can an eSATA cable be?","2 metres."],
    ["How many contacts does a SATA power connector have?","15. The data connector has 7."]
  ],
  s: false
};
