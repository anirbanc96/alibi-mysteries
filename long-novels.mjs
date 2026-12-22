// Insert numbers refer to the unexpanded editions in hound.mjs.
function location(room, goal, intro, first, second, exit, extra) {
  return { room, goal, intro, items:[first, second], gate:'both', exit, ...(extra ? {extra} : {}) }
}
function beat(n, place, title, text, speaker, line, choices, clue, world, ask, alt) {
  return [n, {place, title, text, speaker, line, choices, clue, world, ask, ...(alt ? {alt} : {})}]
}
function exchange(question, answer, choice, result) {
  return {ask:[question,answer], ...(choice ? {alt:[choice,result]} : {})}
}

const holmes = {
  opening: [
    ['study','Baker Street · Last night','','Narrator','A visitor waited nearly an hour for Sherlock Holmes. When he left, he forgot a stout walking stick with a handsome silver band.','cane'],
    ['study','The breakfast table','Sherlock Holmes','Sherlock Holmes','Have a go at our caller, Watson. There’s a remarkably good view of you examining his stick in the side of my coffee pot.','cup'],
    ['study','The silver band','Dr Watson','Dr Watson','James Mortimer, a doctor. From his friends at the C.C.H. Look how the iron tip has worn away. A country practice, surely?','cane'],
    ['study','A second opinion','Sherlock Holmes','Sherlock Holmes','Charing Cross Hospital, I fancy. And these little tooth marks suggest a companion on his rounds. There goes the very dog outside.','dog'],
    ['study','A knock at the door','Dr Mortimer','Dr Mortimer','My stick! My wife will be delighted. Now, gentlemen, the business that brings me here begins with a rather old piece of paper.','letter'],
    ['moor','The Baskerville legend','','Dr Mortimer','They say a great black beast tore the throat from Hugo Baskerville. Ever since, his family have feared the moor after dark.','dog'],
    ['study','A death in Devon','Dr Mortimer','Dr Mortimer','Sir Charles put that account into my hands himself. Three months ago I knelt beside his body in the yew alley. Here is the report.','newspaper']
  ],
  insert: [
    beat(3, 'Northumberland Hotel', 'One word in ink',
      'You borrow yesterday’s Times. In the leading article you find the little printed words pasted into Sir Henry’s warning. One word on the note is in pen.',
      'Sir Henry', 'If the writer meant to hide his hand, why write the last word out for me?',
      [
        ['“Try finding the word ‘moor’ in an article on trade.”','He reads the column twice. “It’s the one word in the whole message I can’t cut from here.”'],
        ['“That word must be an addition from a second writer.”','“And leave the sentence unfinished for someone else?” The spacing gives no sign of a change of plan.'],
        ['“The writer ran out of time at the end.”','The handwritten word sits between two pasted ones. Whoever did the cutting worked right past it.']
      ],
      'The warning was assembled from a recent London paper to hide the writer’s hand.',
      location('hall','Account for the change from print to pen.','The heir brings out the warning he showed you at breakfast. Watson has kept yesterday’s paper.',
        ['letter','Pasted words','The little scraps sit at odd angles. Between them, in careful block letters, someone has written the word “moor”.'],
        ['newspaper','Leader on trade','The type and spacing match. You can find every common word of the warning in this one column on imports.'],
        'Look over Henry’s luggage',['Dr Watson','It takes a fine pair of scissors to turn out such tiny scraps. Mine would have made a hash of it.']),
      ['How many people knew your hotel?','Mortimer and I settled on it after we met. I hadn’t even written to the Hall.'],
      ['“Read the column aloud. I’ll mark off the words as we go.”','He gets to the bottom and taps the lone word still unmarked. “Well, there’s precious little moor in the tariff debate.”']),
    beat(4, 'Baker Street', 'Cab number 2704',
      'John Clayton grips his hat in both hands. The registry sent him to you. He’s afraid of a complaint and equally afraid of breaking his word to a fare.',
      'John Clayton','The gentleman said he was on detective business. I promised to hold my tongue.',
      [
        ['“What did he volunteer when he paid you off?”','“His own name, sir. He said I’d been driving Sherlock Holmes.” You hear Watson choke on a laugh.'],
        ['“Give me the names of the men you followed.”','“Never spoke to either.” You could supply him with both names yourself.'],
        ['“Which train did he take at Waterloo?”','“I had another fare before he got through the doors.” The trail ends at the kerb.']
      ],
      'The watcher left a name for the driver to pass on deliberately.',
      location('street','Get the driver talking about his fare.','A search for the cut-up newspaper has failed. The cab driver comes straight to your door.',
        ['notebook','Cab register','Clayton picked up a man with a square black beard. The passenger hired his cab for the day but left before noon.'],
        ['money','Half sovereign','You can afford to reward a working man for his trouble. His pay depends on the good opinion of his passengers.'],
        'Plan the journey with Watson'),
      ['Is the Yard pressing you over this?','Seven years on the box, sir, and never a complaint. A black mark would cost me dearly.'],
      ['“My complaint concerns a man trading on my profession. Did he give a name?”','He brightens. “Then you know the gentleman already. Mr Sherlock Holmes, he said.”']),
    beat(5, 'The stone hut', 'An answering light',
      'Watson’s report describes a butler stealing to a disused window at night. A point of light appeared out on the moor. Cartwright has brought fresh bread and your letters.',
      'Cartwright','Am I to watch the man at the window, sir, or the fellow out there in the dark?',
      [
        ['“Neither. Tell me where Watson went after he saw the signal.”','“After the convict, with Sir Henry. Barrymore’s wife is the man’s sister.” A family errand explains the light.'],
        ['“Take a candle and call the fellow in yourself.”','Cartwright looks at the open doorway. A third signal would advertise your hiding place to both parties.'],
        ['“See if that window overlooks the yew alley.”','Watson has drawn the view. There’s open moor for miles between the window and the answering light.']
      ],
      'The Barrymores have been helping Mrs Barrymore’s fugitive brother, Selden.',
      location('moor','Separate a private errand from the hunt.','Your quarters on the moor are cold and dry. A boy with a parcel is the only visitor you expect.',
        ['letter','Watson’s report','Barrymore shields his candle from the room. Mrs Barrymore has been heard sobbing at night. Food is going missing.'],
        ['newspaper','Prison notice','A violent prisoner named Selden has escaped. The search parties think somebody in the district must be feeding him.'],
        'Meet Watson outside the hut'),
      ['Has anyone stopped you with the parcel?','No, sir. I go over the bare hill in the morning. By noon there’s a man with a telescope watching it.']),
    beat(6, 'Baskerville Hall', 'A scrap in the grate',
      'On the way in Watson tells you how the butler repaid Sir Henry for sparing Selden. A scrap survived the fire in Sir Charles’s study. Two initials survived with it.',
      'Dr Watson','Laura Lyons admits she wrote it. But she swears she never came. Do we set the letter aside?',
      [
        ['“What held her back after she’d fixed the time?”','“Somebody else offered to help with her legal expenses.” Watson pauses. “She wouldn’t give me his name.”'],
        ['“Take her at her word and cross the meeting off.”','Watson points to the hour. The old man kept it whether the writer appeared or not.'],
        ['“Could Selden have delivered it for her?”','The post brought it from Coombe Tracey in the morning, long before the convict’s escape.']
      ],
      'Laura broke her appointment after another person promised to help her.',
      location('hall','Find the gap in Laura’s explanation.','The servants are taking supper in. Watson stops you beneath the long row of family portraits.',
        ['notebook','Initials in pencil','Watson copied the surviving lines from Barrymore’s account. L.L. asked to see Sir Charles at ten by the gate.'],
        ['clock','Hall clock','The hour fits Mortimer’s reconstruction. Somebody knew where the baronet would be on that last evening.'],
        'Join the family at supper'),
      ['Did she ever seek money from Sir Charles before?','Yes, with other neighbours helping too. Stapleton took a particular interest in getting her started as a typist.'],
      ['“Ask who saved her the expense of that long walk.”','“A new benefactor. She took pains to leave his name out.” You make a note for the morning.']),
    beat(7, 'Coombe Tracey', 'The vanished school',
      'Before calling on Laura, you show Watson the replies to your inquiries in Yorkshire. A school there closed in disgrace. Its master disappeared with his wife.',
      'Dr Watson','The master had a different name. How did you pick him out of all the failed schoolmasters in England?',
      [
        ['“Follow the woman who went with him.”','Watson holds the school photograph closer. “Good heavens, that’s our Miss Stapleton standing beside her husband.”'],
        ['“A failure in trade is as good as a confession.”','“We’d fill Dartmoor Prison with teachers on that evidence.” He looks for something more particular.'],
        ['“A school in the north must mean this school.”','The directory on your lap lists a dozen others that closed in the same period.']
      ],
      'The two people living as brother and sister at Merripit are husband and wife.',
      location('office','Connect the naturalist with a former life.','You stop at your lodgings in Coombe Tracey for the evidence that might persuade Laura to speak.',
        ['photo','Staff photograph','On the back the photographer has written “Headmaster and wife”. She has the striking dark eyes of the lady at Merripit.'],
        ['letter','Yorkshire replies','The master’s wife came from Central America. Her appearance and history match the woman Stapleton brought to Devon.'],
        'Go to Laura’s typing office'),
      ['How did you know he kept a school?','He volunteered that on our first walk. He made the failure sound like a dreadful piece of bad luck.'],
      ['“Read the replies side by side with your first account of his sister.”','“The same country, the same face, the same man beside her.” Watson lowers the photograph. “His wife!”']),
    beat(9, 'Outside Merripit House', 'A window lit for two',
      'Lestrade has come down by express. Stapleton believes you left for London. Watson volunteers to look through the low dining room window.',
      'Inspector Lestrade','There’s light enough to see the whole table. What do we need to know before we move?',
      [
        ['“Count the guests and watch where the host goes.”','Watson crawls back. Two men at coffee, no sign of the lady. Stapleton has just unlocked a shed in the yard.'],
        ['“Have Watson ask to see the lady at the door.”','“He’s meant to be on the train with you.” Lestrade draws him back from the gate.'],
        ['“Go round and see who comes out on the road.”','The carriage is already gone. From the road the low garden wall cuts off the only lit window.']
      ],
      'Sir Henry is alone with his host. Stapleton has business in the locked yard.',
      location('garden','See who is still at the dinner table.','The three of you leave the carriage behind and pick your way through the rocks above the house.',
        ['window','Lit window','The blind is up. A man keeping low along the wall could see both the dining room and the yard.'],
        ['map','Ground plan','The road swings away on the far side. Between the garden and the path home a ridge offers cover.'],
        'Take cover above the path',['Dr Watson','I know the windows, Holmes. Give me a minute and I’ll tell you who’s at dinner.']),
      ['Can we make an arrest tonight?','Give me something I can explain to a jury. Your family resemblance would get a laugh in court.'])
  ],
  branches: {
    1:exchange('Who else walked the alley before you arrived?','Barrymore went for help. I was there while the marks were still sharp. The rain came later.',
      '“Take me back to the first minute, before you touched him.”','“I lifted the lantern. A little way off I saw the mark of an enormous paw. I knew at once what the villagers would make of it.”'),
    2:exchange('Had he made any changes to his routine?','Mortimer says he was packed for London. That night was the last chance a neighbour would have of catching him at home.',
      '“Put yourself at that gate. What would you risk a chill for?”','“Only to meet someone I had promised to see.” Watson taps the map with his pencil.'),
    3:exchange('Has anyone else had access to the boots?','I put them out in the passage to be cleaned. I’d have done better to sleep in the things.',
      '“Set the two soles side by side in your mind. What would a dog make of them?”','“One smells of the shop. The other, I suppose, smells of me.” He stops smiling.'),
    4:exchange('Would Sir Henry accept an escort?','He made me promise to bring my revolver. It’s you he expects to hear from by post.',
      '“Keep a regular correspondence with Baker Street. I’ll arrange to receive it.”','“Even if you aren’t there?” Watson catches your eye. Neither of you mentions Devon again until the train leaves.'),
    5:exchange('How did the clothes reach a man in hiding?','Sir Henry gave Barrymore a bundle of old things. Mrs Barrymore sent the best of them out to her brother.',
      '“Which of Selden’s belongings would have smelt like the heir?”','“Everything he had on.” A man with a butterfly net comes running up. At the sight of Selden his face falls.'),
    6:exchange('Which features would survive a change of fashion?','The set of the eyes, the thin mouth and a jaw that comes almost to a point.',
      'Sketch the eyes and jaw alone on the back of an envelope.','“The fellow we just left on the moor.” Watson looks from your drawing to the portrait. “Take away those curls and it’s Stapleton.”'),
    7:exchange('What does a divorce offer you besides your freedom?','A home where my husband can’t come through the door and take my earnings. Is it so very wicked to want one?',
      '“What did he tell you of the lady at Merripit when he offered marriage?”','“That she was his sister. Unless you mean to say…” She puts out her hand for the photograph.'),
    8:exchange('What did he tell you after Sir Charles died?','That my letter would put a rope round my neck. I thought he was protecting me.',
      '“Whose words were in your letter, and whose money made the walk unnecessary?”','“His words. His promise of money. I had my hat on when he came.”'),
    9:exchange('How far has the fog got now?','The wall is gone. Look behind us, though. You can still make out every tuft of heather on that rise.'),
    10:exchange('Where is Watson looking?','His revolver follows the blue light. In the flash you see the hound’s forefeet lift clear of the path.',
      'Cut across the bend to reach Sir Henry as the hound springs.','You reach the bend with seconds to spare. At close range your shots finish the animal. Sir Henry struggles up on one elbow.')
  }
}

