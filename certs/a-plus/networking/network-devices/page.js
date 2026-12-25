/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"Router","big":"Router","text":"Sends traffic between different networks and picks the way out.","facts":[["Decides by","IP address"],["OSI layer","3"]]},
    {"name":"Switch","big":"Switch","text":"Connects devices on the same network and sends each frame to the right port.","facts":[["Decides by","MAC address"],["OSI layer","2"]]},
    {"name":"Access point","big":"Access point","text":"A bridge between the wired network and Wi-Fi.","facts":[["Decides by","MAC address"],["OSI layer","2"]]},
    {"name":"Firewall","big":"Firewall","text":"Allows or blocks traffic. Can also run a VPN or act as a router.","facts":[["Decides by","Port number or application"],["Sits at","The edge of the network"]]},
    {"name":"NIC","big":"Network interface card","text":"The part that puts any device on a network, wired or wireless.","facts":[["Holds","The MAC address"],["Found in","Every networked device"]]},
    {"name":"Cable modem","big":"Cable modem","text":"Brings broadband in over the cable TV network.","facts":[["Uses","DOCSIS"],["Connector","F-connector on coax"]]},
    {"name":"DSL modem","big":"DSL modem","text":"Brings broadband in over a telephone line. Closer to the exchange or cabinet is faster.","facts":[["Uses","Copper phone line"],["Speed","Download faster than upload"]]},
    {"name":"ONT","big":"Optical network terminal","text":"Turns the fibre from your provider into Ethernet for your router.","facts":[["Uses","Fibre to the premises"],["Marks","Where the provider stops and you start"]]}
  ],
  q: [
    ["Which address does a switch use to forward traffic?","The MAC address."],
    ["Which device sends traffic between two IP subnets?","A router."],
    ["How much power does PoE+ supply at the switch?","30 watts, with 25.5 watts guaranteed at the device."],
    ["What does an ONT connect?","The provider’s fibre to your own Ethernet network."],
    ["You need VLANs. Which kind of switch do you buy?","A managed switch."]
  ],
  s: false
};
