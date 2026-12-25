/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"/24","big":"1 network","text":"254 devices fit. Everyone hears everyone’s broadcasts.","facts":[["Mask","255.255.255.0"],["Bits borrowed","None"]]},
    {"name":"/25","big":"2 networks","text":"126 devices in each. They start at .0 and .128.","facts":[["Mask","255.255.255.128"],["Bits borrowed","1"]]},
    {"name":"/26","big":"4 networks","text":"62 devices in each. They start at .0, .64, .128 and .192.","facts":[["Mask","255.255.255.192"],["Bits borrowed","2"]]},
    {"name":"/27","big":"8 networks","text":"30 devices in each. They start every 32 addresses.","facts":[["Mask","255.255.255.224"],["Bits borrowed","3"]]},
    {"name":"/28","big":"16 networks","text":"14 devices in each. They start every 16 addresses.","facts":[["Mask","255.255.255.240"],["Bits borrowed","4"]]}
  ],
  q: [
    ["How many usable addresses does a /26 have?","62."],
    ["Borrow 3 bits from a /24. How many subnets?","Eight, each a /27."],
    ["Which network is 192.168.1.130/26 in?","192.168.1.128."],
    ["Do routers forward broadcasts?","No, not by default. That is why subnets keep them contained."]
  ],
  s: true
};
