/* The lookup entries (e) and flashcards (q) for this page. Edit the words here. */
const DATA = {
  e: [
    {"name":"1","big":"Identify the problem","text":"Talk to the user, find out what changed, and back up before you touch anything.","facts":[["Ask","When did it last work?"],["Start","Writing things down now"]]},
    {"name":"2","big":"Establish a theory","text":"Decide on the most likely cause. Question the obvious first.","facts":[["Ask","Is it plugged in?"],["Then","Research the symptoms"]]},
    {"name":"3","big":"Test the theory","text":"Prove it before you fix it. If you were wrong, form a new theory or escalate.","facts":[["Ask","Does this explain everything?"]]},
    {"name":"4","big":"Plan and fix","text":"Make a plan, check the maker’s instructions, then carry it out.","facts":[["Ask","Who will this affect?"]]},
    {"name":"5","big":"Verify and prevent","text":"Check the whole system works, not just the bit you fixed. Then stop it happening again.","facts":[["Ask","Can the user do their job?"]]},
    {"name":"6","big":"Document","text":"Record the findings, actions and outcome, and what you learned.","facts":[["Ask","Could someone else follow this?"]]}
  ],
  q: [
    ["What is the first step?","Identify the problem."],
    ["Your theory was wrong. What next?","Form a new theory, or escalate."],
    ["What comes straight after fixing the problem?","Verify full system functionality and prevent it happening again."],
    ["What is the final step?","Document the findings, actions and outcomes."],
    ["When should you take a backup?","Before you make any changes."]
  ],
  s: true
};
