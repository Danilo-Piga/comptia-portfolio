/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"7","big":"Application","text":"Where apps ask the network for something, like a web page or an email.","facts":[["Examples","HTTPS, DNS, DHCP, SSH, SMTP"],["Data is called","Data"]]},
    {"name":"6","big":"Presentation","text":"Puts data in a form both sides understand. Encryption usually sits here.","facts":[["Examples","TLS, ASCII, JSON, JPG"],["Data is called","Data"]]},
    {"name":"5","big":"Session","text":"Opens, manages and closes the conversation.","facts":[["Examples","NetBIOS, RPC"],["Data is called","Data"]]},
    {"name":"4","big":"Transport","text":"Splits data up and gets it to the right app, using port numbers.","facts":[["Examples","TCP and UDP"],["Data is called","Segment, or datagram for UDP"]]},
    {"name":"3","big":"Network","text":"Finds a path between networks, using IP addresses.","facts":[["Examples","IP and ICMP"],["Hardware","Router"],["Data is called","Packet"]]},
    {"name":"2","big":"Data link","text":"Moves data to the next device on the same network, using MAC addresses.","facts":[["Examples","Ethernet and Wi-Fi"],["Hardware","Switch"],["Data is called","Frame"]]},
    {"name":"1","big":"Physical","text":"The signal itself: electricity, light or radio.","facts":[["Hardware","Cable, fibre and hub"],["Data is called","Bits"]]}
  ],
  q: [
    ["Which layer uses port numbers?","Layer 4, transport."],
    ["What is data called at layer 2?","A frame."],
    ["Which layer does a router work at?","Layer 3, network."],
    ["Which TCP/IP layer covers OSI layers 5, 6 and 7?","Application."],
    ["What do the last 4 bytes of a frame do?","It is the error check, called the frame check sequence."]
  ],
  s: false
};
