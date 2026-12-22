// Shared vocabulary for generation, imports and older cases.
const settings = {
  study: /\b(?:study|library|libraries|reading room|baker street|bookshop|archives?)\b/i,
  hall: /\b(?:hall|lobby|hotel|inn|tavern|ballroom|reception|salon|dining room|drawing room|parlou?r|manor|mansion|castle|palace|theat(?:re|er))\b/i,
  street: /\b(?:streets?|lanes?|avenue|alley|square|traffic|railway|station|market|pavement|sidewalk|city|town|london|paris)\b/i,
  moor: /\b(?:moors?|moorland|heath|dartmoor|marsh|bog|mire|fields?|meadow|cliff|woods?|forest|hillside|roads?|highway|mountain|valley|wilderness)\b/i,
  garden: /\b(?:gardens?|greenhouse|lawn|orchard|grounds|terrace|courtyard|park|hedge|patio|conservatory|verandah?|arbour|country house)\b/i,
  chamber: /\b(?:bedroom|bedchamber|guest room|sitting room|attic|garret|dressing room|nursery|lodgings|bedside|chamber|apartment|cottage|cabin)\b/i,
  office: /\b(?:offices?|police station|scotland yard|post office|bank|laboratory|workshop|courtroom|surgery|clinic|bureau|desk)\b/i,
  water: /\b(?:waterside|waterfront|riverside|riverbank|rivers?|canal|lakes?|boats?|ships?|docks?|harbou?r|quay|wharf|piers?|port|seaside|beach|coast|shore|bay|ocean|sea|steamer)\b/i
}
const evidence = {
  newspaper: [/\b(?:newspapers?|gazette|newsprint|headlines?|press clippings?)\b/i, 'Check when the news became public.'],
  letter: [/\b(?:letters?|envelopes?|telegrams?|postcards?|messages?|ransom notes?)\b/i, 'Who could know the contents?'],
  book: [/\b(?:books?|volumes?|ledger|register|diary|journal)\b/i, 'Who could check this record?'],
  notebook: [/\b(?:notebooks?|pocketbooks?|notes?|memo|sketchbook)\b/i, 'Which details can you check?'],
  portrait: [/\b(?:portraits?|paintings?|canvas)\b/i, 'Which detail would identify the subject?'],
  map: [/\b(?:maps?|floor plans?|street plans?|charts?)\b/i, 'Trace the route in your mind.'],
  boot: [/\b(?:boots?|shoes?|slippers?)\b/i, 'What connects these to their owner?'],
  bottle: [/\b(?:bottles?|vials?|phials?|flasks?|decanters?)\b/i, 'Who could have handled the contents?'],
  cup: [/\b(?:cups?|mugs?|teacups?|goblets?|tumblers?|wineglasses?)\b/i, 'Who was close enough to touch it?'],
  cane: [/\b(?:canes?|walking sticks?|umbrellas?)\b/i, 'Does it tell you who passed this way?'],
  clock: [/\b(?:clocks?|timepieces?|pocket watches|pocket watch|wristwatch)\b/i, 'Does the timing fit the account?'],
  key: [/\b(?:keys?|keyholes?|padlocks?|locksmith|door lock)\b/i, 'Who had access?'],
  jewel: [/\b(?:jewels?|jewellery|jewelry|gems?|diamonds?|rubies|ruby|emeralds?|sapphires?|pearls?|brooch|necklace|pendant|signet ring)\b/i, 'Who last had it in sight?'],
  case: [/\b(?:suitcases?|briefcases?|luggage|valise|trunk|travelling case|traveling case)\b/i, 'Who could have carried this away?'],
  fabric: [/\b(?:fabric|cloth|silk|coats?|jackets?|dresses|dress|skirts?|gowns?|nightgowns?|shirts?|handkerchiefs?|scarves|scarf|shawl|tweed|sleeves?)\b/i, 'What might it tell you about its owner?'],
  lantern: [/\b(?:lanterns?|lamps?|gaslight|torch)\b/i, 'How far could someone see by this light?'],
  footprint: [/\b(?:footprints?|paw prints?|boot prints?|shoe prints?|tracks|footmarks?)\b/i, 'Consider which way the trail leads.'],
  flower: [/\b(?:flowers?|bouquet|petals?|roses|lilies|blossoms?|orchids?|violets)\b/i, 'Why might this detail matter here?'],
  knife: [/\b(?:knife|knives|daggers?|blades?|razors?)\b/i, 'What connects this to a person?'],
  rope: [/\b(?:rope|cord|twine|noose|knots?|chains?)\b/i, 'What could this have held in place?'],
  hat: [/\b(?:hats?|caps?|bonnets?|headgear|fedora)\b/i, 'How well could you recognise the wearer?'],
  box: [/\b(?:box|boxes|caskets?|parcels?|packages?|crates?)\b/i, 'Who knew what was inside?'],
  glass: [/\b(?:lens|magnifier|magnifying glass|eyeglasses|spectacles)\b/i, 'What would a closer look tell you?'],
  glove: [/\b(?:gloves?|mittens?)\b/i, 'What could identify the wearer?'],
  pistol: [/\b(?:pistols?|revolvers?|guns?|rifles?|handguns?)\b/i, 'Who was near enough to use it?'],
  ticket: [/\b(?:tickets?|boarding passes|boarding pass|train fare)\b/i, 'Compare the route with the time available.'],
  window: [/\b(?:windows?|windowpanes?|casements?|windowsills?|shutters?)\b/i, 'What could be seen from this position?'],
  bell: [/\b(?:bells?|doorbells?|bellpull|bell cord)\b/i, 'Who could have heard it?'],
  ash: [/\b(?:ash|ashes|ashtray|soot|cinders?|cigars?|cigarettes?)\b/i, 'How long might this have been here?'],
  candle: [/\b(?:candles?|candlesticks?|candlelight|wicks?)\b/i, 'Consider how the light changes the scene.'],
  photo: [/\b(?:photographs?|photos?|snapshots?|negatives?|daguerreotypes?)\b/i, 'Who could confirm when it was taken?'],
  money: [/\b(?:money|cash|coins?|banknotes?|bank notes?|pounds|dollars|shillings?|cheques?|guineas?|wages)\b/i, 'Who stands to gain?'],
  dog: [/\b(?:dogs?|hounds?|bloodhounds?|mastiffs?|puppies|puppy|spaniels?|terriers?)\b/i, 'What could have caught its attention?'],
  stone: [/\b(?:rocks?|stones?|boulders?|pebbles?|granite)\b/i, 'What can you tell about the ground here?']
}
export const roomIds = Object.freeze(Object.keys(settings))
export const propIds = Object.freeze(Object.keys(evidence))

