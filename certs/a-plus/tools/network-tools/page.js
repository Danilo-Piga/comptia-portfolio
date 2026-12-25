/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"Crimper","big":"Crimper","text":"Presses a plug onto the end of a cable and pushes the contacts through the wires.","facts":[["Use it to","Make network cables"]]},
    {"name":"Stripper","big":"Cable stripper","text":"Removes the outer jacket without nicking the wires inside.","facts":[["Use it","Before crimping or punching down"]]},
    {"name":"Punch-down","big":"Punch-down tool","text":"Pushes each wire into a block and trims the end in one go.","facts":[["Use it for","Patch panels and wall sockets"],["Blocks","66 and 110"]]},
    {"name":"Tester","big":"Cable tester","text":"Checks that every wire reaches the right pin at the other end.","facts":[["Finds","Breaks and crossed wires"],["Cannot find","Interference or weak signal"]]},
    {"name":"Toner probe","big":"Tone generator and probe","text":"Puts a sound on one end of a cable so you can follow it to the other.","facts":[["Use it to","Find one cable among hundreds"]]},
    {"name":"Wi-Fi analyser","big":"Wi-Fi analyser","text":"Shows nearby networks, their channels and signal strength.","facts":[["Finds","Crowded channels and dead spots"]]},
    {"name":"Loopback","big":"Loopback plug","text":"Sends a port’s signal straight back to itself.","facts":[["Use it to","Prove whether the port works"]]},
    {"name":"Tap","big":"Network tap","text":"Sits in the middle of a link and copies traffic to another device.","facts":[["Use it to","Capture packets"]]},
    {"name":"Port mirror","big":"Port mirror","text":"A switch setting that copies traffic from one port to another. Also called SPAN.","facts":[["Needs","A managed switch, but no extra hardware"]]}
  ],
  q: [
    ["Which tool finds one cable in a messy bundle?","A tone generator and probe."],
    ["Which tool checks for crossed wires?","A cable tester."],
    ["Which tool puts wires into a patch panel?","A punch-down tool."],
    ["What does a loopback plug test?","Whether a port can send and receive."],
    ["What is another name for port mirroring?","SPAN, switched port analyser."]
  ],
  s: false
};
