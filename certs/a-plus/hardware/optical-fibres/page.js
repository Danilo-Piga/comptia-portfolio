/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"Single-mode","big":"Single-mode fibre","text":"A tiny core with one straight path for the light. Built for distance.","facts":[["Light","Laser"],["Reach","Up to about 100 km"],["Jacket","Usually yellow"]]},
    {"name":"Multimode","big":"Multimode fibre","text":"A wider core where light bounces along several paths. Cheaper kit, shorter runs.","facts":[["Light","LED or VCSEL laser"],["Reach","Up to 2 km, less at high speed"],["Jacket","Often aqua or orange"]]},
    {"name":"Core","big":"Core","text":"The glass in the middle that carries the light.","facts":[["Single-mode","About 9 microns"],["Multimode","50 or 62.5 microns"]]},
    {"name":"Cladding","big":"Cladding","text":"The glass around the core. It reflects light back in so it cannot escape.","facts":[["Width","125 microns"]]},
    {"name":"Wavelength","big":"Wavelength","text":"Fibre uses infrared light, just beyond what eyes can see, because glass absorbs less of it.","facts":[["Multimode","850 and 1300 nm"],["Single-mode","1310 and 1550 nm"]]}
  ],
  q: [
    ["Which fibre type is best for long distances?","Single-mode."],
    ["Can you see the light in network fibre?","No. It is infrared."],
    ["Which fibre has the wider core?","Multimode, at 50 or 62.5 microns."],
    ["Why does radio interference not affect fibre?","It carries light, not an electrical signal."]
  ],
  s: false
};