// Treat imported text as plain text. The UI escapes it at render time.
const clean = v => typeof v === 'string'
  ? v.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim() : ''
function short(value, limit) {
  const s = clean(value)
  if (s.length <= limit) return s
  const start = s.slice(0,limit-1).replace(/[\ud800-\udbff]$/,'')
  const cut = start.lastIndexOf(' ')
  return (cut > limit / 2 ? start.slice(0,cut) : start).trimEnd() + '…'
}

// Rebuild a world from known fields only. An incomplete world can use the
// same local layout as an older case without losing the rest of the story.
export function readWorld(raw, speaker, player) {
  if (!roomIds.includes(raw?.room) || !Array.isArray(raw.items) || raw.items.length !== 2) return
  const goal = short(raw.goal,55), intro = short(raw.intro,115), exit = short(raw.exit,40)
  if (!goal || !intro || !exit) return
  const items = []
  for (const item of raw.items) {
    if (!Array.isArray(item) || item.length !== 3 || !propIds.includes(item[0])) return
    const label = short(item[1],30), observation = short(item[2],155)
    if (!label || !observation) return
    items.push([item[0],label,observation])
  }
  if (items[0][0] === items[1][0]) return
  const gate = clean(speaker) && raw.gate === 'first' ? 'first' : 'both'
  const world = {room:raw.room,goal,intro,items,gate,exit}
  if (Array.isArray(raw.extra) && raw.extra.length === 2) {
    const name = short(raw.extra[0],40), quote = short(raw.extra[1],145)
    const taken = [speaker,player].map(v=>short(v,40).toLowerCase())
    if (name && quote && !taken.includes(name.toLowerCase())) world.extra = [name,quote]
  }
  return world
}

// Keep the matched words in a verbatim excerpt, even at the end of a long line.
function excerpt(text, match, limit) {
  if (text.length <= limit) return text
  let start = Math.max(0,match.index - Math.floor((limit - match[0].length) / 2))
  start = Math.min(start,text.length - limit + 2)
  if (start && text[start-1] !== ' ') {
    const space = text.indexOf(' ',start)
    if (space !== -1 && space < match.index) start = space+1
    else if (/[\udc00-\udfff]/.test(text[start])) start--
  }
  return short((start ? '…' : '') + text.slice(start),limit)
}

