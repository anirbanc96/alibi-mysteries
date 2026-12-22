// Scene order follows classics.mjs. The first prop hosts the decision in silent scenes.
export default {
  scandal: {
    detective: [
      {
        room: 'study',
        goal: 'Find out what could ruin a royal wedding',
        intro: 'A carriage rattles away from Baker Street. Your visitor lays a black silk mask on the table.',
        items: [
          ['letter', 'Royal note', 'The seal is a common impression in red wax. Half the stationers in London could reproduce it.'],
          ['portrait', 'Court portrait', 'The same bearded face appears on every coin in Bohemia. A likeness of the man alone would prove very little.']
        ],
        gate: 'first',
        exit: 'Take the king to the map table',
        extra: ['Dr Watson', 'I can imitate a signature tolerably well myself, Holmes. But a camera is another matter.']
      },
      {
        room: 'study',
        goal: 'Find a lead the king’s agents overlooked',
        intro: 'The king has spent a small fortune trying to recover the photograph. He empties his pockets onto your desk.',
        items: [
          ['notebook', 'Search ledger', 'Five searches, every pocket accounted for. The pages on Irene’s callers and daily routine are blank.'],
          ['money', 'Banknotes', 'The entire sum the king offered Irene has come back to him, right down to the last pound.']
        ],
        gate: 'first',
        exit: 'Step out into the mews'
      },
      {
        room: 'street',
        goal: 'Work out where the two carriages will meet',
        intro: 'The stable boys take you for one of their own. At the Lodge a tall lawyer tumbles into a waiting cab.',
        items: [
          ['map', 'Cab routes', 'The cab turns towards Edgware Road. A second carriage takes the same turn. St Monica’s is the only church on that stretch.'],
          ['clock', 'Street clock', 'Twenty minutes to noon. A driver can make the church in time, if he takes a fare straight away.']
        ],
        gate: 'both',
        exit: 'Return to the Lodge at dusk',
        extra: ['A groom', 'Mr Norton comes every day, but I’ve never seen him flag a cab with both hands before.']
      },
      {
        room: 'street',
        goal: 'Get inside the Lodge within sight of Watson',
        intro: 'You trade the groom’s cap for a clerical collar. Watson takes his place across the street with a smoke rocket.',
        items: [
          ['window', 'Front window', 'Behind the lower sash stands a sofa. From there you could signal Watson, if the maid would raise the glass.'],
          ['glove', 'Stained glove', 'A dab of red paint lies in your palm. Pressed to your forehead, it will make a convincing wound.']
        ],
        gate: 'first',
        exit: 'Signal Watson from the sofa',
        extra: ['Dr Watson', 'Raise your hand when there’s a clear way in. I’ll see to the noise.']
      },
      {
        room: 'hall',
        goal: 'Discover what Irene would save from a fire',
        intro: 'Smoke rolls beneath the sofa. Your hired crowd takes up the cry and the whole room springs to life.',
        items: [
          ['bell', 'Bell pulls', 'Irene is moving towards the right pull. Her fingers reach above the cord, well past the place where a hand would ring.'],
          ['portrait', 'Oil painting', 'A delicate fringe of dust seals the frame to the wall on all four sides. Nobody has moved it for months.']
        ],
        gate: 'both',
        exit: 'Rejoin the coachman by the door'
      },
      {
        room: 'hall',
        goal: 'Leave without giving away your disguise',
        intro: 'Irene slips away. The only man between you and the panel is built like a prizefighter.',
        items: [
          ['hat', 'Clerical hat', 'The coachman holds out your hat with a respectful bow. For now he still takes you for a man of the cloth.'],
          ['bell', 'Right bell pull', 'Every time you glance at the cord, the coachman shifts a little nearer to it.']
        ],
        gate: 'both',
        exit: 'Return with the king at eight',
        extra: ['The coachman', 'If you need anything rung for, Reverend, allow me. You’ve done quite enough for one evening.']
      },
      {
        room: 'hall',
        goal: 'Explain the promise Irene left behind',
        intro: 'Morning at Briony Lodge. A housekeeper opens the door to you by name. The sitting room stands empty.',
        items: [
          ['letter', 'Farewell letter', 'The writer pledges to use the picture only in her defence. She signs herself Irene Norton. You know the name from a church register.'],
          ['photo', 'New photograph', 'A solitary figure in evening dress. The king’s face is nowhere in the frame.']
        ],
        gate: 'both',
        exit: 'Take the portrait to Baker Street',
        extra: ['The housekeeper', 'Mr and Mrs Norton took the early train. She was quite particular that I should call her Mrs Norton.']
      }
    ],
    perpetrator: [
      {
        room: 'hall',
        goal: 'Reach your wedding with your secret safe',
        intro: 'Godfrey’s cab vanishes round the corner. A stranger is watching the servants’ entrance at Briony Lodge.',
        items: [
          ['clock', 'Hall clock', 'A quarter of an hour remains. A stop to collect the bags or visit the bank would take you past noon.'],
          ['case', 'Travelling case', 'The lining still bears the marks of the king’s last search. The panel by the bell escaped their attention.']
        ],
        gate: 'first',
        exit: 'Join Godfrey at the altar',
        extra: ['Your maid', 'The gentleman outside watched me bring down every last bag, miss.']
      },
      {
        room: 'hall',
        goal: 'Supply the missing signature before noon',
        intro: 'You find Godfrey at the altar of St Monica’s. The clergyman holds up his pen and shakes his head.',
        items: [
          ['book', 'Marriage register', 'Your two names sit above a space for another hand. In the aisle a groom has paused to see what the fuss is about.'],
          ['money', 'Gold sovereign', 'You have enough to thank a stranger for his trouble. No sum could bring a friend here before the clock strikes.']
        ],
        gate: 'first',
        exit: 'Ride home to Serpentine Avenue',
        extra: ['The clergyman', 'Another witness, if you please. The hour is nearly upon us.']
      },
      {
        room: 'street',
        goal: 'Help the injured man and guard the house',
        intro: 'You return from your evening drive a married woman. Two men start fighting over who will open your door.',
        items: [
          ['hat', 'Clergyman’s hat', 'The old man who came to your aid is on the ground beside his hat. Your coachman can carry him a few steps at most.'],
          ['window', 'Sitting-room sash', 'The downstairs sofa is close to the door and in full view. Upstairs your private letters lie open on the desk.']
        ],
        gate: 'both',
        exit: 'Rush into the smoky sitting room',
        extra: ['The coachman', 'I know those two volunteers, ma’am. They were throwing punches a moment ago.']
      },
      {
        room: 'hall',
        goal: 'Find out who staged the fire alarm',
        intro: 'The street cries fire. You reach for the hidden photograph before you catch yourself.',
        items: [
          ['photo', 'Exposed picture', 'The clergyman’s gaze follows the white edge of the photograph every inch of the way. The coachman waits for your orders.'],
          ['ash', 'Rocket ash', 'The smoke comes from a little spent rocket. There is no heat in the carpet and no fire to escape.']
        ],
        gate: 'both',
        exit: 'Hurry up to the dressing room'
      },
      {
        room: 'chamber',
        goal: 'Follow the stranger without being recognised',
        intro: 'The clergyman walks away with a friend. Your old theatrical wardrobe still stands in the corner.',
        items: [
          ['hat', 'Stage cap', 'Pulled low over the brow, this cap once fooled an entire opera house into taking you for a pageboy.'],
          ['window', 'Upper window', 'The pair are walking slowly. Your familiar carriage would rattle across the cobbles just behind them.']
        ],
        gate: 'both',
        exit: 'Hasten back to Godfrey at the Lodge',
        extra: ['Your maid', 'I’ve put your long coat out. Even I never knew you in that one.']
      },
      {
        room: 'hall',
        goal: 'Get the photograph out of Holmes’s reach',
        intro: 'You tell Godfrey where the trail ended. By morning Holmes could be back with a king at his elbow.',
        items: [
          ['ticket', 'Rail timetable', 'The five-fifteen from Charing Cross connects with the boat. You could be well away before the first callers arrive.'],
          ['key', 'Front-door key', 'The key turned twice last night. A single cry for help brought the whole household running to open the door.']
        ],
        gate: 'first',
        exit: 'Go to the panel in the sitting room'
      },
      {
        room: 'hall',
        goal: 'Give the king a reason to call off the chase',
        intro: 'Your bags are by the door. The old photograph travels with you, but you have time to leave something in its place.',
        items: [
          ['letter', 'Unfinished reply', 'One line remains to write. The king wants to know that his future bride will never see the picture.'],
          ['portrait', 'Solo portrait', 'A memento of your last season on the stage. This likeness of you alone can compromise neither marriage.']
        ],
        gate: 'both',
        exit: 'Catch the train at Charing Cross',
        extra: ['Godfrey Norton', 'He can have your word, Irene. The one thing that keeps him to his must come with us.']
      }
    ]
  },
  morgue: {
    detective: [
      {
        room: 'study',
        goal: 'Test the case against the bank clerk',
        intro: 'Your companion brings the evening paper. A familiar name appears beneath the news of two deaths in Paris.',
        items: [
          ['newspaper', 'Evening edition', 'The headline calls it a robbery. The first column lists what went into the house. A police inventory follows on the next page.'],
          ['notebook', 'Banker’s account', 'The banker counted out four thousand francs in two bags. His account ends at the moment Le Bon took delivery.']
        ],
        gate: 'first',
        exit: 'Visit the newspaper office'
      },
      {
        room: 'office',
        goal: 'Separate what the witnesses heard from guesswork',
        intro: 'With every franc accounted for, you turn to the cries on the stairs. The editor lays out the original reports.',
        items: [
          ['notebook', 'Witness statements', 'The reporter puts the French cries in quotation marks. The shrill voice gets six descriptions and no quotations.'],
          ['map', 'Map of Europe', 'Each witness places the second speaker in a country whose language he has never learned.']
        ],
        gate: 'first',
        exit: 'Climb to the fourth-floor bedroom',
        extra: ['The editor', 'My best shorthand man sat through all six interviews. His trouble was finding a single word they agreed on.']
      },
      {
        room: 'chamber',
        goal: 'Find a way out that seals itself',
        intro: 'The prefect gives you leave to search the room. At your back the lock clicks and the house falls silent.',
        items: [
          ['window', 'Sash by the bed', 'The spring snaps home under its own weight. A line of rust runs across the nail where the two pieces of wood meet.'],
          ['key', 'Bedroom key', 'Still on the inside of the bedroom door. Neither window has a keyhole. The officers tested only the nearer sash by hand.']
        ],
        gate: 'both',
        exit: 'Examine the wall from the alley',
        extra: ['The constable', 'It took two of us to pull at that first window. We could see the same nail in the other one.']
      },
      {
        room: 'street',
        goal: 'Trace a climber’s route to the bedroom',
        intro: 'From the alley the window seems impossibly high. A metal rod runs from the paving to the roof.',
        items: [
          ['window', 'Broad shutter', 'The shutter is three and a half feet wide. Its outer slats bear fresh scratches, and its hinges turn through half a circle.'],
          ['fabric', 'Knotted ribbon', 'A greasy hair ribbon lies at the foot of the lightning rod, five and a half feet to the side of the window.']
        ],
        gate: 'both',
        exit: 'Carry the ribbon back to the study'
      },
      {
        room: 'study',
        goal: 'Match the grip to its owner',
        intro: 'A daring climber, a voice without words. Two small pieces of evidence from the bedroom still need explaining.',
        items: [
          ['notebook', 'Traced handprint', 'One thumb lies far from the sweep of four long fingers. Your own hand covers barely two thirds of the tracing.'],
          ['book', 'Natural history', 'An engraving from Borneo shows a long-armed ape with a broad grip. Its coat matches the tawny hairs recovered from Madame’s hand.']
        ],
        gate: 'both',
        exit: 'Find the shipping paper by the quay'
      },
      {
        room: 'water',
        goal: 'Draw the French witness out of hiding',
        intro: 'A sailor on the quay recognises the knot. The shipping press is taking notices for the evening edition.',
        items: [
          ['newspaper', 'Shipping notices', 'The lost property column circulates in every sailors’ café on the river. Several owners offer money to recover missing cargo.'],
          ['fabric', 'Sailor’s ribbon', 'A sailor from a Maltese vessel tied this knot. The ribbon is worth a sou. His missing animal would be worth a fortune.']
        ],
        gate: 'both',
        exit: 'Receive your visitor in the study',
        extra: ['The printer', 'Give a man his ship’s name and a chance to get his property back. He’ll read to the very last line.']
      },
      {
        room: 'study',
        goal: 'Get the testimony that will free Le Bon',
        intro: 'A weathered man in a sailor’s coat steps inside. His Parisian accent is unmistakable.',
        items: [
          ['cane', 'Oak cudgel', 'The fingers gripping the stick are broad but perfectly ordinary. They could never span the marks on your tracing.'],
          ['newspaper', 'Arrest notice', 'Le Bon remains in custody. A witness who saw the room from outside could account for the French cries and clear the clerk.']
        ],
        gate: 'first',
        exit: 'Take the account to the prefect',
        extra: ['Your companion', 'He went pale at the name of the street, Dupin. He knows what happened in that room.']
      }
    ],
    perpetrator: [
      {
        room: 'chamber',
        goal: 'Pick up the trail of your escaped orangutan',
        intro: 'Back from a night ashore, you find the closet open. A great tawny shape sits at your shaving mirror.',
        items: [
          ['footprint', 'Soapy print', 'Wet lather marks the sill above the street. A second pale print shines on the cobbles in the direction of the city.'],
          ['glass', 'Shaving mirror', 'A streak of foam crosses the glass at the height of your chin. The animal has watched your morning ritual. The razor is missing.']
        ],
        gate: 'both',
        exit: 'Follow the animal into the alley'
      },
      {
        room: 'street',
        goal: 'Find a vantage point at the fourth floor',
        intro: 'A light burns high above the Rue Morgue. Your animal shins up the wall and disappears through a window.',
        items: [
          ['window', 'Lighted window', 'A shutter rocks back against the wall. Beside it a lightning rod climbs straight up from the alley, as good as a mast.'],
          ['lantern', 'Street lantern', 'By its light you see the bolt through a gap in the front door. The scream comes from this side of the alley.']
        ],
        gate: 'both',
        exit: 'Look through the fourth-floor window'
      },
      {
        room: 'street',
        goal: 'Get clear of the window before the ape returns',
        intro: 'Clinging to the lightning rod, you see the ape imitate a barber. A cry breaks from your throat.',
        items: [
          ['window', 'Open casement', 'The animal turns at your cry. Its only way out is the very shutter you would have to grab to cross the gap.'],
          ['boot', 'Slipping boot', 'The toe of your boot skids down the rod. There is a clear drop to the alley and no ledge to step onto.']
        ],
        gate: 'both',
        exit: 'Seek news at the dockside café'
      },
      {
        room: 'water',
        goal: 'Find out who recognised your ship',
        intro: 'Your hair ribbon is gone. At the quay a man leaves a folded paper beside his coffee and walks away.',
        items: [
          ['newspaper', 'Found notice', 'A large Bornean ape has been removed from a distant park. The finder gives a private address in the Faubourg Saint-Germain.'],
          ['rope', 'Mooring knot', 'A familiar twist in the rope catches your eye. You tied your missing ribbon the same way, as every sailor in the Maltese fleet does.']
        ],
        gate: 'both',
        exit: 'Enter the finder’s study',
        extra: ['The waiter', 'The police have their bank clerk. Poor fellow, I’ve never known him to miss his coffee here.']
      },
      {
        room: 'study',
        goal: 'Check whether Dupin really has your animal',
        intro: 'Dupin welcomes you with an easy smile. The other man in the room has yet to turn a page.',
        items: [
          ['cup', 'Porcelain cup', 'A fragile cup balances at the edge of the table. Your four-year-old ape would have had it on the floor in a moment.'],
          ['window', 'Open window', 'No bars, no fastening and no sound from the yard. Anyone keeping an ape here would take more care.']
        ],
        gate: 'first',
        exit: 'Join Dupin at the writing table',
        extra: ['Dupin’s companion', 'Close the door behind you, if you please. Our conversation should stay in this room.']
      },
      {
        room: 'study',
        goal: 'Discover what Dupin expects in return',
        intro: 'Dupin mentions a stable in the Rue Dubourg. Instead of giving directions he takes a seat at his desk.',
        items: [
          ['newspaper', 'Folded notice', 'The finder asks to be repaid his expenses. There is no figure beside the request.'],
          ['money', 'Your purse', 'You can cover a stable bill and a modest reward. The animal itself is worth more than a year’s pay.']
        ],
        gate: 'first',
        exit: 'Move to the drawing by the lamp'
      },
      {
        room: 'study',
        goal: 'Account for your voice without taking the blame',
        intro: 'The key turns. Dupin speaks of the dead women, then pushes a drawing across the table towards you.',
        items: [
          ['notebook', 'Finger marks', 'You spread your hand on the paper. Two marks are still beyond your reach. Dupin already knows whose grip this was.'],
          ['map', 'Sketch of the alley', 'A pencil line runs from the rod over the bed. Anyone standing there could see into the room, and a cry would carry to the stairs.']
        ],
        gate: 'both',
        exit: 'Walk out into the Paris night',
        extra: ['Dupin’s companion', 'Le Bon will spend another night staring at a cell wall. If you saw something, speak.']
      }
    ]
  },
  styles: {
    detective: [
      {
        room: 'chamber',
        goal: 'Learn why Emily ordered a midsummer fire',
        intro: 'Hastings brings you to Styles before breakfast. The air in the dead woman’s bedroom is almost too hot to breathe.',
        items: [
          ['ash', 'Grate ashes', 'A curl of heavy paper survives beneath the cinders. Beside the last letters of “testament” you make out a dotted line for a name.'],
          ['candle', 'Mantel ornaments', 'You set both candlesticks straight, each the same distance from the vase of paper firelighters. There. Perfect.']
        ],
        gate: 'both',
        exit: 'Follow Dorcas to the boudoir',
        extra: ['Captain Hastings', 'I saw the gardeners coming out of the house yesterday. Funny place to find them in this weather.']
      },
      {
        room: 'office',
        goal: 'Establish whom Dorcas heard quarrelling',
        intro: 'A will made and burned in one afternoon. Dorcas shows you where she heard her mistress raise her voice.',
        items: [
          ['clock', 'Mantel clock', 'At four Dorcas heard an angry voice through a closed door. At five she saw a paper in Emily’s hand. A full hour separates them.'],
          ['cup', 'Tea tray', 'Set the tray down here and you can hear Dorcas through the door when she raises her voice. Her quieter replies disappear entirely.']
        ],
        gate: 'first',
        exit: 'Return to Emily’s room'
      },
      {
        room: 'chamber',
        goal: 'Keep the missing paper within reach',
        intro: 'You left Emily’s private papers under lock and key. Now the lid of the dispatch case stands open.',
        items: [
          ['case', 'Dispatch case', 'A blade has twisted the lock. With so little time, the thief may have hidden the paper close by to collect later.'],
          ['clock', 'Bedside clock', 'Five minutes since Annie left the stairs. Every visitor to the bedroom must pass at least one busy doorway.']
        ],
        gate: 'both',
        exit: 'Attend the village inquest',
        extra: ['Annie', 'I’m back on the landing after lunch, sir. I could tell you who comes up if that would help.']
      },
      {
        room: 'office',
        goal: 'Check the date on Evelyn’s letter',
        intro: 'While the servants watch the stairs, Evelyn Howard gives evidence. She produces a friendly letter from Emily.',
        items: [
          ['letter', 'Emily’s letter', 'The first stroke of the 17 sits awkwardly close to the 7. Further down the page every word has room to breathe.'],
          ['notebook', 'Household dates', 'Evelyn left after a quarrel on July 6. Emily’s opening line speaks of the pain of yesterday’s parting.']
        ],
        gate: 'both',
        exit: 'Find Inspector Japp at Styles'
      },
      {
        room: 'hall',
        goal: 'Work out why Alfred welcomes an arrest',
        intro: 'The inquest ends. Japp follows the widower home with a warrant in his pocket and a chemist’s evidence in hand.',
        items: [
          ['map', 'Farm road', 'Two and a half miles separate the chemist from Abbey Farm. Five witnesses place Alfred near the farm at the very time of the sale.'],
          ['notebook', 'Court notes', 'A jury hearing only the chemist and those five witnesses would clear Alfred. He seems anxious to save his witnesses for that day.']
        ],
        gate: 'both',
        exit: 'Walk back to Leastways Cottage',
        extra: ['Alfred Inglethorp', 'I have my reasons for keeping silent, monsieur. I shall explain them in my own good time.']
      },
      {
        room: 'office',
        goal: 'Find the person who could have played Alfred',
        intro: 'Japp leaves empty-handed. At the cottage you ask Hastings to compare two faces and a pair of signatures.',
        items: [
          ['photo', 'Family photograph', 'Evelyn and Alfred stand shoulder to shoulder. Cover the beard and the resemblance between the cousins is extraordinary.'],
          ['book', 'Chemist’s register', 'The name reads Alfred Inglethorp, but the letters curl like John’s. Someone with a talent for copying could implicate both men.']
        ],
        gate: 'both',
        exit: 'Join Hastings in London for the trial'
      },
      {
        room: 'study',
        goal: 'Recover the detail you missed on the second visit',
        intro: 'John’s trial is almost over. At your London lodgings Hastings recalls a curious moment in Emily’s bedroom.',
        items: [
          ['notebook', 'First visit', 'You drew the mantel after setting it straight. Two candles, one vase, every interval exactly equal. The dispatch case was still locked.'],
          ['candle', 'Pair of candles', 'Hastings copies the arrangement he saw after the theft. One candlestick stands a finger’s width from the vase.']
        ],
        gate: 'both',
        exit: 'Race back to Emily’s bedroom'
      },
      {
        room: 'chamber',
        goal: 'Find what disturbed the mantel',
        intro: 'The bedroom is exactly as you left it. From the doorway you can see the two candlesticks flanking a small vase.',
        items: [
          ['candle', 'Paper firelighters', 'Behind the candle a twist of paper shows a stroke of ink. The next twist bears the other half of the same stroke.'],
          ['case', 'Broken case', 'The lock is still bent. The thief stood an arm’s length from the mantel, with no fire burning and footsteps on the stairs.']
        ],
        gate: 'both',
        exit: 'Confront the family downstairs',
        extra: ['Captain Hastings', 'There’s writing inside those little rolls, Poirot. All in the same shade of ink.']
      }
    ],
    perpetrator: [
      {
        room: 'garden',
        goal: 'Keep your alliance with Evelyn a secret',
        intro: 'The front gate slams behind Evelyn Howard. Hastings joins you on the lawn as her cab pulls away.',
        items: [
          ['glove', 'Evelyn’s glove', 'She dropped this in the middle of her tirade against you. To the watching household, the two of you are sworn enemies.'],
          ['window', 'Open windows', 'Voices from the lawn carry straight into the breakfast room. Every word of your reply will reach your wife’s family.']
        ],
        gate: 'first',
        exit: 'Take the road towards Abbey Farm',
        extra: ['John Cavendish', 'Whatever else one can say of Evie, she leaves you in no doubt about her feelings.']
      },
      {
        room: 'moor',
        goal: 'Make certain someone can place you at six',
        intro: 'Monday evening. Your double is due at the chemist’s. Mrs Raikes pauses at the fork in the road.',
        items: [
          ['map', 'Parish map', 'The main road leads to Abbey Farm, miles from the village shop. A footpath runs back through empty woods.'],
          ['footprint', 'Fresh tracks', 'Boot marks overlap on the farm road. The mill hands are walking home just as the church clock begins to strike.']
        ],
        gate: 'both',
        exit: 'Return to your desk next morning',
        extra: ['Mrs Raikes', 'Walk a little way with me, Mr Inglethorp. Half the village seems to be taking this road tonight.']
      },
      {
        room: 'office',
        goal: 'Keep Emily from reading the unfinished page',
        intro: 'Your witnesses are in place, but Emily has missed her medicine. A letter to Evelyn lies wet on the blotter.',
        items: [
          ['letter', 'Wet page', 'The ink would smear if you folded the page. Evelyn’s name and your plans for a future together stand out plainly.'],
          ['key', 'Desk key', 'The desk closes with one turn. Emily has already put her hand on the door.']
        ],
        gate: 'first',
        exit: 'Search Emily’s room at daybreak'
      },
      {
        room: 'chamber',
        goal: 'Find a place for the letter before the door opens',
        intro: 'Emily dies in the night. Your missing letter turns up among her private papers just as voices rise on the stairs.',
        items: [
          ['letter', 'Recovered letter', 'The page bears your own hand. The solicitor knows the contents of the case and has ordered even the wastepaper kept.'],
          ['candle', 'Paper spills', 'A vase beside the candle holds a dozen twists of old writing paper. From the doorway they look exactly alike.']
        ],
        gate: 'both',
        exit: 'Take the stand at the inquest'
      },
      {
        room: 'office',
        goal: 'Save your witnesses for the jury',
        intro: 'The letter stays behind at Styles. At the inquest the chemist points straight at your black beard.',
        items: [
          ['book', 'Inquest record', 'The clerk writes down every answer. A false account here will clash with the five people you intend to call at trial.'],
          ['map', 'Village plan', 'The road to Abbey Farm would clear you immediately. Mentioning it now would cost you the chance of a public acquittal.']
        ],
        gate: 'first',
        exit: 'Face Japp in the drawing room',
        extra: ['The chemist', 'I’d swear to that beard anywhere, sir. And the walk, too.']
      },
      {
        room: 'hall',
        goal: 'Give Japp a reason for your silence',
        intro: 'Just as Japp reaches for the warrant, Poirot names all five witnesses. Every eye turns to you.',
        items: [
          ['portrait', 'Emily’s portrait', 'A black mourning ribbon hangs from the frame. Rumours of another woman would look particularly cruel so soon after Emily’s death.'],
          ['notebook', 'Japp’s list', 'Mrs Raikes heads the list. Evelyn’s gossip has already linked your name with hers throughout the village.']
        ],
        gate: 'first',
        exit: 'Check the stairs in the west wing',
        extra: ['Evelyn Howard', 'That poor woman scarcely cold, and her husband’s name on every tongue in the village!']
      },
      {
        room: 'hall',
        goal: 'Keep attention away from the bedroom mantel',
        intro: 'Poirot has spread word of the broken lock. Even the maid polishing the banister looks up as you approach.',
        items: [
          ['case', 'Packed case', 'Your luggage stands ready. There is still no word of a discovery in Emily’s room. The front door is clear.'],
          ['bell', 'Servants’ bell', 'Every ring brings another pair of eyes to the stairs. Evelyn has no idea what you left upstairs.']
        ],
        gate: 'both',
        exit: 'Attend John’s trial in London',
        extra: ['Annie', 'If you need anything from upstairs, sir, I have orders to fetch it myself.']
      },
      {
        room: 'hall',
        goal: 'Keep up the quarrel until the verdict',
        intro: 'At the Old Bailey the jury prepares to retire. For the first time in weeks Evelyn starts towards you.',
        items: [
          ['hat', 'Evelyn’s hat', 'The familiar brim dips in greeting. She has forgotten for an instant how bitterly she denounced you in public.'],
          ['notebook', 'Hastings’s notes', 'The captain has stopped writing. His eyes follow Evelyn across the aisle and settle on your face.']
        ],
        gate: 'both',
        exit: 'Wait for the jury in the corridor'
      }
    ]
  }
}
