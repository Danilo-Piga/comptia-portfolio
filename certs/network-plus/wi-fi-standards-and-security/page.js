/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"WPA3","big":"WPA3","text":"The current standard. Much harder to break by guessing passwords.","facts":[["Arrived","2018"],["Required for","Wi-Fi on 6 GHz"]]},
    {"name":"WPA2","big":"WPA2","text":"Still everywhere and still acceptable, as long as the password is long.","facts":[["Encryption","AES"],["Weak spot","Captured logins can be guessed offline"]]},
    {"name":"SAE","big":"SAE","text":"Simultaneous Authentication of Equals. How WPA3 checks your password without giving attackers anything to guess against.","facts":[["Replaces","The shared key exchange in WPA2"]]},
    {"name":"Forward secrecy","big":"Forward secrecy","text":"If your password leaks later, traffic recorded earlier stays unreadable.","facts":[["Part of","WPA3"]]},
    {"name":"PMF","big":"Protected Management Frames","text":"Stops someone faking the messages that kick devices off your network.","facts":[["In WPA3","Always on"]]},
    {"name":"Enhanced Open","big":"Enhanced Open","text":"Encrypts public Wi-Fi with no password. It protects your data, but does not prove who runs the network.","facts":[["Uses","OWE"],["Good to know","A separate standard from WPA3"]]},
    {"name":"CSMA/CA","big":"CSMA/CA","text":"Devices listen before they talk, to avoid collisions in the air.","facts":[["Compare","Old Ethernet spotted collisions after they happened"]]},
    {"name":"MIMO","big":"MIMO","text":"Several antennas send several streams at once. MU-MIMO serves several devices together.","facts":[["Arrived","Wi-Fi 4"]]}
  ],
  q: [
    ["Which security standard is current?","WPA3."],
    ["What does SAE protect against?","Guessing passwords offline from a captured login."],
    ["Which standard is Wi-Fi 7?","802.11be."],
    ["Does Enhanced Open need a password?","No. It encrypts traffic without one."],
    ["What do devices do under CSMA/CA?","Listen before sending, to avoid collisions."]
  ],
  s: false
};