function roomFor(...parts) {
  for (const text of parts) {
    // Prefer a specific setting, e.g. "police station" over "station".
    const found = roomIds.map(room=>[room, text.match(settings[room])])
      .filter(([,m])=>m).sort((a,b)=>a[1].index-b[1].index || b[1][0].length-a[1][0].length)
    if (found.length) return found[0][0]
  }
  return 'study'
}

function inspectables(parts) {
  const items = []
  for (const text of parts) {
    const hits = propIds.map(prop=>[prop, text.match(evidence[prop][0])])
      .filter(([,m])=>m).sort((a,b)=>a[1].index-b[1].index)
    for (const [prop,match] of hits) {
      if (items.some(([id])=>id===prop)) continue
      if (/^note$/i.test(match[0]) && !/\b(?:a|the|his|her|your|my|this|that|brief|short|written|folded) $/i.test(text.slice(0,match.index))) continue
      const label = match[0][0].toUpperCase()+match[0].slice(1)
      const question = evidence[prop][1]
      const passage = excerpt(text,match,152-question.length)
      items.push([prop,label,'“'+passage+'” '+question])
      if (items.length === 2) return items
    }
  }
  return items
}

// A short excerpt may contain no visible object at all. In that case
// point the reader to a concrete feature of the passage, without adding one.
function readingNote(text, backwards) {
  if (text.endsWith('?')) return backwards
    ? 'What earlier remark would prompt this question?'
    : 'Look for a reply that addresses the question directly.'
  const time = text.match(/\b(?:yesterday|tomorrow|tonight|morning|afternoon|evening|midnight|later|earlier|before|after|(?:at|it was|it is) (?:\d{1,2}(?:[.:]\d\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve))\b/i)
  if (time) return 'Use “'+time[0]+'” to place this moment in time.'
  const reference = text.match(/\b(?:them|him|her|they|she|he)\b/i)
  if (reference) return 'What does “'+reference[0]+'” refer to here? Check that the words on either side of the gap fit together.'
  return backwards ? 'Which line would lead directly into these words?' : 'What does the last line leave unanswered?'
}

// Only the current passage is fair game. Quick Read stores its missing
// line in the clue, so neither clues nor choices are used for scenery.
export function customWorld(scene, index, track) {
  const saved = readWorld(scene.world,scene.speaker,track?.name)
  if (saved) return saved
  const text = clean(scene.text), line = clean(scene.line), place = clean(scene.place)
  const speaker = clean(scene.speaker)
  const backwards = track?.objective === 'Anticipate the evidence by tracing each statement back one step.'
  const quick = backwards || track?.objective === 'Find the next line and piece together the evidence.'
  const filler = quick && /^(?:Pick up the exchange at this line\.|Trace these words back to the missing line\.)$/.test(text)
  const context = filler ? '' : text
  const room = roomFor(place,context,line)
  const items = inspectables([context,line])
  const focus = items[0]?.[1].toLowerCase()
  const passage = context || line || clean(scene.title) || place
  let goal
  if (quick) goal = backwards ? 'Find the line just before this passage.' : 'Find the line that comes next.'
  else if (speaker) goal = focus ? 'Ask about the '+focus+'.' : 'Question '+short(speaker,40)+'.'
  else goal = focus ? 'Examine the '+focus+' for a lead.' : 'Piece together the evidence.'
  if (!items.length) {
    const label = line ? 'Spoken words' : 'Passage'
    const entry = line || passage
    items.push(['book',label,entry ? '“'+short(entry,153)+'”' : 'Read the account closely.'])
  }
  if (items.length < 2) {
    const note = quick
      ? readingNote(line || passage, backwards)
      : speaker ? 'Separate what the speaker saw from what they believe.' : 'Which facts can you verify from the scene?'
    items.push(items[0][0]==='notebook' ? ['glass','Closer look',note] : ['notebook','Field notes',note])
  }
  const final = index === track?.scenes?.length-1
  const exit = final ? 'Close the case' : quick ? 'Turn to the next passage' : 'Follow the next lead'
  return { room, goal, intro:short(passage,115) || goal, items, gate:speaker ? 'first' : 'both', exit }
}
