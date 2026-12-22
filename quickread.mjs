// A local close-reading game. Every option is a passage from the source.
// No attempt is made to guess who committed a crime or to invent dialogue.
const report = '(?:said|asked|answered|replied|cried|whispered|shouted|called|muttered|remarked|added|exclaimed|demanded|inquired|continued|repeated|insisted|suggested|told me|began)';
const person = '(?:(?:(?:Mr|Mrs|Dr|Ms|Prof)\\.? |(?:Inspector|Miss|Sir|Detective|Sergeant|Lady|Lord|Captain) )?[A-Z][a-zA-Z’\\-]+(?: [A-Z][a-zA-Z’\\-]+)?|he|she|I|the [a-z]+)';
const attribution = '(?:(' + person + ') ' + report + '|' + report + ' (' + person + '))';
const beforeSpeech = new RegExp('(?:^|[.?!] )' + attribution + '[,:] ?$');
const afterSpeech = new RegExp('^ ?' + attribution + '[.,!?]?(?= |$)');
const evidence = /\b(?:alibi|track|footprint|fingerprint|print|blood|murder|letter|note|telegram|message|paper|glass|lock|key|knife|weapon|gun|revolver|pistol|poison|body|wound|victim|suspect|witness|clue|proof|evidence|secret|lie|confession|truth|crime|theft|jewel|diamond|watch|clock|case|safe|drawer|bag|box|envelope|window|door|gate|garden|library|study|cellar|stairs|train|carriage|station|shadow|light|sound|voice|photograph|picture|money|scream|coat|ring|handkerchief|boot)s?\b/i;
const action = /\b(?:opened|entered|found|noticed|followed|looked|saw|heard|discovered|pointed|vanished|hid|recognized|took|searched|closed|left|walked|turned|arrested|revealed|caught|returned|stole|broke|dropped|ran|escaped|knew|realized)\b/i;
const speech = /“([^“”]{1,2500})”|"([^"]{1,2500})"|(?:^|\s)['‘]((?:[^'‘’]|['’](?=[A-Za-z])){1,2500})['’]/g;
const short = (s, n = 148) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';
const key = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