const stapleton = {
  opening: [
    ['moor','Dartmoor · Before the deaths','','Narrator','Beyond a mile of heather stands a house the size of a village. Two men believe that between them they own its future.','stone'],
    ['moor','The naturalist','Jack Stapleton','Jack Stapleton','My father left Devon in disgrace. They say he died unmarried in South America. As his son I find that story rather convenient.','flower'],
    ['study','Yorkshire · The last school term','Beryl','Beryl','When the last pupil went home you promised me a fresh start, Jack. I packed up the school. I even took another name.','case'],
    ['garden','Merripit House','Beryl','Beryl','Now we have the keys to a house on the very edge of a bog. What can you possibly hope to find here?','key'],
    ['hall','The family papers','Jack Stapleton','Jack Stapleton','My uncle Sir Charles is an old man. After him there’s a cousin in Canada. Then that house across the moor comes to us.','book'],
    ['hall','An invitation','Beryl','Beryl','Sir Charles wants us to dinner. Both of us, Jack. Before I write back there’s something we ought to settle.','letter']
  ],
  insert: [
    beat(2, 'Coombe Tracey', 'A place of her own',
      'Sir Charles has asked you to help put Laura Lyons on her feet. Her husband has left her. Her father refuses to see her.',
      'Laura Lyons','If I do get enough typing to live by, what am I to do when my husband comes back?',
      [
        ['“If you could get a divorce, would you consider marrying again?”','She studies your face. “I might, Jack, if I had some reason to believe it would be different.”'],
        ['“Let your father keep the money for you.”','“He won’t even let me cross his threshold.” She piles the unpaid bills into a neat little square.'],
        ['“I’ll ask Sir Charles to call on your husband.”','“You’d bring him straight to this door.” She pulls down the blind.']
      ],'Laura believes you could offer her a future after a divorce.',
      location('office','Win the confidence of Sir Charles’s protégée.','The neighbours accept Beryl as your sister. Sir Charles finds you a small errand in the village.',
        ['letter','Letter of introduction','Sir Charles is willing to help with the cost of Laura’s typewriter. He trusts you to speak for him.'],
        ['book','Order book','A dozen new clients. Laura has crossed her married name out of a practice signature at the back.'],
        'Discuss the cost of a divorce'),
      ['When did you last speak to your father?','After the wedding. He gave me a choice between my husband and my home. I chose very badly.'],
      ['“I’d like us to make a home together, Laura. What stands in our way?”','“One man and the price of a solicitor.” She takes your hand, and you let her.']),
    beat(3, 'Laura’s office', 'The last line',
      'Laura reads the draft aloud. It gives the hour and the gate in her own hand. The old gentleman keeps every business letter that comes to the Hall.',
      'Laura Lyons','Do you suppose he’ll put this among the accounts? I couldn’t bear to have the servants read it.',
      [
        ['“Add a personal request that he burn it when he’s read it.”','She writes another line in a smaller hand. For a moment the pen hangs over the place for her initials.'],
        ['“Ask him to put his reply among the business correspondence.”','“His steward would have to copy it into the book.” She points to the promise of a private interview.'],
        ['“Make the meeting part of your next invoice.”','She opens the ledger. “The housekeeper settles every invoice. She’d be the first to see it.”']
      ],'Laura asked Sir Charles to destroy her note.',
      location('office','Keep the request out of the household books.','The appointment is fixed on paper. One question remains before the envelope can go.',
        ['letter','Open envelope','The request concerns a divorce. Laura can appeal to Sir Charles’s discretion without mentioning you.'],
        ['book','Carbon copies','Routine business is copied twice, once for her files and once for the steward’s accounts.'],
        'Stay while the letter goes out'),
      ['Does he usually read his own post?','The personal letters, yes. His man brings them in with his breakfast.']),
    beat(4, 'Craven Street', 'Two addresses',
      'In London you followed Mortimer to a station and saw him greet a traveller from Canada. A cab took both men to a hotel. Beryl, left here alone, has questions.',
      'Beryl','You told me you meant to settle a little family business. Have you even introduced yourself to your cousin?',
      [
        ['“In Devon he’ll meet a neighbour. Here he’d ask how I knew his train.”','“He’ll be at the Northumberland, then?” You answer without thinking. Beryl remembers the name.'],
        ['“I’ll send up my father’s name. Let the family come to me.”','“Rodger Baskerville? Then your uncle’s solicitor will hear it too.” She opens the family papers.'],
        ['“I’ll invite him to our rooms tonight.”','“Then we must explain what the pair of us are doing in London on the very day of his arrival.”']
      ],'Beryl has learnt the name of Sir Henry’s hotel.',
      location('chamber','Protect the identity you built in Devon.','The news from the inquest is good. The news from Canada has brought you all the way to London.',
        ['hat','Travelling disguise','A dark beard and a different hat let you stand within a few yards of Mortimer without a word of recognition.'],
        ['notebook','Hotel names','The heir has taken rooms at the Northumberland. You and Beryl have put up at the Mexborough in Craven Street.'],
        'Collect a parcel from the hotel'),
      ['What worries you about meeting Henry?','You came home the night Sir Charles died with mud to your knees. I’ve been waiting for you to tell me why.']),
    beat(5, 'Trafalgar Square', 'A day on the box',
      'You hail a cab to watch the hotel entrance. At this hour the doorman has little to do but stare at strangers across the road.',
      'John Clayton','You want me to wait, then follow a cab when it goes? I ought to know what sort of work I’m taking on.',
      [
        ['“Detective business. Two guineas for the day if you can be discreet.”','He tests the coins in his palm. “Long as I’m paid for the waiting, sir. Up you go.”'],
        ['“I’m here to see a cousin off on a journey.”','“Then I’ll take you to the door. The porter will find your cousin in a minute.”'],
        ['“A hotel inspection. Tell me what you know about the staff.”','“I’ll introduce you to the hall porter. He’s a pal of mine.” He starts to wave across the street.']
      ],'Clayton believes you are a detective on a confidential errand.',
      location('street','Find a driver willing to wait and follow.','A worn boot is wrapped in your coat. Now you need to know whom the heir has consulted.',
        ['money','Two guineas','A full day’s hire in advance would spare the driver his worries about missing other fares.'],
        ['window','Cab window','From inside the carriage you can follow a man without offering every porter in London a good look at your face.'],
        'Ride on towards Regent Street'),
      ['How well do you know the streets west of here?','I know the alleys even the police forget. My mare knows the short way to Waterloo better than I do.'],
      ['“A private inquiry. My client pays for your time and your silence.”','He pockets your advance. “A real detective, eh? I shall have a tale for the lads when this is over.”']),
    beat(7, 'The path to the Hall', 'A warning for the wrong man',
      'Beryl mistook Watson for the new baronet while you were chasing a butterfly. You saw her face change when you introduced them.',
      'Beryl','I told him to go back to London. What will you say if he asks me why?',
      [
        ['“Tell him what you know of the legend. Let him hear you believe it.”','“Sir Charles believed it too.” She walks back towards the path, rehearsing the old story.'],
        ['“Tell him you never spoke. He can have no witness.”','“He remembers my exact words, Jack.” She repeats them with bitter precision.'],
        ['“Take him to the island. He’ll see for himself.”','She looks up sharply. “Would you like me to show him the chain as well?”']
      ],'Watson can put Beryl’s warning down to fear of the family curse.',
      location('garden','Explain Beryl’s warning without a confession.','A cry over the mire has already made Watson curious. Now Beryl has given him a reason to keep asking questions.',
        ['book','Family history','The story of the beast is common knowledge in the parish. Local people will vouch for every terrible word.'],
        ['flower','Crushed heather','Two sets of tracks meet here. You were hundreds of yards away and heard nothing of the conversation.'],
        'Call on Sir Henry after the quarrel'),
      ['Did you tell him about the mine?','I got no further than asking him to leave. Then you came running back, so pleased with your butterfly.'],
      ['“Ask Watson what the old man feared. He’ll understand why you’re anxious.”','“There’s enough truth in that for both of us.” Beryl goes in search of Watson.']),
    beat(9, 'Merripit House', 'The empty chair',
      'Beryl has learnt of your visits to Laura Lyons. She will have nothing to do with this evening’s invitation. The manservant waits with a third plate.',
      'The manservant','Shall I tell Sir Henry the lady won’t be joining you, sir? He was asking after her.',
      [
        ['“My sister is indisposed. Set two places, and leave the rest to me.”','The third plate goes back to the kitchen. You hear your guest lay down his stick in the hall.'],
        ['“Show him up to her room before dinner.”','“She did ask to speak to him alone, sir.” What she means to say would ruin you.'],
        ['“Ask Mrs Lyons to make up the numbers.”','“The lady from Coombe Tracey? There was a fearful scene over her this afternoon.”']
      ],'Beryl has turned against you. Henry will dine with you alone.',
      location('hall','Keep a quarrel out of the dining room.','An hour before dinner Beryl has finally demanded to know what you promised the typist.',
        ['letter','A note from Laura','Beryl has folded it back at the line where Laura speaks of your wedding.'],
        ['cup','Third setting','Henry has been looking forward to seeing Beryl. A place set for her would give him reason to wait.'],
        'Pour coffee for your guest'),
      ['Who came with Sir Henry?','Only the driver, sir. He said both London gentlemen had gone away.'])
  ],
  branches: {
    1:exchange('Did you keep the letters from our old school?','Only the ones addressed to us by our old name. I’m tired of losing pieces of myself every time we move.',
      '“Tell them we grew up under the same roof. I’ll introduce you as my younger sister.”','“And I suppose we shall have the same parents by supper.” She signs the reply Beryl Stapleton.'),
    2:exchange('Does he still take his cigar in the grounds?','Every evening. He told me that little walk gives him a better night’s sleep than the doctor’s prescriptions.',
      '“Where does the drive meet his evening walk? Ask for ten, by the little white gate.”','She sketches the gate in the margin and then copies out a clean invitation.'),
    3:exchange('How much would it take to start the proceedings?','Less than the cost of your last trip to London. But it might as well be a fortune for all I have.',
      '“Let me have the honour of paying for our future. You can stay here.”','“Oh, Jack.” She puts the bill into your hands. A few hours later Sir Charles keeps the appointment alone, with fatal results.'),
    4:exchange('What can the label tell me?','The brown leather bears the stamp of a London shop. The man who owns it landed only yesterday.',
      'Return the brown one and request a boot that made the Atlantic crossing.','The porter brings back a battered black boot with Toronto stamped inside. The leather has moulded to a particular foot.'),
    5:exchange('How fast could you get me to the station?','Ten minutes on a clear road. I can give you nine if we catch the crossing right.',
      '“Forget the fare ahead. Waterloo, and tell them Holmes sent you.”','“Sherlock Holmes himself!” Clayton rises on the box, delighted to drive you away from the genuine article.'),
    6:exchange('Have you spent much time on a marsh, Doctor?','Some, but usually with my attention on the soundness of the ground. I’d be grateful for a naturalist’s opinion.',
      '“Listen to the low note. There used to be bitterns in this part of Devon.”','He studies the reeds. You let the silence stretch until a butterfly distracts you both.'),
    7:exchange('Would you take her back to Canada?','I intend to make a home here. Your sister could see you every day if she liked.',
      '“Let me have one season more with my sister. In three months you’ll have my blessing.”','He offers you his hand. The question of marriage can wait until winter.'),
    8:exchange('Did you come down on purpose to find Selden?','Quite the reverse. A cry brought us out. What remarkable distances sound will travel here.',
      '“Look at the suit. My dinner guest was due in those very clothes.”','Holmes glances at Watson. “So you too mistook him.” He mentions a train to London in the morning.'),
    9:exchange('Whose idea was this midnight walk?','The London gentlemen were very particular about it. I was to keep to the path, whatever happened.',
      '“Then keep your word. I’ll watch from the gate until you’re clear of the garden.”','He sets off alone. You let the hound out. A volley rolls back through the fog.'),
    10:exchange('Where did Beryl put the first turn?','You remember her standing off to the left, laughing as she planted a wand where you had expected a straight road.',
      'Kneel on the rock and wait for a gap at ground level.','The mist lifts a hand’s breadth. The base of a wand appears among the tufts to your left. You pass the first bend.')
  }
}

