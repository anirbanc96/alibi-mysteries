// Adapted from the original stories. In each scene, the first option advances the story.
export default [
  {
    // https://www.gutenberg.org/ebooks/1661
    id: 'scandal',
    title: 'A Scandal in Bohemia',
    author: 'Arthur Conan Doyle',
    year: 1891,
    genre: 'Intrigue',
    difficulty: 'Easy',
    summary: 'Five attempts to steal a photograph have failed. Now a king is running out of time.',
    brief: 'A masked visitor arrives at Baker Street with a royal wedding to protect. Somewhere in London, a retired opera singer holds a photograph that could bring it all to a halt. The King of Bohemia has three days before the engagement is announced. Irene Adler has plans of her own.',
    detective: {
      name: 'Sherlock Holmes',
      objective: 'Find the photograph and secure the royal engagement.',
      win: 'The king takes Irene at her word and offers you an emerald ring. You ask for the portrait instead. For once, Watson sees you put a reminder of being outwitted in pride of place.',
      loss: 'Irene spots your hand in the affair and leaves London without a word. The king has no guarantee of silence. An empty room at Briony Lodge is all you have to show him.',
      scenes: [
        {
          place: '221B Baker Street',
          title: 'The masked client',
          text: 'The king removes his mask. Five years ago he wrote indiscreet letters to the singer Irene Adler. You suggest he could always call the handwriting a forgery.',
          speaker: 'The King of Bohemia',
          line: 'There is a photograph, too. If her royal family sees it, my bride will break the engagement.',
          choices: [
            ['“Who else is in the photograph?”', '“We are both in it.” He spreads his hands a little wider than a postcard. A cabinet photograph. That will hardly fit in a purse.'],
            ['“Have you a specimen of her handwriting?”', '“Her writing is harmless, Mr Holmes. It is my conduct they will question.”'],
            ['“Can your seal be copied?”', '“With ease. But no one need break a seal to recognise my face.”']
          ],
          clue: 'A large cabinet photograph shows Irene and the king together.'
        },
        {
          place: 'Baker Street',
          title: 'A most persistent thief',
          text: 'The king has already hired burglars twice. His agents have searched Irene’s luggage and stopped her carriage on the road.',
          speaker: 'The King of Bohemia',
          line: 'Tell me what you need. My treasury is at your disposal.',
          choices: [
            ['“Her address. I must learn her habits.”', '“Briony Lodge, Serpentine Avenue.” Next morning, in a groom’s clothes, you spend a profitable hour with the men at the mews.'],
            ['“A better search of the luggage.”', 'The king produces a detailed inventory. There is scarcely room between the entries for a postage stamp.'],
            ['“Offer to buy the negative.”', 'She has refused an open purse already. Besides, the print would remain in her hands.']
          ],
          clue: 'Irene takes her carriage out at five and returns at seven.'
        },
        {
          place: 'The mews',
          title: 'Two cabs in a hurry',
          text: 'Godfrey Norton, a lawyer who calls daily, bolts from the house shouting for St Monica’s Church. Irene follows in her carriage, promising her driver gold to get there in twenty minutes.',
          choices: [
            ['Follow them to St Monica’s.', 'Norton drags the first passerby he finds to the altar. It is you. For the price of a gold sovereign you witness their marriage.'],
            ['Follow the returning cab to its rank.', 'The cabman knows only what you heard him shout. Time is slipping away.'],
            ['Search Norton’s chambers for a deed.', 'The clerk is quite certain his employer has gone out on personal business.']
          ],
          clue: 'Irene married Norton today. She now has a marriage of her own to protect.'
        },
        {
          place: 'Serpentine Avenue',
          title: 'The good Samaritan',
          text: 'At dusk your hired crowd starts a scuffle around Irene’s carriage. Dressed as a kindly clergyman, you rush to her aid and fall with red paint across your brow. Watson waits outside.',
          speaker: 'Irene Adler',
          line: 'Bring him in! Shall I send for a doctor, sir?',
          choices: [
            ['“Only a breath of air. The window, please.”', 'A maid throws up the sash beside the sofa. Watson catches your eye from the pavement.'],
            ['“If your driver could take me home.”', 'A footman starts to lift you. You will have seen barely a corner of the sitting room.'],
            ['“Could we be alone a moment?”', 'The coachman takes a step closer. A stranger has just asked to be left alone with his mistress.']
          ],
          clue: 'Watson can send the smoke rocket through the open window.'
        },
        {
          place: 'Briony Lodge',
          title: 'A cry of fire',
          text: 'At your signal a little rocket hisses across the carpet. The street erupts in cries of fire. Irene leaps to her feet. You have seconds before the smoke clears.',
          choices: [
            ['Follow her hands with your eyes.', 'Her fingers lift a panel above the right bell pull. Out comes the corner of a large photograph. You call a false alarm.'],
            ['Look for a safe behind the largest painting.', 'The frame is flush against the wall. Behind you, silk rustles.'],
            ['Ask the maid where the valuables are kept.', 'She thrusts a water jug into your hands and runs to fetch another.']
          ],
          clue: 'The photograph is behind a panel above the right bell pull.'
        },
        {
          place: 'Briony Lodge',
          title: 'An audience of one',
          text: 'Irene replaces the photograph and runs out. Her coachman remains beside you, following every movement you make. The king can call in person first thing tomorrow.',
          choices: [
            ['Keep up the act and leave with thanks.', 'You wire the king to meet you at eight. At your own door a passing youth bids you good night by name. You know that voice.'],
            ['Ring the bell and reach behind the panel.', 'The coachman offers to ring it himself and stands between you and the wall.'],
            ['Present the king’s claim to his property.', 'The coachman asks when the Church began doing business for foreign kings.']
          ],
          clue: 'Someone recognised you in disguise and followed you to Baker Street.'
        },
        {
          place: 'Briony Lodge',
          title: 'A different portrait',
          text: 'By eight Irene and her husband have gone abroad. Inside the panel you find a portrait of Irene alone and a letter. She will keep the old photograph solely for protection.',
          speaker: 'The King of Bohemia',
          line: 'She has always kept her word. But why should she spare me now?',
          choices: [
            ['“Your Majesty, I witnessed her wedding.”', 'You explain what happened at St Monica’s. Her own happiness now depends on keeping the same secret. The king folds the letter with a sigh of relief.'],
            ['“This is the photograph you described.”', 'The king turns the portrait over. There is plainly only one person in it.'],
            ['“She has sold the picture to your bride.”', 'There is no receipt, only Irene’s written promise to hold on to it.']
          ],
          clue: 'The two marriages give both parties a reason to keep silent.'
        }
      ]
    },
    perpetrator: {
      name: 'Irene Adler',
      objective: 'Keep the photograph and leave London with Godfrey Norton.',
      win: 'The five-fifteen carries you and Godfrey away from London. The photograph travels with you. At eight o’clock the cleverest man in England will find exactly what you left for him.',
      loss: 'The king’s carriage stops outside before you can leave. Holmes walks directly to the hiding place. By the time Godfrey reaches you, your only protection is in royal hands.',
      scenes: [
        {
          place: 'Briony Lodge',
          title: 'A quarter to twelve',
          text: 'The king’s men have searched your bags and twice ransacked your house. Your one safeguard, a large photograph, lies behind the bell pull. Godfrey has just left for your wedding at St Monica’s.',
          speaker: 'Your driver',
          line: 'Shall I fetch down your travelling things, miss?',
          choices: [
            ['“No luggage. St Monica’s, as fast as you can.”', 'You reach the church just as the clergyman consults his watch. The photograph stays where five searches failed to find it.'],
            ['“Pack my papers in the travelling case.”', 'A stranger at the corner takes a keen interest in the case. You remember the last search.'],
            ['“Call at the bank before the church.”', 'The driver points to the clock. You would miss the wedding hour.']
          ],
          clue: 'Your usual hiding place has survived five attempts on the photograph.'
        },
        {
          place: 'St Monica’s Church',
          title: 'One witness short',
          text: 'The clergyman refuses to marry you without another witness. There is no time to send for a friend. Godfrey beckons a grubby groom in from the aisle.',
          speaker: 'Godfrey Norton',
          line: 'Would you mind a stranger signing the register, my dear?',
          choices: [
            ['“Let him sign. I shall give him a sovereign.”', 'The groom murmurs the responses with remarkable assurance. By noon you are Irene Norton.'],
            ['“We can both sign twice.”', 'The clergyman closes his book. Two signatures in the same hand will hardly satisfy him.'],
            ['“Fetch my maid from Briony Lodge.”', 'Even at a gallop she cannot get here before noon.']
          ],
          clue: 'A stranger witnessed the marriage and saw you both at close quarters.'
        },
        {
          place: 'Serpentine Avenue',
          title: 'The bleeding stranger',
          text: 'At seven a street brawl breaks around your carriage. A white-haired clergyman falls defending you. His face is streaked red. The upstairs rooms hold your private papers.',
          choices: [
            ['Have him laid on the sitting-room sofa under watch.', 'Your coachman stands by as the man asks for air. The moment a window opens, something spits smoke onto your carpet.'],
            ['Leave him alone in the upstairs study.', 'He can barely climb the steps, and the desk upstairs is open.'],
            ['Let the crowd carry him through the house.', 'You recognise two of the men who started the fight among the volunteers.']
          ],
          clue: 'The smoke arrived from the street the instant the window opened.'
        },
        {
          place: 'The sitting room',
          title: 'A practised audience',
          text: 'At the cry of fire you lift the panel by instinct. The clergyman calls a false alarm. His eyes are fixed on the corner of the photograph. A spent rocket lies on the carpet.',
          choices: [
            ['Replace it and have the coachman watch him.', 'The clergyman leaves empty-handed. Once, you were warned that a certain detective would take this case.'],
            ['Hand him the photograph to carry to safety.', 'He reaches for it so eagerly that his injury seems quite forgotten.'],
            ['Run outside to look for the fire brigade.', 'From the steps you see the clergyman rise and move towards the open recess.']
          ],
          clue: 'The alarm was a performance. The visitor knows where the picture is.'
        },
        {
          place: 'Your dressing room',
          title: 'An old stage trick',
          text: 'You know Sherlock Holmes’s address. You need to see where the clergyman goes without letting him recognise the woman whose face he has studied all evening.',
          choices: [
            ['Dress as a young man and follow on foot.', 'In a long coat and cap you trail two friends all the way to 221B Baker Street. You cannot resist bidding Mr Holmes good night.'],
            ['Follow in your usual carriage.', 'The wheels announce you before you turn the corner. He knows that carriage.'],
            ['Send a calling card to Baker Street.', 'The card might reach Holmes. It cannot tell you whether he was the clergyman.']
          ],
          clue: 'The clergyman is Holmes. He left the photograph because he plans to return.'
        },
        {
          place: 'Briony Lodge',
          title: 'The first train',
          text: 'Godfrey is waiting for you. The king will want to collect his prize in person. You can take the early train or remain to receive him.',
          speaker: 'Godfrey Norton',
          line: 'If he knows about the panel, what good is a lock on the door?',
          choices: [
            ['“We shall be on the Continent before he can follow.”', 'Godfrey arranges passage. You put the photograph with your things and take a sheet of writing paper.'],
            ['“Let the maid tell him we are asleep.”', 'He got past the front door once already. Your maid may well invite him to wait in the sitting room.'],
            ['“We can move it after his visit.”', 'Holmes knows the hiding place. You may have nothing left to move.']
          ],
          clue: 'The five-fifteen gives you a head start over a morning caller.'
        },
        {
          place: 'The sitting room',
          title: 'What to leave behind',
          text: 'A threat of publication would give the king every reason to pursue you. Giving up the photograph would leave you at his mercy. The empty panel awaits a reply.',
          choices: [
            ['Leave a solo portrait and a promise of silence.', 'You sign the note with your married name. Holmes will understand the portrait. The king will understand the promise.'],
            ['Leave both portraits as wedding gifts.', 'Your husband points to the one photograph the king must never possess.'],
            ['Leave a demand for an annual payment.', 'A yearly demand would keep the king’s agents on your trail for the rest of your life.']
          ],
          clue: 'A pledge of silence protects the king. Keeping the photograph protects you.'
        }
      ]
    }
  },
  {
    // https://www.gutenberg.org/ebooks/2147
    id: 'morgue',
    title: 'The Murders in the Rue Morgue',
    author: 'Edgar Allan Poe',
    year: 1841,
    genre: 'Locked room',
    difficulty: 'Medium',
    summary: 'Two women are dead in a locked Paris room. Six witnesses heard a voice. Each swears it spoke a different language.',
    brief: 'At three in the morning a scream wakes half a street in Paris. By the time the neighbours break in, the voices upstairs have stopped. A mother and daughter are dead, a fortune lies untouched, and the police have arrested the bank clerk who brought them the money.',
    detective: {
      name: 'C. Auguste Dupin',
      objective: 'Explain the locked room and free the bank clerk, Adolphe Le Bon.',
      win: 'The prefect has to listen as the sailor’s account fits every detail of the room. Le Bon walks free. The prefect’s parting advice is that you learn to mind your own business.',
      loss: 'The one witness who could settle the case slips away. At the prefecture the file closes on the bank clerk. From his cell, Le Bon can still hear the newspapers being sold.',
      scenes: [
        {
          place: 'Faubourg Saint-Germain',
          title: 'Four thousand francs',
          text: 'Le Bon once did you a kindness. Now the newspapers say he delivered two bags of gold to Madame L’Espanaye three days before her death.',
          speaker: 'Your companion',
          line: 'A bank clerk knows the value of gold. Surely that gives him a motive?',
          choices: [
            ['“Read me the inventory of the room.”', 'Two bags, four thousand francs in all, still lie on the boards. If the clerk wanted the gold, he forgot to take it.'],
            ['“Ask whether the clerk was paid well.”', 'A modest wage establishes neither theft nor murder. The answer may be in the room itself.'],
            ['“Find the name of the woman’s bank.”', 'The banker has already testified. He confirms only that she withdrew the money.']
          ],
          clue: 'The entire sum the clerk delivered was left behind.'
        },
        {
          place: 'The newspaper office',
          title: 'A chorus of experts',
          text: 'The witnesses agree on one gruff French voice. A second, shrill voice sounded Spanish to a Frenchman, French to a Dutchman and Italian to an Englishman.',
          speaker: 'Your companion',
          line: 'Whose ear are we to trust?',
          choices: [
            ['“Which words could each witness repeat?”', 'All can quote the Frenchman’s alarm. None can reproduce a syllable of the other voice. Each guessed a language he could not speak.'],
            ['“Trust the man who lives nearest.”', 'He heard it clearly but admits he knows no Spanish.'],
            ['“Find the nationality with the most votes.”', 'The tally produces six different answers and no common tongue.']
          ],
          clue: 'Only the gruff voice formed recognisable words.'
        },
        {
          place: 'Fourth-floor bedroom',
          title: 'The nail behind the bed',
          text: 'The doors were locked inside. Both rear windows have spring catches that fasten as they drop. Each also appears nailed shut. The police pulled hard on the first window and merely glanced at the second.',
          choices: [
            ['Feel the nail in the sash behind the bed.', 'The head comes away in your fingers. The break is rusty. When you lower the sash, the spring catches and the pieces meet perfectly.'],
            ['Lift the first window by its handles.', 'The nail holds firm. You have exactly repeated the police experiment.'],
            ['Look for the second window’s key.', 'There is no keyhole. The spring is released by pressure.']
          ],
          clue: 'The window behind the bed locks itself, and its nail broke long ago.'
        },
        {
          place: 'The rear alley',
          title: 'A gap in the air',
          text: 'A lightning rod runs up the wall five and a half feet from the window. A broad, slatted shutter hangs halfway open. A greasy ribbon lies at the foot of the rod.',
          choices: [
            ['Measure the gap with the shutter folded flat against the wall.', 'Barely two feet separate the rod from the slats. A powerful climber could seize the shutter and swing in over the bed.'],
            ['Measure the height of the front stairs.', 'The stairs end at the locked door. The open route lies on the other side of the house.'],
            ['Look for boot prints directly below the sill.', 'The paving gives you no prints. A climber need never have touched that spot.']
          ],
          clue: 'The rod and hinged shutter form a route for an exceptionally agile climber.'
        },
        {
          place: 'Dupin’s study',
          title: 'The shape of a hand',
          text: 'You lay out a tracing of the finger marks and a tuft of coarse tawny hair from Madame’s fist. Your companion cannot stretch his fingers to match the tracing. A volume of natural history lies open.',
          speaker: 'Your companion',
          line: 'What could climb like that, cry out without words and leave such a mark?',
          choices: [
            ['“Compare the hand of the Bornean orangutan.”', 'The thumb, the span, the colour of the hair. Every detail agrees. But an ape did not cry out in French.'],
            ['“It took two men working together.”', 'The tracing shows one continuous grip. A second set of hands would leave a second set of marks.'],
            ['“Try the hand of a professional acrobat.”', 'Even bent around a cylinder the size of a neck, the marks exceed the reach of a human hand.']
          ],
          clue: 'An orangutan accounts for the second voice, the reach and the strength.'
        },
        {
          place: 'The shipping press',
          title: 'The man at the window',
          text: 'The ribbon from the alley was used to tie back hair. Its knot is peculiar to sailors on Maltese ships. An exotic animal would be worth a fortune to a poor seaman.',
          choices: [
            ['Advertise a found orangutan in the shipping paper.', 'You give a distant park as the place of capture and mention a Maltese vessel. That evening a heavy foot pauses on your stairs.'],
            ['Print the sailor’s description under “Wanted for murder”.', 'A man who cried out in horror may be a witness. Such a headline will send him straight to sea.'],
            ['Offer a reward for the missing ribbon.', 'You have the ribbon already. Its owner has no reason to come for a few inches of silk.']
          ],
          clue: 'The hair ribbon ties a sailor to the rod. The advertisement draws him out.'
        },
        {
          place: 'Dupin’s study',
          title: 'Any reward in reason',
          text: 'The sailor claims the animal. When you mention the Rue Morgue he turns white and grips his stick. His fear is genuine. So were the French cries of alarm.',
          speaker: 'The sailor',
          line: 'I can pay for your trouble, sir. What do you want of me?',
          choices: [
            ['“Your account of that night. An innocent man sits in prison.”', 'He tells you how the ape escaped with his razor. He watched from the rod, helpless across the gap, as the animal imitated a barber. The French cries were his.'],
            ['“A confession that you killed both women.”', 'He opens his hands. They cannot match the marks you traced.'],
            ['“Name the foreigner who was with you.”', 'The sailor shakes his head. Only one of the voices belonged to a man.']
          ],
          clue: 'The sailor saw the attack through the window. His testimony clears Le Bon.'
        }
      ]
    },
    perpetrator: {
      name: 'The French sailor',
      objective: 'Recover your escaped animal and avoid taking the blame for two deaths.',
      win: 'Your account frees the bank clerk and clears your own name. You catch the orangutan yourself some days later. The Jardin des Plantes pays handsomely for it, but you never again keep a razor by the glass.',
      loss: 'Dupin pieces together your part in the night’s events without you. By the time you try to explain, the prefect has your name, your ribbon and an order to hold you for questioning.',
      scenes: [
        {
          place: 'Your lodgings',
          title: 'The open closet',
          text: 'You return from a night ashore to find the orangutan you brought from Borneo sitting at your mirror. Its cheeks are white with soap. It holds your open razor. You reach for the whip and it bolts.',
          choices: [
            ['Keep it in sight as it runs through the streets.', 'It pauses at every corner, waiting until you almost catch up. At three it stops under a single lit window.'],
            ['Wait at the mirror for it to finish shaving.', 'The animal has taken the razor out into Paris. The sound of its feet is fading.'],
            ['Head for the ship where you first housed it.', 'A sight of tawny fur down an alley proves it is heading inland.']
          ],
          clue: 'The animal has learned to copy the motion of shaving.'
        },
        {
          place: 'Behind the Rue Morgue',
          title: 'One light burning',
          text: 'The ape races up a lightning rod, swings from a shutter and vanishes through a fourth-floor window. You hear two women inside. The street door is locked.',
          choices: [
            ['Climb the rod to see where the animal went.', 'At window height you can just see over the bed. The shutter has swung away. The distance is too great for a sailor’s arms.'],
            ['Run to the roof by the indoor staircase.', 'The house is fastened from within. Your pounding brings no one to the door.'],
            ['Keep watch on the windows across the alley.', 'A scream comes from the room directly above you. The ape never crossed the alley.']
          ],
          clue: 'You could see the room from the rod but could not reach it.'
        },
        {
          place: 'Outside the window',
          title: 'The terrible imitation',
          text: 'The razor flashes near a woman’s face. Her screams turn play into panic. You cry out in French. Both women fall still. The animal sees you and rushes towards the window.',
          choices: [
            ['Slide down the rod and get clear of the window.', 'You reach the ground shaking. Halfway home you discover that the ribbon from your hair is gone.'],
            ['Step across to the sill.', 'Your hand closes on air. The shutter is out of reach.'],
            ['Call to the men running up the stairs to open the door for you.', 'The door is on the far side of the room. The men on the stairs cannot see you.']
          ],
          clue: 'Your cry and the knotted hair ribbon could put you at the scene.'
        },
        {
          place: 'A dockside café',
          title: 'A notice in the paper',
          text: 'A bank clerk has been arrested. Beside the shipping news you find a notice about a captured orangutan. The writer says its owner sails on a Maltese vessel. Your ribbon bears the fleet’s distinctive knot.',
          choices: [
            ['Call at the address to learn how much the writer knows.', 'You nearly turn back on the stairs. Then you think of the clerk in his cell and knock. A gentleman called Dupin bids you enter.'],
            ['Ask the editor to find an unnamed bank clerk.', 'The clerk’s name and whereabouts are already in print. The mystery is who recognised your ship.'],
            ['Search the park named in the notice.', 'The notice says the animal has been removed. The finder gives his address in town.']
          ],
          clue: 'The finder knows your ship. He may know where you lost the ribbon.'
        },
        {
          place: 'Dupin’s study',
          title: 'A very fine animal',
          text: 'There is no sound of an animal anywhere in the apartment. Dupin invites you to sit. A second man watches you over the edge of his book.',
          speaker: 'Dupin',
          line: 'A splendid creature. How old would you say he is?',
          choices: [
            ['“Four or five at most. Are you keeping him here?”', '“At a stable nearby,” says Dupin. “You can identify him, I suppose?” He has yet to offer you a glimpse of the animal.'],
            ['“You saw him at the window. You tell me.”', '“What window?” He leans forward. You have mentioned the one place you wished to keep out of this.'],
            ['“Old enough to answer you in French.”', 'The second man lowers his book and asks whether you often speak for your pet.']
          ],
          clue: 'Dupin claims to have the animal at a stable, but you have seen no proof.'
        },
        {
          place: 'Dupin’s study',
          title: 'The price of a favour',
          text: 'Dupin says he will be sorry to part with such a valuable animal. The notice promised its return on payment of expenses. You need to discover his real price.',
          speaker: 'Dupin',
          line: 'It has taken a little trouble, you understand.',
          choices: [
            ['“Of course. What reward would you consider fair?”', 'Dupin locks the door. “Only the truth about the Rue Morgue.” He knows the knot, the climb and the voice.'],
            ['“The bank will reimburse you.”', 'He asks what connection you have with the bank. You have none.'],
            ['“Keep him, then.”', 'Dupin wonders aloud why a sailor would give away a fortune after coming all this way.']
          ],
          clue: 'Dupin wants testimony. His offer of a captured animal was a lure.'
        },
        {
          place: 'Dupin’s study',
          title: 'One voice too many',
          text: 'Dupin lays a drawing on the table. The finger marks are far wider than your own. He knows you could not have made them. The clerk, he says, is still behind bars.',
          speaker: 'Dupin',
          line: 'Tell me how a French voice came to be heard in a room no man could enter.',
          choices: [
            ['“I cried out from the rod. I saw it all from there.”', 'You tell him about the mirror, the razor and the reach of the shutter. Every detail can be checked from the alley. Dupin turns the key and opens the door.'],
            ['“I went in and tried to save them.”', 'He asks you to span the gap to the shutter. You know you could never do it.'],
            ['“The animal spoke the words itself.”', 'The witnesses recognised a man’s voice speaking French. Your animal could imitate a gesture, never a sentence.']
          ],
          clue: 'Your position outside the window explains how you witnessed the attack.'
        }
      ]
    }
  },
  {
    // https://www.gutenberg.org/ebooks/863
    id: 'styles',
    title: 'The Mysterious Affair at Styles',
    author: 'Agatha Christie',
    year: 1920,
    genre: 'Country house',
    difficulty: 'Hard',
    summary: 'A wealthy woman dies behind a bolted door. At breakfast, the whole household seems to agree on the murderer.',
    brief: 'It is a stifling July at Styles Court. Emily Inglethorp has married a much younger man, to the dismay of her family. After a bitter quarrel, she asks for a fire in her bedroom. By dawn she is dead. A Belgian refugee in the village is about to receive an early visitor.',
    detective: {
      name: 'Hercule Poirot',
      objective: 'Find the proof that will keep the wrong man from hanging.',
      win: 'You read out the letter. Alfred’s hand reaches for your throat before Japp catches his arm. Evelyn Howard makes no move at all. That evening John Cavendish comes home to his wife.',
      loss: 'The jury retires while you are still a link short. When at last you return to Styles, the paper you need is ash. Two people who made a great show of hating each other are free to meet again.',
      scenes: [
        {
          place: 'Emily’s bedroom',
          title: 'A fire in July',
          text: 'You straighten the ornaments on the mantel. In the grate lies a curl of heavy paper with a fragment of legal print. The bedroom is oppressively hot.',
          speaker: 'Dorcas, the maid',
          line: 'I told her it was the hottest day we’d had. But a fire she would have.',
          choices: [
            ['“Was anyone called in to witness a signature yesterday?”', 'Two gardeners signed a fresh will. Emily ordered the fire herself, hours later. What changed her mind?'],
            ['“Who first noticed a chill in the room?”', '“Nobody, sir. We could have baked bread in here.”'],
            ['“Did anyone bring the newspapers upstairs?”', 'The fragment is much heavier than newsprint. Part of the word “testament” survives.']
          ],
          clue: 'Emily had both the means and the wish to destroy her new will.'
        },
        {
          place: 'The boudoir',
          title: 'Two shocks',
          text: 'Dorcas heard her mistress quarrel with a man through a closed door at four. An hour later Emily was alone, staring at a paper and speaking of scandal between husband and wife.',
          speaker: 'Dorcas',
          line: 'Naturally I took it she’d been having words with Mr Inglethorp.',
          choices: [
            ['“Did you actually hear the gentleman’s voice?”', '“Only hers, sir.” The man might have been her stepson John. The paper in her hand came later.'],
            ['“So she quarrelled with Alfred about the paper?”', 'Dorcas repeats the times. An hour separates the row from the sight of that paper.'],
            ['“Was the paper the will you witnessed?”', '“I signed nothing, sir. You’ll want the gardeners for that.”']
          ],
          clue: 'The quarrel at four and the discovery of a paper at five may be separate events.'
        },
        {
          place: 'Styles Court',
          title: 'A broken lock',
          text: 'You locked Emily’s dispatch case yourself this morning. Now its lock is forced. Annie was on the stairs until five minutes before you returned. Someone had very little time to find a paper and get rid of it.',
          choices: [
            ['Tell the household a document is missing.', 'Ten pairs of eyes begin to watch every visitor to the room. If the thief hid the paper here, retrieving it will be difficult.'],
            ['Keep the theft secret and leave the room open.', 'The thief could return at leisure for anything left behind. Time was your one advantage.'],
            ['Ask the locksmith to repair the case immediately.', 'A new lock will do nothing to protect a document already removed.']
          ],
          clue: 'The missing paper may still be in the room. The household is keeping watch.'
        },
        {
          place: 'The inquest',
          title: 'Ten missing days',
          text: 'Evelyn Howard, Emily’s companion and Alfred’s bitterest critic, left on July 6. She produces a letter from Emily dated July 17. Emily’s broad handwriting leaves generous gaps everywhere except between the 1 and the 7.',
          choices: [
            ['Check how the date reads without the crowded digit.', 'July 7. A letter of reconciliation the day after Evelyn left, made to look ten days newer. What did Emily really write on the seventeenth?'],
            ['Check whether Emily used a different surname.', 'The signature is quite genuine. Only the spacing of the date is strange.'],
            ['Compare the letter with Alfred’s signature.', 'The hand is Emily’s throughout most of the page. A single added stroke would tell you very little about Alfred.']
          ],
          clue: 'Evelyn has passed off an older letter as Emily’s last message.'
        },
        {
          place: 'The drawing room',
          title: 'The silent widower',
          text: 'The chemist swears Alfred bought poison at six on Monday. Five witnesses saw him walking Mrs Raikes home miles away at that hour. He refuses to mention her, even as Inspector Japp reaches for his warrant.',
          speaker: 'Inspector Japp',
          line: 'If he wants to go to prison so badly, why disappoint him?',
          choices: [
            ['“Give him his alibi now, before he can save it for trial.”', 'Japp folds the warrant. Alfred looks stricken. A public acquittal on a weak case was exactly what he wanted.'],
            ['“Let him deliver his surprise to the jury.”', 'A jury would clear him on the strength of five witnesses. He could count on that verdict to protect him.'],
            ['“The chemist’s word outweighs five witnesses.”', 'The chemist can swear to a beard and a manner of walking. Both can be imitated.']
          ],
          clue: 'Alfred wanted the case against him heard before the real evidence surfaced.'
        },
        {
          place: 'Leastways Cottage',
          title: 'A family resemblance',
          text: 'The purchaser had Alfred’s stride and a low voice. The signature imitates John Cavendish’s hand. Evelyn is Alfred’s cousin, matches his build and gait, and has already produced one altered document.',
          speaker: 'Captain Hastings',
          line: 'But Evelyn would see Alfred hanged tomorrow. She tells us so at every meal.',
          choices: [
            ['“Who benefits if we believe they would never speak?”', 'Hastings goes quiet. An accomplice posing as an enemy could accuse Alfred, help him win an acquittal and leave John to take the blame.'],
            ['“Then John must have signed his own name.”', 'The name in the register is Alfred’s. Only the handwriting looks like John’s.'],
            ['“The purchase proves the poison came from that shop.”', 'Emily’s own medicine already contained the poison in small prescribed amounts. The purchase could be a decoy.']
          ],
          clue: 'Evelyn could have played Alfred at the shop and copied John’s handwriting.'
        },
        {
          place: 'London',
          title: 'A trembling hand',
          text: 'John is on trial. You have traced the fatal dose to Emily’s tampered medicine, but lack proof linking the two conspirators. Hastings remembers your hands shaking when you straightened the bedroom ornaments after the theft.',
          speaker: 'Captain Hastings',
          line: 'I’ve never seen you so upset by a crooked ornament.',
          choices: [
            ['“But I had already put them straight that morning!”', 'Somebody disturbed the mantel during those five minutes. You seize your hat and catch the first train back to Styles.'],
            ['“Perhaps I was feverish in the heat.”', 'That might explain a shaky hand. It cannot explain why the ornaments needed your attention twice.'],
            ['“It was the sight of the burnt will.”', 'You found that fragment on your first visit. Hastings is describing the second.']
          ],
          clue: 'Someone touched the mantel between your two visits, when the paper vanished.'
        },
        {
          place: 'Emily’s bedroom',
          title: 'The last link',
          text: 'Two candlesticks and a vase of paper spills stand on the mantel. The spills are narrow twists of scrap paper used to light fires. The thief had no time to burn a letter.',
          choices: [
            ['Unroll the spills and match the torn edges.', 'Strip by strip you recover a letter in Alfred’s hand, addressed to Evelyn. It mentions a delay of one night, Emily’s medicine and the lovers’ future together.'],
            ['Recover the letter from the ashes of the will.', 'The will burned before Emily died. The letter was still in the case the following morning.'],
            ['Look under the dispatch case for a duplicate.', 'The case stands well away from the mantel. Moving it would not have disturbed the ornaments.']
          ],
          clue: 'Alfred’s letter to Evelyn connects the lovers to the tampered medicine.'
        }
      ]
    },
    perpetrator: {
      name: 'Alfred Inglethorp',
      objective: 'Keep your alliance with Evelyn secret until John’s trial ends.',
      win: 'The jury returns before Poirot finds the letter. In this ending John is convicted. Weeks later a little paper twist vanishes from the mantel at Styles, and Evelyn finally permits herself to write to you.',
      loss: 'Poirot asks the family to sit down. You hear your own words read aloud, beginning with a name you have taken such pains never to say tenderly. Evelyn cannot bring herself to look at you.',
      scenes: [
        {
          place: 'Styles Court',
          title: 'An excellent enemy',
          text: 'Evelyn Howard, your cousin and secret love, has quarrelled with Emily and left the house. She has made everyone believe she despises you. Your wife’s medicine has already been tampered with.',
          speaker: 'Captain Hastings',
          line: 'Miss Howard spoke rather freely about your reasons for marrying, I gather?',
          choices: [
            ['“She has always been determined to think the worst of me.”', 'Hastings looks away in embarrassment. The household accepts that you and Evelyn are on the worst possible terms.'],
            ['“Evelyn has done everything I asked of her.”', 'Hastings wants to know what you could possibly have arranged together.'],
            ['“I must write to her every day to make peace.”', 'Correspondence with the woman who accuses you would attract exactly the wrong kind of interest.']
          ],
          clue: 'Your safest public role is Evelyn’s aggrieved enemy.'
        },
        {
          place: 'The village road',
          title: 'Six on Monday',
          text: 'At six, someone with your build and beard will be seen in the village chemist’s. The plan depends on proving at trial that you were miles away. Mrs Raikes is walking back to Abbey Farm.',
          choices: [
            ['Escort Mrs Raikes along the busy farm road.', 'Five people pass you on the way. Evelyn’s hints about a scandal will explain why you hesitate to name your companion.'],
            ['Return to Styles by the deserted woodland path.', 'There is nobody on the path to remember the hour.'],
            ['Call on the chemist to check the time.', 'The man behind the counter would see two Alfred Inglethorps at once.']
          ],
          clue: 'Five witnesses can put you far from the shop. Keep them in reserve for the trial.'
        },
        {
          place: 'Your writing desk',
          title: 'A day late',
          text: 'Emily skipped last night’s medicine. You begin a letter to Evelyn explaining the delay. Before you finish, Emily’s footsteps sound at the door. The ink is still wet.',
          speaker: 'Emily Inglethorp',
          line: 'Alfred? I thought you had gone out.',
          choices: [
            ['“Just going, my dear.” Close the desk and take a walk.', 'You lock the desk and leave. When you return, the letter has gone. Emily must have found a key.'],
            ['“Come and put your name to this, my dear.”', 'The unfinished page describes your hopes of a life with Evelyn. You draw it back just in time.'],
            ['“I’m writing to Evelyn about last night.”', 'Emily asks why you would confide in the woman who has spent weeks attacking you.']
          ],
          clue: 'Emily may have locked the unfinished letter among her private papers.'
        },
        {
          place: 'Emily’s bedroom',
          title: 'Five minutes alone',
          text: 'By morning Emily is dead. You find your letter in her dispatch case. Footsteps approach. Every scrap in the wastebasket will be examined. On the mantel stands a vase of twisted paper firelighters.',
          choices: [
            ['Hide the letter among the paper twists.', 'You barely set the vase back before the footsteps reach the landing. From the passage you hear Poirot fussing over the ornaments.'],
            ['Slip the letter into the wastebasket.', 'A maid arrives with instructions to save the entire contents for inspection.'],
            ['Carry the open page out past the solicitor.', 'He knows what Emily kept in the case and asks what you are reading.']
          ],
          clue: 'The letter is in the spill vase. Poirot has noticed the mantel is out of order.'
        },
        {
          place: 'The inquest',
          title: 'A question of honour',
          text: 'The chemist has identified you as the buyer. Your scheme requires a trial before you produce the witnesses who can overturn that testimony.',
          speaker: 'The coroner',
          line: 'Can you account for your movements at six on Monday evening?',
          choices: [
            ['“I must decline to answer.”', 'The room stirs. Japp looks satisfied. A small Belgian in the front row studies you with sudden interest.'],
            ['“Mrs Raikes can tell you precisely where I was.”', 'That would end the case before you could obtain the acquittal you planned.'],
            ['“I was quite alone on the woodland path.”', 'Five witnesses are ready to contradict you. You will need them to be believed later.']
          ],
          clue: 'You have invited an arrest. Poirot appears to understand why.'
        },
        {
          place: 'The drawing room',
          title: 'An unwelcome rescue',
          text: 'Poirot names all five witnesses before Japp can arrest you. Your first plan has failed. Evelyn has been spreading rumours about you and the farmer’s wife for weeks.',
          speaker: 'Inspector Japp',
          line: 'Why on earth let us think you a murderer when Mrs Raikes could clear you?',
          choices: [
            ['“I couldn’t bear more gossip with Emily barely cold.”', 'Japp glances at Evelyn. You give her a look of deep resentment. For now the inspector accepts your explanation.'],
            ['“I had my reasons for wanting a trial.”', 'Poirot starts to smile. Japp asks you to explain exactly what you hoped a jury would do.'],
            ['“Evelyn said you would never find the witnesses.”', 'That would require a private conversation with your bitterest enemy.']
          ],
          clue: 'The gossip provides a temporary excuse, but Poirot has spoiled the planned acquittal.'
        },
        {
          place: 'The west wing',
          title: 'Ten pairs of eyes',
          text: 'Poirot has told everyone about the forced dispatch case. Every time you take the stairs someone finds a reason to accompany you. Evelyn has no idea you ever wrote the letter.',
          choices: [
            ['Leave Styles without trying to retrieve it.', 'The first week passes. No one has found the paper. The police turn their attention to John Cavendish.'],
            ['Ask Evelyn in the hall to fetch the vase.', 'The maid pauses on the stairs. Nobody at Styles has heard you exchange a civil word in weeks.'],
            ['Ask the solicitor to bring you Emily’s firelighters.', 'He asks what possible bearing they could have on the estate.']
          ],
          clue: 'The letter can stay hidden only if nobody connects you to the vase.'
        },
        {
          place: 'The Old Bailey',
          title: 'Until the verdict',
          text: 'John stands accused. The prosecution says he wore a false beard and copied your appearance at the shop. Across the courtroom Evelyn starts towards you. Hastings is watching.',
          choices: [
            ['Turn away as if you cannot stand the sight of her.', 'Evelyn catches herself and passes without a word. Hastings turns back to the jury. For once he has no small observation to offer his friend.'],
            ['Take her hand under cover of the crowd.', 'Hastings has spent weeks hearing her denounce you. He stares at your joined hands.'],
            ['Whisper a reminder about the bedroom mantel.', 'Evelyn looks puzzled. At the word “mantel” Hastings lifts his head in sudden recognition.']
          ],
          clue: 'Your public estrangement has survived to the end of John’s trial.'
        }
      ]
    }
  }
]
