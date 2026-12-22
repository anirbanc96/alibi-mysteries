// Scene order follows hound.mjs. Observations precede the dialogue or decision.
const hound = {
  detective: [
    {
      room: 'study',
      goal: 'Find the gap in Mortimer’s account.',
      intro: 'A country doctor has come up to Baker Street with a newspaper folded to the inquest of Sir Charles Baskerville.',
      items: [
        ['newspaper', 'Inquest report', 'Weak heart. No injury. The doctor’s evidence ends there, though he examined the ground by lantern light.'],
        ['cane', 'Walking stick', 'Dried mud clings to the ferrule. Even this little stick left a mark in the soft earth of Devon.']
      ],
      gate: 'first',
      exit: 'Join Watson at the map table',
      extra: ['Dr Watson', 'He’s read us every column on that page except the one about the state of the grounds.']
    },
    {
      room: 'study',
      goal: 'Reconstruct the last walk of Sir Charles.',
      intro: 'A giant paw print is a poor explanation for a dead man. Mortimer draws the alley from memory.',
      items: [
        ['map', 'Sketch of the alley', 'The track runs up to the white gate, pauses, then leads away along the yews. No step crosses the threshold.'],
        ['notebook', 'Mortimer’s notes', 'Two little heaps of cigar ash in one spot. Even a quick smoker would spend several minutes between the two.']
      ],
      gate: 'both',
      exit: 'Call on the heir at his hotel',
      extra: ['Dr Mortimer', 'He’d go out in all weathers for his cigar. But he always hurried past that gate.']
    },
    {
      room: 'hall',
      goal: 'Discover why one boot came back.',
      intro: 'At the Northumberland Hotel, a warning sent to the heir shares the table with a single brown boot.',
      items: [
        ['boot', 'Returned boot', 'Fresh leather, a clean sole and the shop’s paper still in the toe. The missing black boot had seen years of wear.'],
        ['letter', 'Pasted warning', 'The writer put the hotel’s name on the envelope and warned Sir Henry off the moor. Somebody knows where he sleeps.']
      ],
      gate: 'first',
      exit: 'Follow the cab lead to Baker Street',
      extra: ['Dr Watson', 'The porter’s brought up another trunk. The fellow could lose half his boots and still go walking.']
    },
    {
      room: 'street',
      goal: 'Arrange an escort the watcher can’t track.',
      intro: 'Back in Baker Street, cab number 2704 draws up. Its driver has a startling name for the man who followed Henry.',
      items: [
        ['notebook', 'Cab number', 'You copied down the number just as the passenger turned to look at you. He knows your face as well as your address.'],
        ['newspaper', 'Saturday trains', 'Two trains serve the west country that day. A passenger can reach Devon hours after his friends and still arrive by dark.']
      ],
      gate: 'first',
      exit: 'Take a later train to Dartmoor',
      extra: ['John Clayton', 'The gent gave his name when he got out at Waterloo. Seemed keen I should remember it.']
    },
    {
      room: 'moor',
      goal: 'Work out why the hound chased Selden.',
      intro: 'Weeks later Watson tracks you to your stone hut. A scream from the rocks cuts your reunion short.',
      items: [
        ['fabric', 'Torn tweed', 'A familiar check. The tailor’s label bears Sir Henry’s name. The man wearing it has the face of a wanted convict.'],
        ['footprint', 'Paw marks', 'The prints follow every turn the runner made, even round a high rock where no animal could keep him in sight.']
      ],
      gate: 'both',
      exit: 'Return to Baskerville Hall',
    },
    {
      room: 'hall',
      goal: 'Put a name to the face above the fire.',
      intro: 'At supper you keep seeing the look on Stapleton’s face when he recognised Selden. Then you glance up.',
      items: [
        ['portrait', 'Hugo Baskerville', 'A wide hat and a tumble of curls draw the eye. Below them, a narrow jaw and thin lips seem strangely familiar.'],
        ['candle', 'Supper candle', 'Lift the candle. The shadow of your hand moves across the canvas, blotting out one detail at a time.']
      ],
      gate: 'both',
      exit: 'Visit Laura Lyons in Coombe Tracey',
      extra: ['Dr Watson', 'Give the gentleman a straw hat and a butterfly net and I might place him.']
    },
    {
      room: 'office',
      goal: 'Find what binds Laura to her promise.',
      intro: 'A possible heir needs a way to draw Sir Charles out. Two initials on a burnt letter bring you to a typist.',
      items: [
        ['letter', 'Charred fragment', 'Ten o’clock, the gate, and the initials L.L. The writer asked Sir Charles to burn the letter. He nearly succeeded.'],
        ['notebook', 'School records', 'The Yorkshire schoolmaster and his wife moved to Devon. Here he calls himself Stapleton and introduces her as his sister.']
      ],
      gate: 'both',
      exit: 'Open your file at Laura’s desk',
      extra: ['Dr Watson', 'She admitted writing the invitation when I came alone. At the mention of her divorce she shut up like a clam.']
    },
    {
      room: 'office',
      goal: 'Learn who sent Sir Charles to the gate.',
      intro: 'Laura wants proof of a marriage. You brought it with you, tucked between the pages of a railway guide.',
      items: [
        ['photo', 'Wedding portrait', 'Laura recognises the groom before you can turn the photograph over. His bride is the woman she knows as Miss Stapleton.'],
        ['letter', 'Letters from Yorkshire', 'Three witnesses identify the couple. Laura’s hand shakes as she reaches the last signature.']
      ],
      gate: 'first',
      exit: 'Join Lestrade outside Merripit House'
    },
    {
      room: 'garden',
      goal: 'Keep Sir Henry’s route home in sight.',
      intro: 'Laura’s story puts Stapleton behind the first death. Tonight Sir Henry is dining at his house.',
      items: [
        ['stone', 'Lookout rock', 'From here you could see the whole garden a minute ago. Now only the higher ground towards the Hall stays clear.'],
        ['footprint', 'Garden path', 'One line of prints goes up to the house. Steep banks on either side leave little choice for the walk back.']
      ],
      gate: 'first',
      exit: 'Follow Sir Henry onto the moor',
      extra: ['Inspector Lestrade', 'I had a fine view of that shed till the fog took it. Just heard somebody turn a key.']
    },
    {
      room: 'moor',
      goal: 'Get between Sir Henry and the hound.',
      intro: 'Sir Henry hurries past. Two fiery points rise from the fog behind him. You fire as one with Watson.',
      items: [
        ['dog', 'Blazing jaws', 'The light bobs and falls with each stride of a huge black dog. It limps once, then gathers speed.'],
        ['pistol', 'Service revolver', 'Your first shot drew a cry of pain. There are rounds left in the cylinder, and the distance is closing fast.']
      ],
      gate: 'both',
      exit: 'Escort Sir Henry back to the Hall',
      extra: ['Dr Watson', 'Leave the man to Lestrade, Holmes. Look how fast that brute is gaining!']
    }
  ],
  perpetrator: [
    {
      room: 'hall',
      goal: 'Agree on a family story with Beryl.',
      intro: 'You were born a Baskerville. In Devon you intend to pass for Jack Stapleton, a bachelor who collects butterflies.',
      items: [
        ['letter', 'Dinner invitation', 'Sir Charles expects both Stapletons. The servants already know that you and Beryl have taken the house for a year.'],
        ['case', 'Specimen case', 'Two luggage labels, one family name. The old labels underneath bear the name you used when you married Beryl.']
      ],
      gate: 'first',
      exit: 'Call on Laura in Coombe Tracey'
    },
    {
      room: 'office',
      goal: 'Choose a rendezvous Sir Charles will keep.',
      intro: 'Beryl refuses to help lure the old man out. Laura Lyons, who thinks you can marry her, needs a favour from him.',
      items: [
        ['map', 'Estate plan', 'A white gate opens straight into the yew alley. Sir Charles can walk the whole way there without leaving his grounds.'],
        ['letter', 'Travel plans', 'Sir Charles leaves for London in the morning. This evening will be his last stroll before bed.']
      ],
      gate: 'both',
      exit: 'Catch Laura before she leaves'
    },
    {
      room: 'office',
      goal: 'Keep Laura home and the appointment intact.',
      intro: 'The messenger has gone. Laura is pinning up her hair for the walk to the Hall.',
      items: [
        ['letter', 'Solicitor’s bill', 'The sum underlined twice is the fee for bringing divorce proceedings. It’s the only reason she needs Sir Charles tonight.'],
        ['clock', 'Office clock', 'There’s time for one conversation before Laura must set out. A second message might arrive just as Sir Charles leaves.']
      ],
      gate: 'first',
      exit: 'Trace the new heir to London'
    },
    {
      room: 'chamber',
      goal: 'Secure the new heir’s scent for the hound.',
      intro: 'Sir Charles is dead. News of an heir from Canada takes you to London, where a parcel arrives from Henry’s hotel.',
      items: [
        ['boot', 'Brown boot', 'A clean insole, a hard uncreased ankle. Even the laces sit exactly as the shop assistant left them.'],
        ['box', 'Boot box', 'A London receipt dated yesterday lies in the tissue. Both boots were bought here after the Atlantic crossing.']
      ],
      gate: 'both',
      exit: 'Trail Sir Henry down Regent Street',
      extra: ['Hotel porter', 'There’s an old black pair by his door if these don’t suit. Worn near through at the heel.']
    },
    {
      room: 'street',
      goal: 'End the pursuit without giving your real name.',
      intro: 'The old boot is safe. From a hired cab you follow Sir Henry until a man in the crowd fixes you with a stare.',
      items: [
        ['window', 'Cab window', 'In the glass you see Holmes glance from your beard to the number on the cab. The driver is sure to be questioned.'],
        ['ticket', 'Railway ticket', 'A return from Waterloo. There’s time to catch the next train if you go straight to the station.']
      ],
      gate: 'first',
      exit: 'Return to Grimpen Mire'
    },
    {
      room: 'moor',
      goal: 'Give Watson a naturalist’s explanation.',
      intro: 'You beat Sir Henry back to Devon. Holmes has sent a doctor with him, and the doctor has excellent hearing.',
      items: [
        ['book', 'Field guide', 'An old plate shows a striped marsh bird among the reeds. Its call carries for miles, a deep boom like wind in a bottle.'],
        ['flower', 'Bog flowers', 'Their roots grow in the same wet reed beds the bird favours. A plausible habitat, even if the species is rare here.']
      ],
      gate: 'first',
      exit: 'Pay a call at Baskerville Hall'
    },
    {
      room: 'hall',
      goal: 'Buy time without betraying your marriage.',
      intro: 'Sir Henry’s attentions to Beryl end in a public quarrel. You arrive at the Hall with an apology to make.',
      items: [
        ['portrait', 'Family portraits', 'Every generation of the house looks down at you. A quarrel about birth or property might invite a closer look.'],
        ['hat', 'Your straw hat', 'A split brim where you gripped it in a rage. A protective brother might feel the loss of a sister rather keenly.']
      ],
      gate: 'first',
      exit: 'Follow the cry to the rocky hollow'
    },
    {
      room: 'moor',
      goal: 'Explain your alarm to the man from London.',
      intro: 'The hound gives tongue in the dark. You reach the hollow expecting one familiar face and find another.',
      items: [
        ['fabric', 'Borrowed suit', 'Sir Henry wore this check to the Hall. Anyone expecting him tonight might take the man in the hollow for a dinner guest.'],
        ['stone', 'Granite ledge', 'The lip of the hollow rises above your head. Even in broad daylight you couldn’t see this spot from Merripit.']
      ],
      gate: 'both',
      exit: 'Host Sir Henry at Merripit House',
      extra: ['Dr Watson', 'We made the very same mistake when we saw the suit. It’s Selden, poor devil.']
    },
    {
      room: 'hall',
      goal: 'See Sir Henry off alone along the path.',
      intro: 'Holmes is meant to be on his way to London. For once, Sir Henry has come to supper without his escort.',
      items: [
        ['window', 'Dining room window', 'The last clear strip of path still runs towards the Hall. Behind the yard wall the hound scratches at the boards.'],
        ['key', 'Upstairs key', 'Beryl tried to warn Henry once already. The boards overhead creak as she paces her locked room.']
      ],
      gate: 'first',
      exit: 'Flee into Grimpen Mire',
      extra: ['The manservant', 'Your guest sent the carriage away, sir. He insists on walking.']
    },
    {
      room: 'moor',
      goal: 'Reach the old mine alive.',
      intro: 'Shots on the path. Holmes has beaten you to the heir. Your last hope is the island at the heart of the mire.',
      items: [
        ['stone', 'Flat stone', 'Your feet are steady here. In front of you the grass looks solid until a bubble opens in the middle of it.'],
        ['map', 'Route to the mine', 'Beryl drew a zigzag through the reeds. Every bend has a marker, but the fog hides the next one.']
      ],
      gate: 'both',
      exit: 'Cross to the island refuge'
    }
  ]
};