const cuff = {
  opening: [
    ['hall','India · Many centuries ago','','Narrator','High on the brow of a temple god shone a yellow diamond. Three guardians kept watch over it. Their successors would follow it across the world.','jewel'],
    ['chamber','Seringapatam · 1799','Colonel Herncastle','Narrator','On the night the city fell, a British officer found his cousin Herncastle standing over a dying man, a jewelled dagger in his hand.','knife'],
    ['garden','Yorkshire · June 1848','Franklin Blake','Franklin Blake','Happy birthday, Rachel. Your uncle left you this in his will. I’ve carried it about so long I’m almost sorry to part with it.','jewel'],
    ['chamber','That night','Rachel Verinder','Rachel Verinder','Here, Penelope. It can sleep in this little drawer. Mind your dress as you go. The flowers we painted round the lock are still wet.','box'],
    ['chamber','The next morning','Penelope','Penelope','Miss Rachel, I’ve had the drawer right out and felt behind it. If you moved the diamond in the night, please tell me where.','key'],
    ['garden','The arrival of Sergeant Cuff','Sergeant Cuff','Sergeant Cuff','I’d have stopped to speak to the gardener about his roses. Then I saw the faces of the servants at the windows.','flower']
  ],
  insert: [
    beat(2, 'Rachel’s sitting room', 'The last touch of colour',
      'Blake and his cousin worked for weeks on the painted door. The rest of the vine is quite hard. You need a reliable clock for the one damaged flower.',
      'Franklin Blake','We touched up that bit yesterday. One of the girls helped me with the mixture.',
      [
        ['“Bring me the girl who mixed the colour. She’ll remember it wet.”','“Penelope. She was here to put Rachel to bed as well.” A witness at both ends of the evening.'],
        ['“Ask the painter who supplied the original varnish.”','“Different stuff altogether. We made the last little batch ourselves.”'],
        ['“Have the door put aside until tomorrow morning.”','Once dry, the paint can tell you very little about the hour the first mark appeared.']
      ],'Penelope helped mix the last colour and returned at bedtime.',
      location('chamber','Find a witness to the freshly painted door.','Seegrave yields the room. At close quarters the painted flowers are remarkably good.',
        ['flower','Painted vine','Only the patch beneath the lock has been touched up. The original ground is hard and smooth under your nail.'],
        ['bottle','Mixing bottle','A crust of the last colour rims the neck. Somebody in the house knows when this bottle was opened.'],
        'Bring Penelope back to the door'),
      ['Who decided to paint such an elaborate door?','We both did. It gave us an excellent excuse to be together and a very poor excuse for missing meals.'],
      ['“Who cared enough about this little flower to look twice on the way out?”','“Penelope. She took as much pride in that last dab as either of us.” He sends for her.']),
    beat(4, 'The path to Cobb’s Hole', 'A light after midnight',
      'Betteredge is angry that your inquiries have settled on Rosanna, a servant with a prison record. She has been sewing behind a closed door.',
      'Gabriel Betteredge','She’s worked honestly here. Why should a girl keeping a light for a bit of needlework concern Scotland Yard?',
      [
        ['“A clean garment could take the place of a stained one.”','He slows. “She could copy a nightgown from the very stitches.” He points out the cottage where Rosanna has friends.'],
        ['“A seamstress would know how to open the jewel drawer.”','“So would a baby, Sergeant. It wasn’t locked.” The old man walks faster.'],
        ['“She served a sentence for theft. That saves us a deal of inquiry.”','“Then what’s the use of giving a girl another chance?” He objects to another step down the path.']
      ],'A replacement garment could pass an ordinary laundry count.',
      location('water','Explain the significance of the sewing.','On the way down to the fishing village the steward catches up with you, quite out of breath.',
        ['fabric','Sample of calico','Common white cloth like this is used for sleeping linen. A skilful hand could match the cut of a garment in an evening.'],
        ['book','Laundry tally','The house counts garments, even when it cannot inspect them. A missing nightgown would attract notice.'],
        'Call at Mrs Yolland’s cottage'),
      ['What is your own opinion of Rosanna?','Miss Rachel’s maid says she’s in love. I know what a girl looks like when she’s afraid, and I’ve seen that too.'],
      ['“Imagine someone brought her a stained gown and asked to borrow her skill.”','“Then you’d be hunting the owner of the gown.” Betteredge relents and shows you the cottage.']),
    beat(5, 'Franklin Blake’s rooms', 'The chain in the sand',
      'Blake’s invitation has brought you out of retirement. He sets a salt-stained tin on the table, with a few links of chain attached.',
      'Franklin Blake','I had to wait for the tide. What do you suppose made Rosanna go to the trouble of leaving me directions?',
      [
        ['“She wanted you to decide the fate of what she hid.”','“She even stitched me a clean one.” From the tin he lifts the nightgown he wore on Rachel’s birthday.'],
        ['“She was waiting for the sand to swallow it forever.”','“Then why give me the bearings?” He shows you the sketch she took such pains to make.'],
        ['“She meant the whole house to come and see.”','“Her friend Lucy kept the letter for a year rather than give it to another soul.”']
      ],'Rosanna hid the original for Blake and supplied a clean replacement.',
      location('office','Understand why the tin could still be found.','A year has passed since Rosanna’s death. Blake has tracked you down among your roses and summoned you to town.',
        ['letter','Rosanna’s directions','Lucy’s instructions were to deliver this to Blake personally. The directions mark a rock uncovered at low tide.'],
        ['case','Salt-stained tin','A chain on the handle let the finder pull it out from a clean foothold. The contents are quite dry.'],
        'Examine what Blake took from the tin'),
      ['How did the letter reach you at last?','I went to Cobb’s Hole. Lucy would hardly speak to me. I think she had every right to hate me.']),
    beat(6, 'Franklin Blake’s rooms', 'A doctor’s broken sentences',
      'Dr Candy fell ill after the birthday dinner. His assistant, Ezra Jennings, sat up with him and wrote down fragments of his feverish talk. Blake has kept the record.',
      'Franklin Blake','Here are two copies, Sergeant. The second is perfectly intelligible. The first might be written in a foreign tongue.',
      [
        ['“Let’s see which words Jennings supplied for himself.”','You separate the doctor’s actual words from the gaps. A practical joke, a sleeping draught and Blake’s name remain.'],
        ['“Give me the clearer copy. We can dispose of the other.”','A smooth account is a comfortable thing. It leaves you unable to say whose testimony you’ve accepted.'],
        ['“Get Candy to repeat it for us now.”','“He remembers the dinner. What he meant to say about that night has gone entirely.”']
      ],'The doctor’s unguarded words connected Blake with an undisclosed sleeping draught.',
      location('office','Test the evidence for Blake’s lost hours.','Rachel saw him. Rosanna found his gown. The one person who cannot describe that night is Blake himself.',
        ['notebook','Bedside shorthand','Scattered words and long blanks. The same few names recur as the doctor struggles to finish a thought.'],
        ['letter','Jennings’s transcript','Ink of a different colour joins the fragments. The assistant has been scrupulous about marking every addition.'],
        'Ask Blake about the experiment'),
      ['Had you any quarrel with the doctor?','I was a week without tobacco and scarcely sleeping. I made some silly remark about the uselessness of medicine.'],
      ['“Read me the words common to both accounts.”','By the end of the first page the joke is clear. The doctor meant to prove that medicine could make Blake sleep.']),
    beat(8, 'Franklin Blake’s rooms', 'Two readers of one paper',
      'Gooseberry held on behind the cab to Tower Wharf. The sailor couldn’t board the Rotterdam steamer that night. He went into an eating house.',
      'Gooseberry','I spent nearly the whole of my shilling on supper, sir. I hope Mr Bruff won’t think it money wasted.',
      [
        ['“What was the man across the road doing while you ate?”','“Reading the paper two tables off the sailor. When the sailor left, my man followed.” The boy has picked up a second trail.'],
        ['“Did you learn which paper the sailor bought?”','“The eating house kept them on sticks, sir. Anyone could help himself.”'],
        ['“What berth did they give the sailor for the night?”','“None, sir. The steward wouldn’t let him aboard till morning. That’s why I had to wait.”']
      ],'The sailor who took the parcel was being followed by a second man.',
      location('office','Discover who else followed the sailor.','The boy’s account has reached the wharf. Blake is called out to speak with a clerk.',
        ['map','Tower Wharf','The boy marks a second route with his finger. A man in mechanic’s clothes kept pace on the opposite pavement.'],
        ['money','Supper money','One shilling bought the boy a pie, pudding, ginger beer and a seat with a view of the other customers.'],
        'Hear what happened at the inn'),
      ['Did the sailor see you watching?','Grown men look straight over my head, sir. A crowd of other boys at the window helped too.'],
      ['“How many customers had to finish supper the moment the sailor did?”','“Only me and the mechanic. I was quicker. He came out after us.”']),
    beat(10, 'Room ten', 'Cotton on the table',
      'The door yields. You call for a doctor. Though asked to stay downstairs, Gooseberry has squeezed past the landlord and found something in the corner.',
      'Gooseberry','Look what I’ve got here, Sergeant. There’s writing on the bit he tore off.',
      [
        ['“Leave it where it is. Read me the depositor’s name.”','“Septimus Luker.” The boy looks from the paper to the empty box. Now you can put the bank parcel in this room.'],
        ['“Is there enough of the seal to tell us who broke it?”','“There’s a bit of wax, sir. No thumb mark anywhere.” He sets the seal down in disappointment.'],
        ['“Measure the hollow in the cotton for me.”','The loose padding has been pulled apart. It would take almost any shape you cared to give it.']
      ],'The torn bank wrapper puts Luker’s missing parcel in the sailor’s room.',
      location('chamber','Verify the origin of the opened parcel.','A table stands against the far wall of the locked garret. Something white has caught the boy’s eye.',
        ['box','Jeweller’s cotton','Wads of soft white cotton flank an empty wooden box. The packing has been disturbed.'],
        ['letter','Sealed wrapper','Only part of the seal survives, but the banker’s written instructions are intact across the middle.'],
        'Examine the sailor’s face'),
      ['How did you get in here?','The landlord said to keep back. I kept behind him all the way upstairs.'])
  ],
  branches: {
    1:exchange('When did you first see that smear yourself?','When the women crowded round me. I remarked on it particularly. They left the room soon enough after that.',
      '“Mr Blake mixed this colour. Let’s have his drying time before we blame a skirt.”','Blake calculates the hours on his fingers. By breakfast the paint would have stood up to any number of petticoats.'),
    2:exchange('Why take such care over one spot?','It was the last bit we did. I’d been given that beautiful dress and I was very fond of both the dress and the flower.',
      '“Show me where you looked when the clock began to strike.”','“Straight down, sir. The flower was perfect.” There is no matching mark on the dress she brings you.'),
    3:exchange('Who let the superintendent search their belongings?','Let him? I’d like you to try that word in the servants’ hall. Nobody asked us.',
      '“Ask Lady Verinder to offer her own keys before we ask a single servant.”','The example wins over the household, with one exception. Rachel refuses to hand over a single dress.'),
    4:exchange('Did Rosanna bring anything to write with?','She went up to Lucy’s room. That’s where we keep pen and ink. She wanted the door shut.',
      '“If I wanted to carry that tin unseen, which way would I take from your door?”','She points down to the Shivering Sand. Rosanna’s trail leads towards the quicksand, where you lose her for good.'),
    5:exchange('How did she treat you the next morning?','Like a man who knew exactly what he’d done. Every offer I made to help seemed to hurt her more.',
      '“What would it have cost her to give the police your name?”','“The man she loved.” He puts the gown down. “And I kept asking her to help me look for him.”'),
    6:exchange('Was the door between your rooms usually open?','We went in and out that way all evening. A call in an ordinary voice would have brought my cousin straight in.',
      '“If your legs failed you, whose father could you trust with a deposit?”','“Godfrey’s, of course.” You write the son’s name on a slip and seal it in an envelope.'),
    7:exchange('Where were you standing when Luker came by?','Right beside Mr Bruff. He was keeping an eye on faces. I had a better view a little lower down.',
      '“Show me with my snuffbox why you chose that particular man.”','The boy palms the box from your hand and strides for the door. “Just that quick, sir. I had to run.”'),
    8:exchange('Did the mechanic try to go back in?','No. He waited till he saw a light up top, then left quite content. That’s when I came to find Mr Blake.',
      '“Take us to the window he was so keen to pick out.”','The boy is downstairs calling a cab before you can reach for your hat. He knows the room from both sides now.'),
    9:exchange('Was he in drink when you let him the room?','Sober as I am. Asked to be called at seven, paid nothing in advance, and left my girl to wear her knuckles out.',
      '“How does a workman get at the slates over that garret?”','“Through a hatch above the bed. There’s a vacant house along the same roof.” You hurry upstairs.'),
    10:exchange('Where did that pale line come from?','The edge of the hair has shifted. A narrow patch underneath has escaped whatever darkened the forehead.',
      'Wipe the edge of the brow with a damp cloth. Ask Blake to read his letter.','Colour comes away on the cloth. Under the wig is the face of the man Blake has just named. Godfrey Ablewhite.')
  }
}

