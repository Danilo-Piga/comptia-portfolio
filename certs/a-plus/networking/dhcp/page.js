/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"Discover","big":"Discover","text":"The device has no address yet, so it asks the whole network: is there a DHCP server here?","facts":[["From","The new device"],["Sent as","Broadcast"],["Ports","UDP 68 to 67"]]},
    {"name":"Offer","big":"Offer","text":"The server replies with an address the device could use, plus the other settings.","facts":[["From","The DHCP server"],["Sent as","Unicast or broadcast"],["Ports","UDP 67 to 68"]]},
    {"name":"Request","big":"Request","text":"The device picks an offer and says so out loud, so any other servers can take theirs back.","facts":[["From","The new device"],["Sent as","Broadcast"],["Ports","UDP 68 to 67"]]},
    {"name":"Acknowledge","big":"Acknowledge","text":"The server confirms the lease. The device can now use the address.","facts":[["From","The DHCP server"],["Sent as","Unicast or broadcast"],["Ports","UDP 67 to 68"]]}
  ],
  q: [
    ["What do the letters in DORA stand for?","Discover, Offer, Request, Acknowledge."],
    ["Which ports does DHCP use?","UDP 67 on the server and UDP 68 on the client."],
    ["A PC has the address 169.254.12.8. What went wrong?","It could not reach a DHCP server, so it used APIPA."],
    ["How do you give a printer the same address every time without typing it in?","Create a DHCP reservation for its MAC address."]
  ],
  s: true
};