const moonstone = {
  detective: [
    {
      room: 'hall',
      goal: 'Test Seegrave’s account of the smear.',
      intro: 'Scotland Yard sends you to Yorkshire for a missing diamond. The local superintendent has eyes only for the maids.',
      items: [
        ['key', 'Sitting room lock', 'A soft smudge just below the keyhole interrupts a painted vine. The surface is hard now. When did it set?'],
        ['bell', 'Servants’ bell', 'The morning alarm brought the whole staff running. The room had stood quiet for hours before then.']
      ],
      gate: 'first',
      exit: 'Question Penelope in the sitting room',
      extra: ['Franklin Blake', 'Rachel and I painted that door together. I can tell you exactly what went into the colours.']
    },
    {
      room: 'chamber',
      goal: 'Fix the last moment the paint was intact.',
      intro: 'Blake’s paint dries in hours. If the alarm came too late, the last person through here at night may hold the key.',
      items: [
        ['clock', 'Striking clock', 'The little clock carries clearly to the door. Anyone standing by the handle could fix the hour without turning round.'],
        ['flower', 'Painted flower', 'The last flower on the vine sits directly under the knob. A girl who helped mix that colour would know it anywhere.']
      ],
      gate: 'first',
      exit: 'Consult the house steward',
      extra: ['Gabriel Betteredge', 'My daughter spent half the evening admiring that door. The other half she spent admiring her dress.']
    },
    {
      room: 'office',
      goal: 'Plan a search the household will accept.',
      intro: 'Penelope’s dress is clean. Before the household sends its washing out you need a look at everyone else’s.',
      items: [
        ['glass', 'Pocket lens', 'In the smear you saw tiny parallel lines where a fold of loose cloth dragged past. A long nightgown would hang just right.'],
        ['book', 'Linen register', 'Servants on one page, family and visitors on the next. Seegrave has put a tick beside every name on the first page.']
      ],
      gate: 'both',
      exit: 'Follow Rosanna’s trail to the coast',
      extra: ['Penelope', 'They tipped my whole box out on the floor. Did they do that for any of the fine gentlemen?']
    },
    {
      room: 'water',
      goal: 'Trace a housemaid’s errand by the sea.',
      intro: 'Rachel refuses the search. A housemaid called Rosanna has gone to a fishing village by the Shivering Sand.',
      items: [
        ['case', 'Fisherman’s tin', 'Mrs Yolland sold Rosanna a case like this. The lid fits tight enough to keep a shirt dry below the tide line.'],
        ['rope', 'Mooring line', 'The fishermen fasten their gear to rocks above the quicksand. A length of chain could do the same for a heavy case.']
      ],
      gate: 'first',
      exit: 'Answer Blake’s summons to London'
    },
    {
      room: 'hall',
      goal: 'Account for Rachel’s refusal to speak.',
      intro: 'A year passes. You’ve traded Scotland Yard for a rose garden when Franklin Blake writes with news of the tin.',
      items: [
        ['fabric', 'Stained nightgown', 'A streak of paint lies at the height of the lock. Stitched inside the collar is the name of Rachel’s beloved cousin.'],
        ['letter', 'Blake’s letter', 'Rachel recognised Blake the night she saw him take the jewel. She let suspicion fall on herself all the same.']
      ],
      gate: 'both',
      exit: 'Review the experiment with Blake'
    },
    {
      room: 'office',
      goal: 'Find the next person in the chain.',
      intro: 'Blake cannot recall taking the diamond. A physician has found a way to repeat part of that night.',
      items: [
        ['notebook', 'Experiment journal', 'Under the sleeping draught Blake worried aloud about getting the stone out of danger. The bank was on his mind.'],
        ['map', 'Guest room plan', 'A private door connects Blake’s bedroom to Godfrey Ablewhite’s. The banker’s son was only a few steps away.']
      ],
      gate: 'both',
      exit: 'Meet the boy from the bank'
    },
    {
      room: 'office',
      goal: 'Learn what the bank watchers missed.',
      intro: 'Your suspect’s name is sealed in an envelope. A lawyer’s errand boy arrives with news of the London moneylender.',
      items: [
        ['notebook', 'Watchers’ reports', 'Three witnesses saw Luker pass through the crowd. Each followed a different customer. None mentions seeing a parcel change hands.'],
        ['clock', 'Mantel clock', 'Five minutes before closing yesterday the bank was packed. A boy at elbow height would have had a singular view.']
      ],
      gate: 'first',
      exit: 'Trace the sailor’s route with the boy',
      extra: ['Franklin Blake', 'I thought the sailor was watching us. I never thought to look at his hands.']
    },
    {
      room: 'office',
      goal: 'Decide what the mechanic wanted.',
      intro: 'Gooseberry followed the sailor from the bank to a riverside inn. Someone else followed him too.',
      items: [
        ['map', 'Shore Lane', 'The boy traces the mechanic’s route. He passed the public bar twice, crossed the road and stopped opposite the upper storey.'],
        ['notebook', 'Room number', 'The barmaid called out “Ten” and the mechanic vanished upstairs. When he came down, the landlord had him by the collar.']
      ],
      gate: 'first',
      exit: 'Take a cab to the Wheel of Fortune'
    },
    {
      room: 'hall',
      goal: 'Find another way into room ten.',
      intro: 'Gooseberry guides your cab to Shore Lane. The landlord has spent the morning hammering on a door upstairs.',
      items: [
        ['window', 'Upper window', 'Across the lane you can see how the garrets meet under one long roof. The mechanic made a study of that roof last night.'],
        ['key', 'Spare room key', 'The key turns perfectly. The bolt that holds the door shut slides by hand from inside.']
      ],
      gate: 'first',
      exit: 'Climb the stairs to room ten',
      extra: ['Gooseberry', 'That’s the very window he watched, sir. Right under the slates.']
    },
    {
      room: 'chamber',
      goal: 'Identify the man who collected the stone.',
      intro: 'The carpenter opens the door. Under a white pillow lies the sailor, fully dressed and quite still.',
      items: [
        ['glass', 'Pocket lens', 'A pale line of skin runs under the hair, and a little gum has dried at the edge of the beard.'],
        ['box', 'Empty jewel box', 'The bank wrapper names Luker as depositor. His customer’s name appears nowhere. Blake has your own guess in his pocket.']
      ],
      gate: 'both',
      exit: 'Take your evidence to Luker',
      extra: ['Franklin Blake', 'Your letter is here, Sergeant. Still sealed, just as you asked.']
    }
  ],
  perpetrator: [
    {
      room: 'garden',
      goal: 'Find a way to save your reputation.',
      intro: 'You arrive at Rachel’s birthday party with a spotless public name and a dreadful hole in a young man’s accounts.',
      items: [
        ['notebook', 'Trust accounts', 'The young man expects £300 on Saturday. The £20,000 that should earn it is gone. Asking him for time would invite an audit.'],
        ['letter', 'Father’s reply', 'Underlined twice in your father’s hand, “Not a farthing.” A wealthy marriage might still save you.']
      ],
      gate: 'first',
      exit: 'Retire to the guest rooms',
      extra: ['Rachel Verinder', 'If you have something to ask me, Godfrey, we can walk a little way down the garden.']
    },
    {
      room: 'chamber',
      goal: 'Discover what woke Blake in the night.',
      intro: 'Rachel refused you. Now, long after dinner, a light moves behind the door that joins your room to Blake’s.',
      items: [
        ['candle', 'Moving flame', 'The flame lurches as Blake staggers towards the passage. His eyes are open, but he hasn’t seen you.'],
        ['bottle', 'Doctor’s phial', 'Dr Candy’s little joke should have put Blake to sleep. The doctor himself rode off into the storm hours ago.']
      ],
      gate: 'first',
      exit: 'Follow Blake to Rachel’s door'
    },
    {
      room: 'hall',
      goal: 'Keep your part in the night’s events a secret.',
      intro: 'Through a crack in the sitting room door you see Blake lift the diamond. Then you catch a movement beyond him.',
      items: [
        ['jewel', 'Yellow glint', 'The stone catches the candlelight. The same light falls full on Blake’s face, leaving you in the shadow of the door.'],
        ['fabric', 'White nightdress', 'Across the room Rachel stands watching in her nightdress. Half a step forward would put you in her line of sight.']
      ],
      gate: 'both',
      exit: 'Answer Blake through the side door'
    },
    {
      room: 'chamber',
      goal: 'Weigh the risk of keeping the diamond.',
      intro: 'You beat Blake back to the guest rooms by seconds. He reaches through the doorway and opens your hand.',
      items: [
        ['jewel', 'Moonstone', 'The diamond is yours to hold. Rachel saw it leave her drawer, but only Blake knows where it came to rest.'],
        ['cup', 'Empty glass', 'The last trace of Dr Candy’s draught clings to the bottom. Blake is already slipping back to sleep.']
      ],
      gate: 'first',
      exit: 'Seek a loan in Lambeth'
    },
    {
      room: 'office',
      goal: 'Keep Luker at the negotiating table.',
      intro: 'Blake remembers nothing and Rachel says nothing. In London you place the diamond before a man who lends on jewels.',
      items: [
        ['glass', 'Jeweller’s lens', 'Luker has weighed the stone and found the flaw. He’s satisfied about the gem. It’s your right to sell it that troubles him.'],
        ['bell', 'Counter bell', 'One tap brings his servant to see you out. You have time for one account of the night in Yorkshire.']
      ],
      gate: 'first',
      exit: 'Hear Luker’s terms in the parlour'
    },
    {
      room: 'office',
      goal: 'Get £300 in hand before Saturday.',
      intro: 'The truth about Blake wins you an offer. At the price Luker names, you almost prefer ruin.',
      items: [
        ['letter', 'Draft agreement', 'Advance of £2,000. Redemption within one year for £3,000. The space for the date of the first cheque is blank.'],
        ['clock', 'Mantel clock', 'Friday is nearly over. By this time tomorrow your ward will know whether you kept your word.']
      ],
      gate: 'both',
      exit: 'Go back to Rachel in London'
    },
    {
      room: 'hall',
      goal: 'Weigh what Rachel’s promise is worth.',
      intro: 'The interest is paid. Months later Rachel accepts a second proposal, just before you learn the terms of her legacy.',
      items: [
        ['letter', 'Copy of the will', 'Rachel can spend the income during her lifetime. She can neither sell the estate nor give the capital away.'],
        ['book', 'Trust ledger', 'You still owe the full £20,000. Years of household savings would come too late to meet the demand next February.']
      ],
      gate: 'first',
      exit: 'Consult a cutter in Amsterdam'
    },
    {
      room: 'office',
      goal: 'Turn a £5,000 legacy into a way out.',
      intro: 'A surprise bequest brings you to Amsterdam. A jeweller here can make a dozen small fortunes out of one famous gem.',
      items: [
        ['money', 'Legacy cheque', 'Five thousand pounds. Only a quarter of what you owe, but enough to reclaim the stone and pay for a journey.'],
        ['letter', 'Luker’s bond', 'You borrowed £2,000. It takes another £1,000 on top of that to buy the diamond back before the year is out.']
      ],
      gate: 'both',
      exit: 'Return to Lombard Street in disguise',
      extra: ['Diamond cutter', 'The whole stone would be recognised in every shop in Europe. My smaller pieces will find buyers in a week.']
    },
    {
      room: 'hall',
      goal: 'Collect the parcel under Blake’s nose.',
      intro: 'Luker has his money. You wait inside a crowded London bank, a false beard scratching at your collar.',
      items: [
        ['box', 'Sealed parcel', 'Luker has the little box under his arm. His name alone was on the deposit. He’s about to pass within an inch of your sleeve.'],
        ['ticket', 'Steamer ticket', 'Rotterdam, tomorrow morning. Anything sent on to Yorkshire will be a county away when you sail.']
      ],
      gate: 'both',
      exit: 'Find a room by the wharf',
      extra: ['Septimus Luker', 'They’ve eyes for every gentleman in the room. Let’s hope they take less interest in a common sailor.']
    },
    {
      room: 'chamber',
      goal: 'Survive the night with the diamond.',
      intro: 'No passengers can board until dawn. At the Wheel of Fortune a stranger has been turned out of your hired room.',
      items: [
        ['candle', 'Flickering candle', 'The flame bends in a draught from the roof hatch. Something shifts on the slates, though the night outside is still.'],
        ['bell', 'Bar bell', 'Through the floorboards you hear the barmaid ring for service. A crowd of dockers downstairs is settling in for the night.']
      ],
      gate: 'both',
      exit: 'Board the Rotterdam steamer',
      extra: ['The landlord', 'Queer business. That drunk went straight for your room the minute my girl called out the number.']
    }
  ]
};

export default { hound, moonstone };
