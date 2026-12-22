// Original dramatizations of the novels, with alternate outcomes for the opposing side.
// Arthur Conan Doyle, The Hound of the Baskervilles (1902)
// https://www.gutenberg.org/files/2852/2852-h/2852-h.htm
const hound = {
  id: "hound",
  title: "The Hound of the Baskervilles",
  author: "Arthur Conan Doyle",
  year: 1902,
  genre: "Gothic mystery",
  difficulty: "Medium",
  summary: "A baronet lies dead on the edge of Dartmoor. Somewhere in the fog, a hound is hunting the last of the Baskervilles.",
  brief: "For generations the Baskervilles have told their children never to cross the moor after dark. Now Sir Charles is dead, his face twisted in terror. His heir has barely arrived in London when an envelope reaches his hotel. Someone has cut a warning from yesterday’s newspaper.",
  detective: {
    name: "Sherlock Holmes",
    objective: "Find out what frightened Sir Charles to death and keep his heir alive.",
    win: "The fire on the hound’s jaw comes off on Watson’s fingers. A luminous paste, a stolen boot and a man in line for a fortune. In the morning you find the boot in Grimpen Mire. Of Stapleton himself there is no trace. Sir Henry lives.",
    loss: "By the time you put the pieces together the fog has swallowed the path to the Hall. The hound gets to Sir Henry first. In London, a solicitor receives an inquiry from a long-lost Baskerville.",
    scenes: [
      {
        place: "221B Baker Street",
        title: "The doctor’s secret",
        text: "Dr Mortimer puts down the newspaper. The inquest found that Sir Charles died of heart failure during his evening walk. The doctor keeps rubbing a thumb over the edge of the page.",
        speaker: "Dr Mortimer",
        line: "I gave them every medical fact I could swear to. There was one thing I kept to myself.",
        choices: [
          ["“What did you see at the spot where he fell?”", "“In the damp earth a little way off, Mr Holmes. The print of a hound so large I scarcely believed my eyes.”"],
          ["“Did his heart show signs of poison?”", "“I should certainly have told the coroner of that.” Mortimer folds the paper a little smaller."],
          ["“Which witness did you persuade to keep quiet?”", "“I arrived before the crowd. No one else saw it.” He draws his chair away."]
        ],
        clue: "Mortimer saw a huge paw print near the body."
      },
      {
        place: "221B Baker Street",
        title: "Ash at the gate",
        text: "Mortimer sketches the yew alley. Sir Charles feared the moor, yet on a damp night he dropped cigar ash twice at the very gate that opens onto it. From there his tracks race down the alley away from the house.",
        speaker: "Dr Watson",
        line: "What kept him out there in the wet?",
        choices: [
          ["“He was keeping an appointment.”", "Watson marks a cross on the sketch. Now you need the name of the person who could have drawn him there."],
          ["“He heard the hound and stopped to listen.”", "A man terrified of the beast would hardly stand smoking through two falls of ash."],
          ["“His usual evening walk took him through the gate.”", "The footprints stay inside the alley. He never set foot on the moor."]
        ],
        clue: "Sir Charles waited at the moor gate before he ran."
      },
      {
        place: "Northumberland Hotel",
        title: "One boot too many",
        text: "Sir Henry, the new heir, has received a warning to stay off the moor. Yesterday a new brown boot vanished. Today it turned up under a cabinet, just as an old black one went missing.",
        speaker: "Sir Henry",
        line: "Tell me, Mr Holmes, what sort of thief trades down?",
        choices: [
          ["“One who wants something you’ve worn.”", "“Why, I’d never even put the brown pair on.” A dog would get very little from the scent of a bootmaker."],
          ["“One who wants you stranded in London.”", "Sir Henry opens his trunk. Enough pairs remain to walk to Devon and back."],
          ["“One who mistakes your boots for another guest’s.”", "“One boot each time? The other fellow must have a most unusual gait.”"]
        ],
        clue: "The thief chose a boot carrying Sir Henry’s scent."
      },
      {
        place: "Baker Street",
        title: "A second Sherlock Holmes",
        text: "A bearded stranger followed Sir Henry in a cab. The driver supplies his passenger’s name. Sherlock Holmes. Your adversary has seen you and left a calling card.",
        speaker: "Dr Watson",
        line: "Sir Henry leaves for the Hall on Saturday. Shall we both go down with him?",
        choices: [
          ["“Go with him. Let everyone think I’m in London.”", "You reach Dartmoor quietly and make your quarters in a stone hut. Watson’s reports reach you by hand."],
          ["“I’ll take the seat opposite him. You stay here.”", "Your face is known to the watcher. He can simply wait for your return train."],
          ["“Stay with me here until we find that beard.”", "A beard can come off in a moment. Sir Henry would be alone for days."]
        ],
        clue: "The watcher knows Holmes by sight. Watson is guarding Sir Henry."
      },
      {
        place: "The moor",
        title: "The man in the tweed suit",
        text: "Watson finds your hideout. A scream sends you both running. Below a ledge lies a man in Sir Henry’s unmistakable suit. You turn him over. It is Selden, the escaped convict.",
        speaker: "Dr Watson",
        line: "Barrymore passed some of Sir Henry’s old clothes to the poor fellow. But why should the hound go after him?",
        choices: [
          ["“Think of the missing black boot.”", "The hound followed the right scent to the wrong man. A neighbour, Stapleton, arrives and can scarcely hide his shock at the dead man’s face."],
          ["“The prison must have sent dogs out.”", "No warders appear. The baying came from the direction of the mire, miles from the prison."],
          ["“In this light the suit fooled both of us.”", "“We were looking at him, Holmes. The cry began long before the beast could see him.”"]
        ],
        clue: "Selden wore Sir Henry’s clothes. Stapleton expected a different victim."
      },
      {
        place: "Baskerville Hall",
        title: "A face in the family",
        text: "Over supper you study a portrait of Hugo Baskerville. Something in the narrow jaw troubles you. The young naturalist you met beside Selden’s body had just such a jaw, but short hair and no hat.",
        choices: [
          ["Shade the hat and curls with your arm.", "Watson recoils. “Stapleton!” In a frame on the wall you have found a reason to kill two men in succession."],
          ["Look for a recent date under the frame.", "The varnish has cracked with age. This face was painted centuries before the naturalist was born."],
          ["Compare the man’s clothes with Selden’s.", "A cavalier’s lace and a modern tweed suit have little in common. The resemblance lies elsewhere."]
        ],
        clue: "Stapleton bears the Baskerville features. He could inherit."
      },
      {
        place: "Coombe Tracey",
        title: "The unkept appointment",
        text: "A half-burnt letter led Watson to Laura Lyons. She asked Sir Charles to meet her at the gate to discuss the cost of a divorce. She never went. You have learnt that the woman Stapleton calls his sister is his wife.",
        speaker: "Laura Lyons",
        line: "I have given my word to a man who means to marry me as soon as I’m free.",
        choices: [
          ["“Would you keep it if Mr Stapleton were already married?”", "She grips the desk with both hands. “You will have to prove that to me.”"],
          ["“Would you repeat the hour of your appointment?”", "“Ten. I told your friend that.” She begins to gather up her papers."],
          ["“Did you tell Sir Charles about the hound?”", "“I have told you I never met him that night.” Her eyes go to the door."]
        ],
        clue: "Laura’s silence depends on Stapleton’s promise of marriage."
      },
      {
        place: "Coombe Tracey",
        title: "A photograph and a promise",
        text: "You lay a photograph of the couple and letters confirming their marriage on her desk. Laura turns the photograph face down.",
        speaker: "Laura Lyons",
        line: "Very well, Mr Holmes. Ask me what you came here to ask.",
        choices: [
          ["“Who arranged the meeting and then kept you away?”", "“He dictated every word. Then he came himself and promised me the money. He said I need never go near the gate.”"],
          ["“Which path did the hound take through the mire?”", "“I know nothing of any animal.” She has never crossed the mire."],
          ["“What would his share of the estate be?”", "“He told me he was a schoolmaster.” She knows as little of his ancestry as she did of his wife."]
        ],
        clue: "Stapleton arranged for Sir Charles to wait alone at the gate."
      },
      {
        place: "Merripit House",
        title: "Fog on the path",
        text: "Sir Henry is dining with Stapleton. You, Watson and Inspector Lestrade wait behind rocks on his route home. A key turns in an outbuilding. Fog pours over the garden wall, eating up the open stretch of path.",
        speaker: "Dr Watson",
        line: "Another minute here and we won’t see our hands.",
        choices: [
          ["Move back along the path to clear ground.", "You give up a hundred yards. A quick step comes out of the white bank. Sir Henry passes, looking back over his shoulder."],
          ["Get as close to the outbuilding as possible.", "The house has already disappeared. A loose stone rattles under your foot in the blind white air."],
          ["Spread out across the moor.", "A few strides apart you lose sight of one another. Only the path is certain."]
        ],
        clue: "Sir Henry has passed the hiding place. Something follows him."
      },
      {
        place: "The path to the Hall",
        title: "Teeth of fire",
        text: "A black hound bursts out of the fog, its jaws dripping blue fire. You and Watson fire together. The thing gives a very ordinary howl of pain and leaps after Sir Henry. Somewhere behind you a man is running away.",
        choices: [
          ["Run after the wounded hound and stop it.", "You catch it as it springs. Your last shots bring it down. Under one enormous paw Sir Henry stirs and asks, quite distinctly, for brandy."],
          ["Turn back to cut off Stapleton.", "The fleeing man is already hidden by the fog. Sir Henry’s cry brings you up short."],
          ["Wait for the glow to give away its handler.", "The light moves with the animal. In another bound it will reach Sir Henry’s throat."]
        ],
        clue: "The fire was an illusion. The hound could bleed."
      }
    ]
  },
  perpetrator: {
    name: "Jack Stapleton",
    objective: "Keep your claim to the Baskerville fortune hidden and escape Holmes on the moor.",
    win: "You reach the old mine with both boots still on. By morning a search party is probing the mud for your body. Sir Henry has the Hall, for now. A naturalist with a different name takes the first train north.",
    loss: "Holmes puts your family history beside Laura’s statement. Even the old black boot has turned up. The path across the mire is gone in the fog, and for once you have nowhere left to run.",
    scenes: [
      {
        place: "Merripit House",
        title: "A useful introduction",
        text: "You are a Baskerville by birth. Two lives stand between you and the Hall. Here on the moor you collect butterflies under the name Stapleton. You need your neighbours to believe you are free to marry.",
        speaker: "Beryl",
        line: "And what am I to be this time, Jack? They’ll wonder why we share a name and a roof.",
        choices: [
          ["“My sister, of course.”", "Beryl turns back to the window. At dinner that evening Sir Charles welcomes the Stapletons as brother and sister."],
          ["“My fiancée, newly arrived from abroad.”", "“Then you’re promised already.” She watches you struggle for an answer."],
          ["“A guest who called in on the way to London.”", "“A guest for the next twelve months?” The servants have already unpacked her trunks."]
        ],
        clue: "Everyone at the Hall believes Beryl is your sister."
      },
      {
        place: "Coombe Tracey",
        title: "A letter for Sir Charles",
        text: "Your hound waits in the old mine. Sir Charles, with his failing heart and dread of the family curse, leaves for London tomorrow. Laura Lyons hopes to marry you once she can afford a divorce. Sir Charles often helps her.",
        speaker: "Laura Lyons",
        line: "I could write to him tonight. But where could we speak without the servants hearing?",
        choices: [
          ["“Ask him to meet you at the moor gate at ten.”", "She writes at your dictation. The little white gate opens straight into the yew alley where he walks each night."],
          ["“Invite him across the mire to the old mine.”", "“He won’t take one step onto the moor after dark. You know that.”"],
          ["“Meet him at his London hotel tomorrow.”", "By tomorrow he’ll be two hundred miles from the animal you’ve kept hidden for months."]
        ],
        clue: "Sir Charles expects Laura at the gate before he leaves for London."
      },
      {
        place: "Coombe Tracey",
        title: "The missing guest",
        text: "The letter is on its way. Laura reaches for her hat. Sir Charles must keep the appointment alone.",
        speaker: "Laura Lyons",
        line: "I must start soon, Jack. Where else can I find the money for a solicitor?",
        choices: [
          ["“Put your hat down. I’ll see to every penny.”", "She weeps with relief. That night a shape with burning jaws clears the white gate. The old man’s heart gives out before the hound touches him."],
          ["“Let’s send a second note cancelling the meeting.”", "She dips her pen. If another letter reaches him, Sir Charles will stay by the fire."],
          ["“Take a friend with you for company.”", "She suggests the doctor. A second witness, and one well qualified to save a failing heart."]
        ],
        clue: "Laura stayed away. Sir Charles died with no wound to explain his terror."
      },
      {
        place: "London",
        title: "A boot from Canada",
        text: "Sir Henry, the heir, has come from Canada. You need his scent for the hound. A parcel from his hotel contains a handsome brown boot. The sole is as pale and smooth as a fresh sheet of paper.",
        choices: [
          ["Exchange it for one of his worn black boots.", "Inside the battered black leather you read a Toronto maker’s mark. This one has walked a good long way with Sir Henry."],
          ["Keep the new boot for the journey home.", "It smells of wax and a London shop. The hound will learn more about the salesman than the heir."],
          ["Send for its matching brown boot.", "The pair came out of the same box yesterday. Neither has ever been worn."]
        ],
        clue: "The old black boot carries Sir Henry’s scent."
      },
      {
        place: "Regent Street",
        title: "The man outside the cab",
        text: "Behind a false beard you’ve followed Sir Henry to Baker Street and back. In the rear window you see a tall, keen face turn straight towards you. Holmes has seen the cab number. The driver thinks you’re a detective.",
        speaker: "John Clayton",
        line: "Shall I keep after the gentlemen, sir?",
        choices: [
          ["“Waterloo Station, fast. You’ve been driving Sherlock Holmes.”", "Clayton beams at the honour. By the time the joke reaches Baker Street you’re on your way back to Devon."],
          ["“Draw alongside. I want to hear what they’re saying.”", "Holmes steps into the road, reaching for the door. Close quarters won’t suit your borrowed beard."],
          ["“Take me back to my hotel in Craven Street.”", "Clayton repeats the address. Now he’ll remember exactly where Holmes can find you and Beryl."]
        ],
        clue: "Holmes has seen the disguise. London is no longer safe."
      },
      {
        place: "Grimpen Mire",
        title: "The sound over the reeds",
        text: "Dr Watson has come south with Sir Henry. You take him walking, butterfly net in hand. A long groan rises out of the bog where you keep the hound. The locals have several explanations for that noise.",
        speaker: "Dr Watson",
        line: "You study the creatures here, Mr Stapleton. What on earth makes a sound like that?",
        choices: [
          ["“A rare bird, perhaps. Have you heard a bittern boom?”", "He listens until the last echo dies. You point out a passing butterfly and hurry off after it."],
          ["“There are no such sounds here, Doctor.”", "Another howl rolls across the reeds while you’re still speaking."],
          ["“A neighbour keeps dogs by the old mine.”", "“Then somebody knows a way through the bog. Would you introduce us?”"]
        ],
        clue: "Watson has heard the hound but hasn’t seen its hiding place."
      },
      {
        place: "Baskerville Hall",
        title: "A brother’s temper",
        text: "You’ve just made a spectacle of yourself, flinging your butterfly net about when Sir Henry took Beryl in his arms. You call at the Hall to repair the damage. Remember who he thinks you are.",
        speaker: "Sir Henry",
        line: "I offered to make her my wife. What possible objection can you have to me?",
        choices: [
          ["“None. Give me three months to get used to losing her.”", "He shakes your hand with feeling. For the present he’ll stay a welcome visitor and leave the question of marriage alone."],
          ["“She has a husband living abroad.”", "“Then why did you let me court her?” He demands the gentleman’s name at once."],
          ["“I have a better claim to this house than you.”", "Sir Henry rings for the family papers. An argument about Beryl is rapidly becoming an inquiry into your father."]
        ],
        clue: "Sir Henry has agreed to leave his proposal alone for three months."
      },
      {
        place: "The rocky hollow",
        title: "The wrong man",
        text: "The hound’s cry brought you here. A body lies in the rocks, dressed in Sir Henry’s suit. It’s Selden, the escaped convict. Beside Watson stands the very man you thought you’d left in London.",
        speaker: "Sherlock Holmes",
        line: "You seem disappointed, Mr Stapleton.",
        choices: [
          ["“I was expecting Sir Henry to supper. I feared the worst.”", "A perfectly good reason to be looking for him. Holmes says he’ll be leaving for London tomorrow. You study his face for the joke."],
          ["“I recognised Selden’s face from my window.”", "Holmes glances uphill. The rocks hide the body from every window at Merripit."],
          ["“I can’t imagine how the dog lost the scent.”", "“A dog? Do tell us more.” Watson’s pencil is already moving."]
        ],
        clue: "Holmes is on the moor. He claims he’s leaving tomorrow."
      },
      {
        place: "Merripit House",
        title: "The last dinner",
        text: "Sir Henry has come alone this time. Beryl has tried to warn him, and you’ve locked her upstairs. The hound is in the yard. You need the heir on the path, well away from the house, before the hunt begins.",
        speaker: "Sir Henry",
        line: "That fog is coming in quickly. I gave my word to walk home by the path.",
        choices: [
          ["“Then I’ll say good night here. Mind you keep to it.”", "His footfalls fade. You open the outbuilding. Seconds later the first shots crack across the moor. Holmes never left."],
          ["“Stay the night. I’ll make up a room upstairs.”", "Beryl thumps against the locked door overhead. Your guest looks up."],
          ["“We’ll walk together. I know a shortcut.”", "“I promised to go alone.” He starts to ask why you’re so anxious to leave the house."]
        ],
        clue: "The trap has turned. Holmes is waiting on the path."
      },
      {
        place: "Grimpen Mire",
        title: "A white world",
        text: "Your refuge is the old mine. In daylight the wands you planted with Beryl mark every turn across the bog. Now the fog hides even your boots. Cold water seeps through one sole. This is where you can change the ending.",
        choices: [
          ["Stay on firm ground until you can see the next wand.", "You wait through a dreadful silence. At last the mist parts. The next wand is a full six feet to your left."],
          ["Keep straight on towards the mine.", "A tuft of reeds sinks without a sound. You drag yourself back. The safe path zigzags."],
          ["Follow the light behind you.", "A voice calls for Lestrade. That lamp is coming from your own front door."]
        ],
        clue: "The markers lead to the island. You have outlasted the fog."
      }
    ]
  }
};

