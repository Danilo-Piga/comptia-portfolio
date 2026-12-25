/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"enable","big":"enable","text":"Steps up from looking around to full control. Also called privileged EXEC mode.","facts":[["Prompt","Router>"]]},
    {"name":"conf t","big":"configure terminal","text":"Opens global configuration, where changes are made.","facts":[["Prompt","Router#"],["Short for","conf t"]]},
    {"name":"interface","big":"interface g0/0","text":"Picks one port to configure.","facts":[["Prompt","Router(config)#"],["Short for","int g0/0"]]},
    {"name":"no shutdown","big":"no shutdown","text":"Turns a port on. Router ports are off until you do this.","facts":[["Prompt","Router(config-if)#"],["Opposite","shutdown"]]},
    {"name":"exit","big":"exit","text":"Goes back one level.","facts":[["Prompt","Any"]]},
    {"name":"end","big":"end","text":"Jumps straight out of configuration. Ctrl+Z does the same.","facts":[["Prompt","Any config prompt"]]},
    {"name":"?","big":"?","text":"Lists what you can type next. Works halfway through a command too.","facts":[["Prompt","Any"]]},
    {"name":"show ip int br","big":"show ip interface brief","text":"One line per port: its address, and whether it is up.","facts":[["Prompt","Router#"],["Use it","First, almost every time"]]},
    {"name":"show ip route","big":"show ip route","text":"Shows the routing table, so you can see where traffic will go.","facts":[["Prompt","Router#"]]},
    {"name":"show run","big":"show running-config","text":"Shows the settings in use right now.","facts":[["Prompt","Router#"],["Lives in","Memory, so a restart wipes it"]]},
    {"name":"show version","big":"show version","text":"Shows the software version and how long the device has been on.","facts":[["Prompt","Router#"]]},
    {"name":"copy run start","big":"copy running-config startup-config","text":"Saves your settings so they survive a restart.","facts":[["Prompt","Router#"],["Lives in","NVRAM"]]},
    {"name":"router ospf","big":"router ospf 1","text":"Starts setting up OSPF, which lets routers share routes.","facts":[["Prompt","Router(config)#"],["The number","A process ID, local to this router"]]},
    {"name":"reload","big":"reload","text":"Reboots the device. Save first, or lose your changes.","facts":[["Prompt","Router#"]]}
  ],
  q: [
    ["Which command saves your settings?","copy running-config startup-config."],
    ["What does Router# tell you?","You are in privileged EXEC mode."],
    ["Which command turns a port on?","no shutdown."],
    ["Which command shows every port on one line each?","show ip interface brief."],
    ["Which key finishes a command for you?","Tab."]
  ],
  s: false
};