function chapters(text) {
  text = text.replace(/\r\n?/g, '\n');
  const start = text.match(/^\*{3} *START OF (?:THE |THIS )?PROJECT GUTENBERG.*$/im);
  if (start) text = text.slice(start.index + start[0].length);
  text = text.split(/^\*{3} *END OF (?:THE |THIS )?PROJECT GUTENBERG/im, 1)[0];
  const parts = [{ label: '', lines: [] }];
  for (let line of text.replace(/([a-z])-\n(?=[a-z])/g, '$1').split('\n')) {
    line = line.trim().replace(/^#{1,6}\s+/, '');
    if (!line || /^\d{1,5}$/.test(line)) continue;
    const heading = line.match(/^(chapter|book|part|act)\s+([0-9]+|[IVXLCDM]+|one|two|three|four|five|six|seven|eight|nine|ten|[A-Z-]+teen|(?:twenty|thirty|forty|fifty)(?:-[A-Z]+)?)\b/i);
    if (heading && line.length <= 80 && !/[!?]/.test(line)) {
      const label = heading[1][0].toUpperCase() + heading[1].slice(1).toLowerCase() + ' ' + heading[2];
      parts.push({ label, lines: [] });
    } else if (!/^[A-Z0-9 ,:–—’'\-]{2,75}$/.test(line)) {
      parts[parts.length - 1].lines.push(line);
    }
  }
  if (parts.length > 1 && parts[0].lines.join(' ').length < text.length * 0.08) parts.shift();
  return parts;
}

function passages(text) {
  const all = [];
  for (const [chapter, { label, lines }] of chapters(text).entries()) {
    const body = lines.join(' ').replace(/\s+/g, ' ');
    function add(s, quote, speaker = '') {
      s = s.trim();
      if (!s || !/[a-zA-Z]/.test(s) || (!quote && s.split(' ').length < 2)) return;
      if (all.length > 60000) throw new Error('Choose a chapter or a shorter excerpt for Quick Read.');
      const display = short(s);
      all.push({ i: all.length, chapter, label, quote, speaker, raw: s,
        display: quote ? '“' + display + '”' : display,
        key: key(display), question: s.endsWith('?'), detail: s.match(evidence)?.[0].toLowerCase(),
        action: action.test(s), words: new Set(display.toLowerCase().match(/[a-z]{5,}/g) || []) });
    }
    function narration(s) {
      s = s.replace(/\b(Mr|Mrs|Dr|Ms|St|Prof|Capt|Col|Jr|Sr|Rev|Lt|[A-Z])\. /g, '$1∯ ')
        .replace(/([.?!…])\s+(?=[A-Z0-9])/g, '$1\n');
      for (const part of s.split('\n')) {
        const line = part.trim().replace(/∯/g, '.');
        if (/^[A-Z0-9]/.test(line) && !/[:,;—]$/.test(line)) add(line, false);
      }
    }
    let cursor = 0;
    for (const match of body.matchAll(speech)) {
      const words = (match[1] || match[2] || match[3]).trim();
      const start = match.index;
      const end = start + match[0].length;
      const prefix = body.slice(cursor, start).trimEnd();
      const intro = prefix.slice(-100).match(beforeSpeech);
      const tag = body.slice(end, end + 96).match(afterSpeech);
      // Leave quoted labels such as “The Rose” inside their original sentence.
      if (!intro && !tag && !/[.?!,…]$/.test(words) && start && /[a-z]$/.test(prefix)) continue;
      const who = tag || intro;
      const speaker = who && (who[1] || who[2]).replace(/^the /, 'The ');
      const skip = intro ? intro[0].replace(/^[.?!]/, '').length : 0;
      narration(skip ? prefix.slice(0, -skip).trimEnd() : prefix);
      add(words.replace(/,$/, '.'), true, speaker && !/^(?:he|she|I|He|She)$/.test(speaker) ? speaker : '');
      cursor = end + (tag?.[0].length || 0);
    }
    narration(body.slice(cursor));
  }
  return all;
}

function overlap(a, b) {
  let count = 0;
  for (const word of a.words) if (b.words.has(word) && ++count === 3) break;
  return count;
}

// Select one strong transition per stretch of the story. The two readers
// approach their missing passage from opposite sides of the same timeline.
function select(all, backwards, previous = []) {
  const links = [];
  for (let i = 1; i < all.length; i++) {
    const a = all[i - 1], b = all[i];
    if (a.chapter !== b.chapter || a.key === b.key) continue;
    const cue = backwards ? b : a, answer = backwards ? a : b;
    let score = overlap(a, b) * 2 + (a.detail ? 4 : 0) + (b.detail ? 4 : 0);
    if (a.quote && b.quote) score += a.question ? 14 : 8;
    if (answer.action) score += 3;
    if (answer.raw.length < 12 || answer.raw.length > 148) score -= 4;
    if (cue.raw.length > 260) score -= 5;
    if (previous.some(p => p.answer.i === answer.i || p.cue.i === answer.i)) score -= 9;
    links.push({ cue, answer, score });
  }
  const n = Math.min(links.length, 16, 5 + Math.floor(all.length / 10));
  const selected = [];
  for (let j = 0; j < n; j++) {
    const start = Math.floor(j * links.length / n), end = Math.floor((j + 1) * links.length / n);
    let best;
    for (let i = start; i < end; i++) {
      const link = links[i];
      if (selected.some(p => p.cue.key === link.cue.key || p.answer.key === link.answer.key)) continue;
      if (selected.length && link.cue.i - selected[selected.length - 1].cue.i < 3) link.score -= 6;
      if (!best || link.score > best.score) best = link;
    }
    if (best) selected.push(best);
  }
  return selected;
}

function alternatives(all, cue, answer, used) {
  const best = [];
  for (const other of all) {
    if (other.key === answer.key || other.key === cue.key || best.some(x => x.other.key === other.key)) continue;
    // Don't mark another real continuation of a repeated passage as wrong.
    const sibling = all[other.i + cue.i - answer.i];
    if (sibling?.key === cue.key) continue;
    let score = (other.quote === answer.quote ? 30 : 0) + (other.question === answer.question ? 6 : 0);
    if (other.speaker && other.speaker === answer.speaker) score += 3;
    if (other.chapter === answer.chapter) score += 2;
    if (used.has(other.key)) score -= 6;
    score += overlap(cue, other) * 2 + overlap(answer, other);
    score -= Math.abs(other.display.length - answer.display.length) / 16;
    if (Math.abs(other.i - answer.i) <= 2) score -= 5;
    if (best.length < 2 || score > best[1].score) {
      best.push({ score, other });
      best.sort((a, b) => b.score - a.score);
      best.length = Math.min(best.length, 2);
    }
  }
  return best.map(({ other }) => other);
}

function scenes(all, selected, backwards) {
  const used = new Set(selected.map(x => x.answer.key));
  const result = [];
  for (const { cue, answer } of selected) {
    const others = alternatives(all, cue, answer, used);
    if (others.length < 2) continue;
    others.forEach(x => used.add(x.key));
    const exchange = cue.quote && answer.quote;
    const prior = all[Math.min(cue.i, answer.i) - 1];
    const setup = prior?.chapter === cue.chapter && prior.key !== answer.key ? prior : null;
    const detail = cue.detail || setup?.detail;
    const title = detail ? 'The ' + detail : cue.speaker ? cue.speaker + ' speaks'
      : exchange ? 'The exchange' : backwards ? 'A missing step' : 'The next lead';
    const context = cue.raw.length <= 280 ? cue.raw : backwards ? short(cue.raw, 280) : '…' + cue.raw.slice(-265).replace(/^\S*\s/, '');
    const lead = setup ? setup.display + (backwards ? ' […]' : '') : '';
    const narration = cue.quote ? lead || (backwards ? 'Trace these words back to the missing line.' : 'Pick up the exchange at this line.')
      : (lead && context.length + lead.length < 320 ? lead + ' ' : '') + context;
    const continuation = all[Math.max(answer.i, cue.i) + 1];
    const extra = continuation?.chapter === answer.chapter && !used.has(continuation.key);
    const success = extra ? 'The account continues. ' + continuation.display
      : backwards ? 'The sequence holds. The detective finds no gap in your account.' : 'That fits the account. You enter the passage in your notebook.';
    const miss = other => {
      const when = other.i < answer.i ? 'earlier' : 'later';
      const where = other.label && other.chapter !== cue.chapter ? ' in ' + other.label : ' in the story';
      const whose = other.speaker ? other.speaker + ' says this' : other.quote ? 'That line is spoken' : 'That happens';
      return [other.display, whose + ' ' + when + where + '. ' + (backwards
        ? 'The detective spots the gap in your account.' : 'The trail goes cold. Check the order of events.')];
    };
    result.push({
      place: cue.label || (exchange ? 'Dialogue' : 'Story excerpt'), title,
      text: narration,
      ...(cue.quote ? { speaker: cue.speaker || 'Dialogue', line: context } : {}),
      choices: [[answer.display, success], ...others.map(miss)],
      clue: (answer.speaker ? answer.speaker + ' — ' : '') + answer.display
    });
  }
  return result;
}

export function quickRead(text, title) {
  const all = passages(text);
  const forward = select(all, false);
  const detective = scenes(all, forward, false);
  const perpetrator = scenes(all, select(all, true, forward), true);
  if (Math.min(detective.length, perpetrator.length) < 3) {
    throw new Error('Quick Read needs a longer English passage. Try a chapter with at least six different sentences or lines of dialogue.');
  }
  const opening=all.slice(0,4).map(x=>['study',x.label||'Opening pages',x.speaker||'',x.speaker||'Narrator',short(x.raw||x.display,220),'book'])
  return {
    title: short(title?.trim() || 'Untitled mystery', 85),
    author: 'From your book', genre: 'Close reading', difficulty: 'Medium',
    summary: 'Reconstruct the story from its own words, one missing passage at a time.',
    brief: 'Read selected passages in story order. As the detective, find the line that follows each one. As the perpetrator, work out what came just before it. Every option comes from the same book.',
    detective: {
      opening,name: 'Detective', objective: 'Find the next line and piece together the evidence.',
      win: 'Your notebook has every passage in order. The perpetrator’s version falls apart.',
      loss: 'Your notes have too many gaps. The perpetrator walks away.', scenes: detective
    },
    perpetrator: {
      opening,name: 'Perpetrator', objective: 'Anticipate the evidence by tracing each statement back one step.',
      win: 'You know the lead behind every question. The detective closes the notebook and lets you go.',
      loss: 'The detective catches another discrepancy. Your story has fallen apart.', scenes: perpetrator
    }
  };
}
