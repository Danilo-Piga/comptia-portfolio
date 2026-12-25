/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"HDMI","big":"HDMI","text":"The usual choice for TVs, monitors and consoles. Sends picture and sound together.","facts":[["Signal","Digital"],["Pins","19"],["Sound","Yes"]]},
    {"name":"DisplayPort","big":"DisplayPort","text":"Common on PC monitors. Sends data in packets, a bit like a network.","facts":[["Signal","Digital"],["Pins","20"],["Sound","Yes"]]},
    {"name":"DVI","big":"DVI","text":"An older PC connector. Comes in analogue, digital and combined versions.","facts":[["Signal","DVI-A, DVI-D or DVI-I"],["Sound","No"]]},
    {"name":"VGA","big":"VGA","text":"The old blue connector with three rows of pins. The picture softens on longer cables.","facts":[["Signal","Analogue"],["Pins","15"],["Sound","No"]]},
    {"name":"USB-C","big":"USB-C","text":"A connector shape, not a video standard. Many laptops send DisplayPort through it.","facts":[["Signal","Depends on the device"],["Sound","Usually yes"]]}
  ],
  q: [
    ["Which connector is blue, with 15 pins?","VGA."],
    ["Which two connectors carry sound as well as video?","HDMI and DisplayPort."],
    ["Which DVI type carries analogue and digital?","DVI-I, the integrated version."],
    ["Is USB-C a video standard?","No. It is a connector shape that can carry video."]
  ],
  s: false
};