// Wilkie Collins, The Moonstone (1868)
// https://www.gutenberg.org/files/155/155-h/155-h.htm
const moonstone = {
  id: "moonstone",
  title: "The Moonstone",
  author: "Wilkie Collins",
  year: 1868,
  genre: "Jewel theft",
  difficulty: "Hard",
  summary: "A yellow diamond vanishes from a Yorkshire house. Its owner knows who took it. Why won’t she say a word?",
  brief: "Stolen from India half a century ago, the Moonstone comes to Rachel Verinder on her eighteenth birthday. By breakfast the drawer that held it is empty. Three strangers have been seen in the grounds. Upstairs, just below the lock on Rachel’s door, somebody has spoiled the fresh paint.",
  detective: {
    name: "Sergeant Cuff",
    objective: "Follow the diamond past the bedroom door and identify the person who profited from its theft.",
    win: "Luker finally talks. Blake put the stone in Godfrey’s hand, trusting him to bank it. Godfrey pawned it to cover money he’d stolen from a trust. Your report clears Blake. Months later a traveller in India sees the yellow stone shining again on the brow of the moon god.",
    loss: "Your first theory hardens into the official version. Rachel keeps her silence and a passenger boards the Rotterdam steamer with a small wooden box. By the time a letter reaches Amsterdam the diamond is in pieces.",
    scenes: [
      {
        place: "The Verinder house",
        title: "A trifle under the lock",
        text: "The Moonstone vanished from Rachel Verinder’s sitting room overnight. Superintendent Seegrave waves away the little smear under the lock. Maids crowded through that door in the morning, he says.",
        speaker: "Superintendent Seegrave",
        line: "One of their skirts must have caught the paint when we raised the alarm.",
        choices: [
          ["“Was the paint still wet when you raised it?”", "Franklin Blake, who mixed the paint, supplies the drying time. It would have been quite hard by the early hours."],
          ["“Which maid had the largest skirt?”", "Half a dozen skirts would do the job. You still can’t place any of them here at the right hour."],
          ["“Which maid first reported the loss?”", "“Penelope.” Finding an empty drawer in the morning tells you little about the state of the door."]
        ],
        clue: "The smear predates the morning alarm."
      },
      {
        place: "Rachel’s sitting room",
        title: "The stroke of twelve",
        text: "Penelope helped with the painting. She was the last servant to leave that night. You ask her to stand just as she stood when she said good night.",
        speaker: "Penelope",
        line: "My hand was here on the knob when the clock struck twelve. I remember gathering up my new dress.",
        choices: [
          ["“Was that last bit of work still perfect then?”", "“Quite perfect. I’d have noticed the least mark.” She brings the dress. You examine every yard of it and find it clean."],
          ["“Can you swear your skirt never touched the door?”", "“I had my back to it as I left.” She can only swear to what she saw."],
          ["“Did you hear anyone enter after you?”", "Her room is in another wing. Even the striking clock is inaudible there."]
        ],
        clue: "The paint was intact at midnight. Penelope’s dress is clean."
      },
      {
        place: "The house steward’s room",
        title: "Whoever passed in the night",
        text: "Under your lens the smear shows a soft drag with no print of skin. Someone brushed the wet paint between midnight and the early hours. The servants are furious that Seegrave has already searched their boxes.",
        speaker: "Gabriel Betteredge",
        line: "If I go upstairs with another order like that, Sergeant, you’ll hear the uproar from here.",
        choices: [
          ["“Start with the family’s wardrobes. Include the guests.”", "The offer of equal treatment wins the staff over. One person refuses to let you touch a single garment. Rachel herself."],
          ["“Then search the servants’ laundry in secret.”", "The linen book is kept openly. And your search would leave half the bedrooms untouched."],
          ["“Bring me every glove worn at dinner.”", "The mark lies low on the door. Dinner was over hours before you know it was made."]
        ],
        clue: "A garment took the paint. Rachel blocked a complete search."
      },
      {
        place: "Cobb’s Hole",
        title: "A purchase by the sea",
        text: "Rosanna, a housemaid with a gift for sewing, has slipped away to a fishing village near the quicksand called the Shivering Sand. Mrs Yolland admits selling her an old tin case and some chain.",
        speaker: "Mrs Yolland",
        line: "A few shillings for things we’d never have used again. Where’s the harm in that?",
        choices: [
          ["“Show me the way she took when she left you.”", "The trail runs down to the sands. A weighted case could keep a garment hidden for a long time. But Rosanna dies before you can find it."],
          ["“Who bought the diamond from her?”", "“She spent money here, sir. Nobody paid her a penny.” The woman starts to close the door."],
          ["“How much was the chain worth on its own?”", "Mrs Yolland starts counting on her fingers. The tide will be in before you get a useful answer."]
        ],
        clue: "Rosanna had a container she could hide at the Shivering Sand."
      },
      {
        place: "London · One year later",
        title: "The wrong suspect",
        text: "You’ve retired to grow roses. A letter from Franklin Blake brings you back. Rosanna’s directions led him to a tin case in the sand. Inside lay a paint-stained nightgown bearing his name. Rachel saw him take the diamond.",
        speaker: "Franklin Blake",
        line: "You suspected Rachel of taking her own jewel. Why would she ever shield me?",
        choices: [
          ["“Because she loved you, and believed you guilty.”", "“And all that time I kept asking her to help me find the thief.” He looks down at his hands. He remembers nothing of that night."],
          ["“Because she knew the paint was dry.”", "The stain on his nightgown matches the door. Your first evening’s work settles the point."],
          ["“Because she never saw who opened the drawer.”", "“She described the candle in my hand, Sergeant. She was only a few feet from me.”"]
        ],
        clue: "Rachel protected Blake. He took the stone but has no memory of it."
      },
      {
        place: "Franklin Blake’s rooms",
        title: "Two rooms, one door",
        text: "A physician’s experiment explains the gap in Blake’s memory. Under the same sleeping draught, he again took a substitute stone to keep it safe. His bedroom communicated with his cousin Godfrey Ablewhite’s. Godfrey’s father runs the bank where the gem once lay.",
        speaker: "Franklin Blake",
        line: "I got back to my room that night. What happened to the diamond then?",
        choices: [
          ["“Who could have taken it to the bank for you?”", "“Godfrey. I’d only have had to call through the door.” You write a name on a slip, seal it in an envelope and give it to Blake."],
          ["“Which visitor had a key to Rachel’s room?”", "The diamond had already left that room in Blake’s hand. A second visit would yield an empty drawer."],
          ["“Which servant knew of Rosanna’s hiding place?”", "Rosanna found the stained linen the following morning. The diamond had vanished hours before."]
        ],
        clue: "Godfrey was next door and could have been trusted to bank the stone."
      },
      {
        place: "Franklin Blake’s rooms",
        title: "The boy nobody noticed",
        text: "The moneylender Luker is thought to have taken the Moonstone as a pledge. Yesterday he collected a parcel from his bank. The men watching him followed different customers. An office boy called Gooseberry has just returned.",
        speaker: "Gooseberry",
        line: "I went after the sailor, sir. Tall fellow, great black beard.",
        choices: [
          ["“What passed between the sailor and Mr Luker?”", "“Couldn’t see what it was. But I saw it go from one hand to the other.” The boy rode on the back of the sailor’s cab."],
          ["“Which of our men told you to follow him?”", "“None, sir. They were all looking the other way.” You’ve learnt a little about your men."],
          ["“Did the sailor recognise you from the house?”", "“Never been to Yorkshire in my life.” He’s trying very hard to keep a straight face."]
        ],
        clue: "Luker passed something to a bearded sailor inside the bank."
      },
      {
        place: "Franklin Blake’s rooms",
        title: "A sudden recovery",
        text: "The sailor booked room ten at the Wheel of Fortune. A mechanic who had followed him was thrown out of that very room, apparently blind drunk. Gooseberry followed the mechanic too.",
        speaker: "Gooseberry",
        line: "Soon as he turned the corner he walked straight as you please. Came back later to have a look at the top window.",
        choices: [
          ["“He wanted to locate that room. Get us a cab.”", "You make for Shore Lane. The mechanic knew the number. Now he knows which window belongs to it."],
          ["“The sailor must have booked a berth for two.”", "“He couldn’t get a berth at all till morning. That’s why he took the room.”"],
          ["“He must have been looking for the public bar.”", "“He came through the bar twice, sir.” Gooseberry looks disappointed in his hero."]
        ],
        clue: "A second watcher identified the sailor’s window from outside."
      },
      {
        place: "The Wheel of Fortune",
        title: "A door locked from within",
        text: "Nobody has heard the sailor since last night. The landlord has sent for a carpenter. You picture the mechanic craning his neck to inspect the top floor from the street.",
        speaker: "The landlord",
        line: "If he’s skipped out on the bill, Sergeant, how’d he leave the door bolted?",
        choices: [
          ["“Is there another way in from above?”", "“There’s a trapdoor to the roof. Empty house a few doors along, too.” The carpenter calls you upstairs."],
          ["“Could the mechanic have kept a second key?”", "“The bolt slides from inside. No key touches it.”"],
          ["“Who was last to serve him breakfast?”", "“He hasn’t answered since seven.” A line of customers has formed at the unattended bar."]
        ],
        clue: "A roof hatch gives access to the locked room."
      },
      {
        place: "Room ten",
        title: "A sliver of white",
        text: "The sailor is dead. A torn wrapper bearing Luker’s name lies beside an empty jewel box. You send for the police and a doctor. Between the man’s forehead and his black hair runs a pale line as sharp as the edge of a ribbon.",
        choices: [
          ["Test the hairline, then have Blake open your letter.", "The wig lifts. The beard comes away too. Blake reads the name in the envelope before he looks at his cousin’s face."],
          ["Ask the ship’s steward for the sailor’s real name.", "The steward can give you only the name a stranger in a sailor’s coat chose to supply."],
          ["Search the wrapper for the borrower’s name.", "It names Luker and his bankers. Their customer has kept his name off the package."]
        ],
        clue: "The disguised borrower was Godfrey Ablewhite."
      }
    ]
  },
  perpetrator: {
    name: "Godfrey Ablewhite",
    objective: "Hold on to your good name long enough to get the Moonstone to Amsterdam.",
    win: "The Rotterdam steamer leaves with you on deck. By the time Cuff learns the name you travelled under, the cutters in Amsterdam have done their work. Your ward will get his fortune back. The guardians of the Moonstone will never see it whole again.",
    loss: "The carpenter forces the door of room ten. Cuff finds an empty box, a dead sailor and a beard that comes off in his hand. The name in his sealed envelope is yours. The Moonstone is on its way home.",
    scenes: [
      {
        place: "Yorkshire",
        title: "Three days until payment",
        text: "You’re the celebrated philanthropist Godfrey Ablewhite. You’ve spent £20,000 entrusted to you for a young man. He expects £300 interest on Saturday. Your father refused a loan yesterday. Today is your wealthy cousin Rachel’s birthday.",
        speaker: "Franklin Blake",
        line: "You look as if you’ve come to the party with a speech prepared, Godfrey.",
        choices: [
          ["“Only for Rachel, if you’ll give us a little privacy.”", "You offer her your hand. She turns you down so kindly that for a moment you forget the three hundred pounds."],
          ["“I mean to ask Father for three hundred pounds.”", "Your father’s refusal is still ringing in your ears. He’ll want a look at your books if you press him."],
          ["“Perhaps our young friend could forgive his interest.”", "Blake asks what has become of the capital. You need a small miracle to change the subject."]
        ],
        clue: "A marriage would settle your debts. Rachel has refused you."
      },
      {
        place: "The guest rooms",
        title: "A voice next door",
        text: "At dinner Dr Candy enlisted you in a prank. Blake, who laughed at his medicine, has taken a sleeping draught without knowing it. Now a candle passes the gap in the door between your rooms.",
        speaker: "Franklin Blake",
        line: "They could be inside the house already. She shouldn’t have the diamond in there.",
        choices: [
          ["Follow at a distance to see where he goes.", "He enters Rachel’s sitting room. Through the crack by the hinge you see him take the yellow diamond from a drawer."],
          ["Call out for Dr Candy to come upstairs.", "The doctor left in the storm hours ago. All you’ll wake here are the servants."],
          ["Ask Blake to explain the danger in the morning.", "His footsteps are receding. By morning you may have to explain what happened to him."]
        ],
        clue: "Blake has taken the diamond while under the influence of a sleeping draught."
      },
      {
        place: "Outside Rachel’s room",
        title: "A second pair of eyes",
        text: "Blake hesitates with the jewel in his hand. Over his shoulder you see Rachel standing perfectly still in her bedroom doorway. She has seen him. From where she stands, she can’t see you.",
        choices: [
          ["Slip back to your room before Blake turns.", "You’re barely through the communicating door when Blake calls your name. His eyes are half closed."],
          ["Step inside and offer to return the stone.", "Rachel shifts at the sound of your slipper. One more step and she’ll have two names to give the police."],
          ["Ask Rachel to tell you what she saw.", "She would be entitled to ask how long you’d been watching her through a door."]
        ],
        clue: "Rachel can identify Blake alone. Nobody saw you in the passage."
      },
      {
        place: "Blake’s bedroom",
        title: "A matter of trust",
        text: "Blake presses the stone into your palm. He sways, drops into an armchair and can barely lift his head. Blake knows what he gave you. Rachel saw him take it. You don’t know yet what either will say.",
        speaker: "Franklin Blake",
        line: "Your father’s bank, Godfrey. Safer there. I can’t feel my feet.",
        choices: [
          ["Keep it overnight and listen at breakfast.", "Blake wakes with no memory of the errand. Rachel can barely look at him, yet she refuses to say who entered her room."],
          ["Write Blake a receipt for the deposit.", "The moment you sign, he’ll have a record of a transaction he might otherwise forget."],
          ["Wake Rachel to confirm the arrangement.", "You would join the one witness who saw him take it with the one person who knows where it went."]
        ],
        clue: "Blake has forgotten the handover. Rachel is protecting him."
      },
      {
        place: "Lambeth · 23 June",
        title: "A very particular lender",
        text: "You have until tomorrow to find £300. Septimus Luker values the Moonstone at £30,000, then dismisses both your stories about how you got it. His hand is on the bell to have you shown out.",
        speaker: "Septimus Luker",
        line: "I can weigh a stone for myself, Mr Ablewhite. What I can’t weigh is the risk.",
        choices: [
          ["“My cousin handed it to me himself. Hear me out.”", "The story of Blake, the draught and the witness is so extraordinary that Luker believes it. He takes his hand off the bell."],
          ["“My father’s bank would vouch for the sale.”", "“Excellent. I’ll write to him.” Your father believes the stone stolen."],
          ["“Then name a figure without asking who owns it.”", "He reaches for the bell again. You’ve mistaken the question for a negotiation over price."]
        ],
        clue: "Luker knows how the diamond reached you."
      },
      {
        place: "Luker’s parlour",
        title: "The date on the mantel",
        text: "Luker offers £2,000 against the diamond. You must repay £3,000 within a year to get it back. You start for the door. A little calendar on the mantel reads Friday the twenty-third.",
        speaker: "Septimus Luker",
        line: "If we have no business together, why should I keep your confidence?",
        choices: [
          ["“Draw the papers. I want three hundred dated today.”", "He writes two cheques. Saturday’s payment is safe. He locks the stone away and you have a year to buy it back."],
          ["“Give me a week to try the cutters in Amsterdam.”", "In a week your ward will already be asking the other trustee about the missing interest."],
          ["“Keep my confidence and I’ll come back next month.”", "“Credit and discretion go together here.” Luker pushes the stone across the desk."]
        ],
        clue: "The loan buys a year. Redeeming the stone will cost £3,000."
      },
      {
        place: "London",
        title: "An unexpected release",
        text: "Rachel accepted your second proposal. Then you learnt her inheritance gives her only the income for life. You need the capital itself to replace your ward’s £20,000. Now she wants a word in private.",
        speaker: "Rachel Verinder",
        line: "I gave you a promise when I was miserable, Godfrey. Will you hold me to it?",
        choices: [
          ["“You’re free, Rachel. We need never speak of it again.”", "She studies you. You’ve let her go with suspicious ease, but you’re free to find another source of money."],
          ["“Only until you sign over the estate.”", "“It was never mine to sign away.” She asks how you came to be studying her mother’s will."],
          ["“Then settle the whole twenty thousand on me now.”", "She repeats the sum very slowly. You have given her an excellent question to put to her lawyer."]
        ],
        clue: "Rachel’s inheritance cannot restore the trust fund."
      },
      {
        place: "Amsterdam · Spring 1849",
        title: "A legacy of five thousand",
        text: "An admirer has left you £5,000. Your ward comes of age in February, when he can demand the entire trust fund. A diamond cutter offers to turn one famous stone into a handful of saleable gems.",
        choices: [
          ["Reserve £3,000 to redeem the stone and book the cutter.", "You return to London in disguise. Luker accepts the money. In a few days he’ll withdraw your parcel from the bank."],
          ["Pay the £5,000 directly into the trust.", "That still leaves a hole of £15,000 and no way to redeem the stone."],
          ["Pay Luker the original £2,000 and save the rest.", "His contract says three thousand. For a thousand pounds you’re about to forfeit a fortune."]
        ],
        clue: "The cutter is waiting. Luker will collect the stone for you."
      },
      {
        place: "Lombard Street",
        title: "Five minutes to closing",
        text: "Blake and his lawyer are watching Luker at the bank. Your black beard itches under your sailor’s cap. Only Luker can claim the deposit, but your steamer sails in the morning.",
        choices: [
          ["Take the parcel as Luker passes through the crowd.", "The gentlemen follow other customers. You hurry to the wharf. Behind you an office boy catches hold of the cab."],
          ["Present yourself at the counter with the loan papers.", "The clerk insists on Luker in person and asks you to spell your name for the register."],
          ["Ask Luker to send it to your address in Yorkshire.", "The packet would reach your father’s house long after the steamer sails."]
        ],
        clue: "The Moonstone is in your pocket. Someone followed your cab."
      },
      {
        place: "The Wheel of Fortune",
        title: "Room ten",
        text: "The steamer won’t take passengers overnight. A mechanic has just been caught in your room, pretending he’s drunk. Inside, the door bolts firmly. An unfastened hatch leads to the adjoining roofs. You have one chance to change the ending.",
        choices: [
          ["Leave the room and wait out the night in company.", "You sit among the dockers downstairs till dawn. Above you, a board creaks in the empty garret."],
          ["Barricade the door with furniture and go to bed.", "The bolt already keeps the corridor clear. A draught from the ceiling stirs the candle."],
          ["Climb onto the roof to see who’s there.", "A second hand lifts the hatch before you can reach it. You drop back into the room."]
        ],
        clue: "The watchers entered from the roof. Their target was downstairs."
      }
    ]
  }
};

export default [hound, moonstone];
