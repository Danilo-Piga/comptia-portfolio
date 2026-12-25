/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"Wi-Fi 5","big":"Wi-Fi 5","text":"Still common in homes and offices. Uses the 5 GHz band only.","facts":[["Standard","802.11ac"],["Top speed","6.9 Gbit/s in theory"]]},
    {"name":"Wi-Fi 6","big":"Wi-Fi 6","text":"Better at handling lots of devices at once.","facts":[["Standard","802.11ax"],["Bands","2.4 and 5 GHz"],["Top speed","9.6 Gbit/s in theory"]]},
    {"name":"Wi-Fi 6E","big":"Wi-Fi 6E","text":"E is for extended. It is Wi-Fi 6 with the quieter 6 GHz band added.","facts":[["Standard","802.11ax"],["Bands","2.4, 5 and 6 GHz"]]},
    {"name":"Wi-Fi 7","big":"Wi-Fi 7","text":"Wider channels, and devices can use several bands at the same time.","facts":[["Standard","802.11be"],["Bands","2.4, 5 and 6 GHz"],["Top speed","23 Gbit/s in theory"]]},
    {"name":"Bluetooth","big":"Bluetooth","text":"Short links for headphones, keyboards and watches.","facts":[["Band","2.4 GHz"],["Range","About 10 metres"]]},
    {"name":"RFID","big":"RFID","text":"A reader powers a tag by radio, and the tag sends back its ID.","facts":[["Used for","Access badges, stock and pet chips"]]},
    {"name":"NFC","big":"NFC","text":"Builds on RFID with two-way communication at very close range.","facts":[["Used for","Contactless payments"],["Range","A few centimetres"]]}
  ],
  q: [
    ["Which standard is Wi-Fi 6?","802.11ax."],
    ["What does the E in Wi-Fi 6E add?","The 6 GHz band."],
    ["Which technology handles contactless payments?","NFC."],
    ["Which band reaches the furthest?","2.4 GHz."],
    ["What powers a passive RFID tag?","The radio signal from the reader."]
  ],
  s: false
};