const ablewhite = {
  opening: [
    ['hall','London · A charity meeting','Godfrey Ablewhite','Godfrey Ablewhite','Ladies, when a man has the good fortune to be trusted with the welfare of others, he must be ready to account for every penny.','money'],
    ['office','After the applause','','Narrator','Godfrey Ablewhite knows his figures. In a little over eighteen months a young man will come of age and ask him for twenty thousand pounds.','book'],
    ['garden','A villa outside London','Godfrey Ablewhite','Godfrey Ablewhite','If he asks where the money went, I could show him a very pretty house. I could even introduce him to the lady who lives there.','key'],
    ['office','Frizinghall · 20 June','Mr Ablewhite','Mr Ablewhite','Three hundred pounds by Saturday? My dear boy, if your London friends think so well of you, let one of them advance it.','letter'],
    ['street','The following morning','Franklin Blake','Franklin Blake','Come along, Godfrey. I’ve a parcel from the bank to give Rachel, and if we hurry we’ll catch her before the rest of the company.','box'],
    ['garden','Rachel’s eighteenth birthday','Rachel Verinder','Godfrey Ablewhite','There she is, smiling at Franklin. I wonder if she’ll look at me like that when I ask her to marry me.','flower']
  ],
  insert: [
    beat(2, 'The dining room', 'A doctor’s pride',
      'Blake has had a laugh at the expense of the local physician. Dr Candy takes you aside. He means to cure Blake’s sleeplessness and have the last laugh tomorrow.',
      'Dr Candy','Your cousin has a wonderfully sharp tongue, Mr Ablewhite. Has he had a good night’s sleep since he gave up tobacco?',
      [
        ['“Hardly a wink. You mean to give him a surprise in the morning?”','“Imagine his face when he thanks me for the best sleep of his life.” You agree to play along.'],
        ['“He’s slept through the night all week, according to the servants.”','“Then why did he complain of the very opposite before the whole table?” The doctor thinks you’re laughing at him too.'],
        ['“I’ll bring him here to hear your argument over again.”','“And have him keep himself awake just to prove me wrong?” Candy shuts his bag.']
      ],'Candy expects his practical joke to give Blake a good night’s sleep.',
      location('hall','Discover why the doctor wants your help.','Your proposal has failed. By dinner Franklin’s jokes have made you almost as cross as the doctor.',
        ['ash','Empty cigar tray','Franklin gave up smoking to please Rachel. He’s complained of sleepless nights ever since.'],
        ['cup','After-dinner glasses','The party is breaking up. Candy has a long ride home and wants to settle his argument before he goes.'],
        'Go upstairs after the party'),
      ['Is Franklin the only one who offended you?','The whole company laughed. I shall be content if one gentleman has the grace to apologise over breakfast.'],
      ['“What would you consider proof enough to silence him?”','“A good night’s rest, followed by a little explanation over breakfast.” You agree to help. Neither of you foresees the consequences.']),
    beat(3, 'The passage upstairs', 'A door left open',
      'Blake has disappeared into a private sitting room. Through the narrow gap you can see his hand on the drawer. His candle shakes.',
      '','',
      [
        ['Wait beside the hinge and look beyond Blake’s shoulder.','In the bedroom opposite a white figure catches the light. Rachel is awake.'],
        ['Cross the bright patch on the floor to steady the candle.','Your shadow reaches the far wall before your foot reaches the carpet. You draw back.'],
        ['Call to him from the next doorway.','A board creaks. Blake barely stirs, but you hear a movement from the room beyond. A voice would carry straight through.']
      ],'Someone in the doorway opposite has a clear view of Blake.',
      location('hall','Check the sight lines before stepping in.','The diamond glitters for an instant. From somewhere beyond Franklin comes the rustle of a dress.',
        ['candle','Candlelit floor','Most of the passage is dark. Across the threshold the light falls in a long wedge towards a second door.'],
        ['key','Open lock','The door has swung a few inches back from the jamb. From the hinge side you can see through without moving it.'],
        'Look through the gap'),
      ['Is Franklin aware of me?','His lips move, but he keeps looking at the drawer. He seems to have forgotten the candle in his other hand.'],
      ['Stay in the shadows and watch where the candlelight falls.','The light catches a sleeve, then a white nightdress. Someone has a better view of the drawer than you do.']),
    beat(5, 'Lambeth', 'A name worth money',
      'You must find £300 by tomorrow. Anyone can see the stone is valuable. Very few people could put a figure on it without calling in another man.',
      'Septimus Luker','You’re a long way from the ladies on your committees, Mr Ablewhite. Is it your own paper you want me to discount?',
      [
        ['“I’d like your private opinion of a jewel.”','He takes the parcel to the window. The smile goes out of his face. “Fetch my scales,” he calls, and closes the door.'],
        ['“The trust can borrow against its investments.”','He asks for the stock certificates and your fellow trustee’s countersignature. You have neither.'],
        ['“A personal loan, against the same security as last time.”','He opens a drawer full of your old promises to pay. “Which of these would you like to redeem first?”']
      ],'Luker will examine the diamond but your signature alone buys nothing.',
      location('street','Get a private audience with the lender.','Two days after the birthday you reach the house of a man who has lent you money before.',
        ['letter','Old promissory note','Luker holds other notes like this one. A familiar signature alone will buy you very little.'],
        ['case','Pocket case','The weight in your coat could change the terms of this interview. Luker knows the London trade in precious stones.'],
        'Step into Luker’s office'),
      ['Do you have another client with you?','At this hour? My servant was two minutes from bolting the door. You had better have something worth my time.']),
    beat(6, 'Luker’s parlour', 'The price of a name',
      'Luker now knows the whole business. He will neither buy the diamond nor sell it for you. Still, he has left it on the table between you.',
      'Septimus Luker','A man could sell that stone in Amsterdam. The difficulty, Mr Ablewhite, is that I’m known in Amsterdam.',
      [
        ['“Then lend against it and give me time to buy it back.”','He brings out a printed form. “A pledge for one year. We can discuss the figure now.”'],
        ['“Sell it in London and charge double commission.”','“Double the commission, and which of us stands in the witness box?” He nudges the jewel back towards you.'],
        ['“Take a share of whatever it fetches when I return.”','“What would I hold in the meantime?” His thumb rests on your unpaid notes.']
      ],'A loan against the stone would keep it off the market for a year.',
      location('office','Find terms that leave Luker some security.','Having trusted the lender with your secret, you need a reason for him to keep it.',
        ['jewel','The flaw','The faint flaw makes this particular yellow diamond easy to recognise. A sale would bring enquiries.'],
        ['book','Pledge register','An advance, a description of the article held and a date for redemption. Luker has an entire business built on waiting.'],
        'Hear the price of the loan'),
      ['How much would the flaw matter abroad?','To a cutter with his wits about him, very little. To any man who sold it whole, a great deal.'],
      ['“Name a fee for holding it until I can settle with you.”','“Interest, my dear sir. We call it interest.” He writes out the conditions of a year’s loan.']),
    beat(8, 'Amsterdam', 'The cutter’s window',
      'An admirer’s will has put a little money in your hands. Now you show a tradesman the outline of a yellow diamond, with a mark for the flaw.',
      'Diamond cutter','Would you rather keep the full weight or find a buyer before winter? With a stone like that I can’t promise both.',
      [
        ['“What would a number of smaller stones bring by February?”','He makes several marks across your drawing. The rough estimate, even after fees, gives you hope of restoring the trust.'],
        ['“I’ll keep it whole and wait for a collector.”','“A man with that much money would want the history of the stone. Allow a year, at least.”'],
        ['“Give me an advance now against the work I’ll bring you.”','He pushes the drawing back. “Until I see the goods, sir, all I have to sell is my time.”']
      ],'The cutter sees a market for smaller stones before the trust falls due.',
      location('office','Learn what the jeweller can deliver in time.','Rachel has released you. Another proposal has failed. Across the water there’s still a possible way out.',
        ['notebook','Trust dates','Your ward comes of age in February. His £20,000 must be back in the account by then.'],
        ['glass','Cutter’s lens','Small stones lie in rows under the glass. The jeweller deals with dozens of buyers every month.'],
        'Reckon the cost of redemption'),
      ['Does your estimate include the waste?','Every cut costs weight. The flaw will cost a little more. But you’d be surprised how many men can afford one good stone.']),
    beat(10, 'Tower Wharf', 'A berth for the night',
      'The steamer lies alongside. Men are carrying the bedding out onto the deck. You have the box under your coat and the uncomfortable sense of having been followed.',
      'The steward','Tomorrow morning, sir. We’re stripping the cabins tonight. There won’t be a dry bunk aboard for hours.',
      [
        ['“Then I’ll take a room nearby. What time do you let us aboard?”','“First thing. You’ll find a public house up Shore Lane.” You eat a late supper and make for the Wheel of Fortune.'],
        ['“I’ve paid for my passage. I’ll wait on the deck.”','He points to the men carrying the mattresses. “Company orders. They’d have my place for it.”'],
        ['“Could I leave this parcel in my berth?”','“Anything left in the cabins goes out on the wharf with the bedding.” He holds out a hand.']
      ],'The Rotterdam passage leaves you with one night to spend ashore.',
      location('water','Find somewhere to wait for the sailing.','The men from the bank disappear behind your cab. At the wharf a fresh difficulty awaits.',
        ['ticket','Passage to Rotterdam','The departure is tomorrow morning. Your ticket promises a berth from the hour of boarding.'],
        ['rope','Raised gangway','A rope across the landing bars passengers. The crew are cleaning out every bunk on the steamer.'],
        'Go to the Wheel of Fortune'),
      ['Has anyone asked you about a passenger with a black beard?','No one, sir. Though that mechanic across the road has been looking as if he means to come over.'],
      ['“Keep my berth for the morning. Is there an inn close enough to hear the whistle?”','He points you towards Shore Lane. After supper you find the inn, still carrying the parcel.'])
  ],
  branches: {
    1:exchange('How did Rachel receive the news of her legacy?','With some misgivings. She knows what her mother thought of the Colonel. But it’s a remarkable stone, Godfrey.',
      '“Walk on ahead, Franklin. I’d like to hear whether Rachel could ever care for me.”','He does you the courtesy of leaving. Rachel does you the greater courtesy of answering honestly. The answer is no.'),
    2:exchange('Franklin, can you hear me through the door?','He goes on talking under his breath about the safety of the diamond. The candle moves towards the passage.',
      'Keep the candle in sight from the dark end of the passage.','The light stops at Rachel’s sitting room. Through the open door you see Blake lift the Moonstone from the drawer.'),
    3:exchange('Where is Rachel looking?','Her eyes follow his fingers as they close over the stone. For the moment she can see only him.',
      'Use his hesitation to get through the communicating door ahead of him.','You reach your own room a moment before he calls. There’s a queer sleepy catch in his voice.'),
    4:exchange('Have you told Rachel where you’re taking it?','His head slips against the back of the chair. All you get is a murmur about the bank.',
      'Let him sleep. In the morning wait for him to mention the errand.','He joins the search in perfect ignorance. Rachel turns away whenever he speaks. Neither gives you up.'),
    5:exchange('How did you arrive at thirty thousand?','I allowed for the defect. Should I also allow for a visit from the police?',
      '“Start with the birthday dinner. You can check the rest against what’s in the papers.”','The account sounds too strange to invent. By the time you reach the sleeping man’s chair, Luker has let go of the bell.'),
    6:exchange('Could you make the whole sum available tonight?','Three hundred now is possible. For a larger sum I should have to draw on my bankers next week.',
      '“Split the advance. Three hundred now and the balance next week.”','He draws the first cheque for today. Your hand is steady again when you sign the pledge.'),
    7:exchange('Would you have told me this before your mother died?','I scarcely knew my own mind then. I do know that I ought to speak while both of us are still free.',
      '“Then let the request come from me. I ask you to return my promise.”','She accepts with a look of surprise. The engagement ends without a word about the will.'),
    8:exchange('What part of the legacy can I actually spend?','After Luker has taken his contractual share, two thousand pounds remain for passage, fees and living expenses.',
      'Set aside the full sum on the bond and use the balance for the Amsterdam work.','Luker takes £3,000. The cutter keeps a place for you while the bank prepares to release the packet.'),
    9:exchange('Whom is Blake watching?','His eyes follow the moneylender. A clerk steps between you and Blake just as the crowd moves towards the doors.',
      'Meet Luker on his way out and accept the box without stopping.','Blake’s party splits up behind the wrong men. A small boy is quicker off the mark and clings to the back of your cab.'),
    10:exchange('Can anybody downstairs hear what goes on in here?','The singing in the bar shakes the glasses. When a boot scrapes the roof above you, the song goes on without a break.',
      'Carry the parcel downstairs and keep the night porter company until first light.','You share a pot of coffee while the inn grows quiet. When the floor creaks in room ten, you’re both downstairs.')
  }
}

export default {
  hound: {detective: holmes, perpetrator: stapleton},
  moonstone: {detective: cuff, perpetrator: ablewhite}
}
