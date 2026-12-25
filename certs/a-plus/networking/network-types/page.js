/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"LAN","big":"Local area network","text":"Connects devices in one building, or a few close together.","facts":[["Reach","A home, office or campus"],["Uses","Ethernet and Wi-Fi"]]},
    {"name":"WLAN","big":"Wireless LAN","text":"A LAN without the cables. Add access points to cover more ground.","facts":[["Reach","A building or campus"],["Uses","802.11 Wi-Fi"]]},
    {"name":"PAN","big":"Personal area network","text":"The small network around one person: phone, watch, headset or car.","facts":[["Reach","A few metres"],["Uses","Bluetooth and NFC"]]},
    {"name":"MAN","big":"Metropolitan area network","text":"Bigger than a LAN and usually smaller than a WAN. Often run by a city.","facts":[["Reach","A town or city"],["Uses","Metro Ethernet over fibre"]]},
    {"name":"WAN","big":"Wide area network","text":"Joins LANs together over long distances. The internet is the biggest one.","facts":[["Reach","Countries and continents"],["Uses","Fibre, MPLS and satellite"]]},
    {"name":"SAN","big":"Storage area network","text":"Gives servers fast access to shared storage as if the drive were inside them.","facts":[["Reach","Usually one data centre"],["Access","Blocks, not whole files"]]}
  ],
  q: [
    ["Your watch and phone are paired. Which network type is that?","A PAN, a personal area network."],
    ["Which network type gives servers block-level storage?","A SAN, a storage area network."],
    ["Two offices in different countries are linked. What joins them?","A WAN, a wide area network."],
    ["What standard does a WLAN use?","802.11, better known as Wi-Fi."]
  ],
  s: false
};
