/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"VLAN","big":"Virtual LAN","text":"Splits one switch into separate networks without buying more switches.","facts":[["Separated by","Settings, not cables"],["Needs","A managed switch"]]},
    {"name":"Broadcast domain","big":"Broadcast domain","text":"The group of devices that hear each other’s broadcasts. Each VLAN is its own.","facts":[["Crossed by","A router or layer 3 switch"]]},
    {"name":"Trunk","big":"Trunk link","text":"One cable between switches that carries several VLANs, each frame tagged with its number.","facts":[["Standard","802.1Q"]]},
    {"name":"VPN","big":"Virtual private network","text":"An encrypted tunnel for private data across a public network.","facts":[["Protects","Data on the way, not the device itself"]]},
    {"name":"Concentrator","big":"VPN concentrator","text":"The device that encrypts and decrypts VPN traffic. Often built into a firewall.","facts":[["Sits at","The edge of the office network"]]},
    {"name":"Client-to-site","big":"Client-to-site VPN","text":"Connects one person’s device to the office when they need it.","facts":[["Used by","Home and travelling workers"]]},
    {"name":"Site-to-site","big":"Site-to-site VPN","text":"Connects two whole offices, firewall to firewall. Usually always on.","facts":[["Users notice","Nothing at all"]]}
  ],
  q: [
    ["Which standard tags frames on a trunk link?","802.1Q."],
    ["Two PCs share a switch but sit in different VLANs. What do they need to talk?","A router or a layer 3 switch."],
    ["Which VPN type links two offices all the time?","Site-to-site."],
    ["What encrypts and decrypts VPN traffic at the office?","A VPN concentrator, often part of the firewall."]
  ],
  s: false
};
