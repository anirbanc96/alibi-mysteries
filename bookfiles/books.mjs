// Text extraction runs on the reader's device. Uploaded markup is never rendered.
const MB = 1024 * 1024;
const MAX_TEXT = 3_000_000;
const PROTECTED = 'This book is protected. Please choose an unprotected copy.';
const TOO_LONG = 'This book is too long. Choose an excerpt under 3 million characters.';
const TOO_COMPLEX = 'This book is too large to unpack. Try a shorter excerpt or a plain text file.';
class BookError extends Error {}

export async function readBook(file) {
  const type = file?.name?.split('.').pop().toLowerCase();
  if (!['txt', 'md', 'epub', 'docx', 'pdf'].includes(type)) {
    throw new BookError('Choose a TXT, MD, EPUB, DOCX or PDF file.');
  }
  if (!file.size) throw new BookError('That file is empty. Choose another copy.');
  if (file.size > 20 * MB) throw new BookError('Choose a file of 20 MB or less.');

  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    let text;
    if (type === 'pdf') text = await readPDF(bytes);
    else if (type === 'epub' || type === 'docx') text = await readArchive(bytes, type);
    else text = decodeText(bytes, true);

    if (text.length > MAX_TEXT) throw new BookError(TOO_LONG);
    text = text.replace(/\r\n?/g, '\n').replace(/[ \t\u00a0]+/g, ' ')
      .replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    if (!/[\p{L}\p{N}]/u.test(text)) {
      throw new BookError(type === 'pdf'
        ? 'No selectable text was found. Scanned pages need OCR before upload.'
        : 'No readable text was found. Try a text edition of the book.');
    }
    return text;
  } catch (error) {
    if (error instanceof BookError) throw error;
    if (error?.name === 'PasswordException') throw new BookError(PROTECTED);
    throw new BookError(`Couldn’t read that ${type.toUpperCase()} file. Try an unprotected copy or export the story as plain text.`);
  }
}

function decodeText(bytes, allowLegacy = false) {
  const utf16 = bytes[0] === 255 && bytes[1] === 254 ? 'utf-16le'
    : bytes[0] === 254 && bytes[1] === 255 ? 'utf-16be' : null;
  let text;
  try {
    text = new TextDecoder(utf16 || 'utf-8', { fatal: true }).decode(bytes);
  } catch (error) {
    if (!allowLegacy) throw error;
    text = new TextDecoder('windows-1252').decode(bytes);
  }
  if (text.includes('\0')) throw new Error('Binary data');
  return text;
}

async function readPDF(data) {
  const pdf = await import('./vendor/pdf.min.mjs');
  pdf.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdf.worker.min.mjs', import.meta.url).href;
  const task = pdf.getDocument({
    data, disableFontFace: true, useWasm: false, useWorkerFetch: false, verbosity: 0
  });
  try {
    const doc = await task.promise;
    if (doc.numPages > 2000) throw new BookError('Choose a PDF with at most 2,000 pages.');
    const permissions = await doc.getPermissions();
    if (permissions && !permissions.includes(pdf.PermissionFlag.COPY)) throw new BookError(PROTECTED);
    const pages = [];
    let count = 0;
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i);
      const reader = page.streamTextContent().getReader();
      let text = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        for (const item of value.items) {
          if (typeof item.str === 'string') text += item.str + (item.hasEOL ? '\n' : '');
        }
        if (count + text.length > MAX_TEXT) {
          await reader.cancel();
          throw new BookError(TOO_LONG);
        }
      }
      pages.push(text);
      count += text.length;
      page.cleanup();
    }
    return pages.join('\n\n');
  } finally {
    await task.destroy();
  }
}

async function readArchive(bytes, type) {
  const [{ unzipSync }, { default: sax }] = await Promise.all([
    import('./vendor/fflate.mjs'), import('./vendor/sax.mjs')
  ]);
  // These compact books have no need for ZIP64 or multi-volume archives.
  const view = new DataView(bytes.buffer);
  let end = bytes.length - 22;
  const min = Math.max(0, end - 65535);
  while (end >= min && view.getUint32(end, true) !== 0x06054b50) end--;
  if (end < min) throw new Error('Missing ZIP directory');
  if (view.getUint16(end + 8, true) > 8000 || view.getUint32(end + 16, true) >= end) {
    throw new BookError(TOO_COMPLEX);
  }
  let expanded = 0;
  const files = unzipSync(bytes, {
    filter({ name, size, originalSize }) {
      if (type === 'docx' ? name !== 'word/document.xml' : !/\.(?:xml|opf|x?html?|xht)$/i.test(name)) return false;
      expanded += Math.max(size, originalSize);
      if (expanded > 24 * MB) throw new BookError(TOO_COMPLEX);
      return true;
    }
  });

  // SAX reads text only, without resolving external entities, images or links.
  function parse(path, { open, close, text }) {
    if (!Object.hasOwn(files, path)) throw new Error('Missing book content');
    const xml = decodeText(files[path]);
    const parser = sax.parser(true);
    parser.onopentag = node => {
      if (parser.tags.length > 256) throw new BookError(TOO_COMPLEX);
      open?.(node.name.split(':').pop(), node.attributes);
    };
    parser.onclosetag = name => close?.(name.split(':').pop());
    parser.ontext = parser.oncdata = text;
    for (let i = 0; i < xml.length; i += 65536) parser.write(xml.slice(i, i + 65536));
    parser.close();
  }
  return type === 'docx' ? readWord(parse) : readEpub(parse, files);
}

function readWord(parse) {
  let out = '', inText = false;
  parse('word/document.xml', {
    open(tag) {
      if (tag === 't') inText = true;
      if (tag === 'br' || tag === 'cr') out += '\n';
      if (tag === 'tab') out += ' ';
    },
    text(value) { if (inText) out += value; },
    close(tag) {
      if (tag === 't') inText = false;
      if (tag === 'p') out += '\n\n';
    }
  });
  return out;
}

function readEpub(parse, files) {
  // EPUBs sometimes obfuscate embedded fonts even when the story is readable.
  if (files['META-INF/encryption.xml']) {
    parse('META-INF/encryption.xml', {
      open(tag, attrs) {
        if (tag === 'CipherReference' && !/\.(?:[ot]tf|woff2?)$/i.test(attrs.URI)) throw new BookError(PROTECTED);
      }
    });
  }
  let root;
  parse('META-INF/container.xml', {
    open(tag, attrs) { if (tag === 'rootfile') root ||= attrs['full-path']; }
  });
  const manifest = new Map(), spine = [];
  parse(root, {
    open(tag, attrs) {
      if (tag === 'item') manifest.set(attrs.id, attrs);
      if (tag === 'itemref' && attrs.linear !== 'no') spine.push(attrs.idref);
    }
  });
  if (spine.length > 3000) throw new BookError(TOO_COMPLEX);
  const seen = new Set(), chapters = [];
  let length = 0;
  for (const id of spine) {
    const item = manifest.get(id);
    if (!item?.href || item['media-type'] === 'image/svg+xml') continue;
    // Resolve relative paths only. No chapter URL is ever fetched.
    const url = new URL(item.href, 'https://book.invalid/' + root);
    if (url.origin !== 'https://book.invalid') continue;
    const path = decodeURIComponent(url.pathname.slice(1));
    if (seen.has(path)) continue;
    seen.add(path);
    let chapter = '', body = false, hidden = 0;
    parse(path, {
      open(tag) {
        if (tag === 'body') body = true;
        if (hidden || /^(script|style|svg|nav|noscript)$/.test(tag)) hidden++;
        if (tag === 'br' && !hidden) chapter += '\n';
      },
      text(value) { if (body && !hidden) chapter += value; },
      close(tag) {
        if (tag === 'body') body = false;
        if (hidden) hidden--;
        else if (/^(p|div|h[1-6]|li|blockquote|section|tr)$/.test(tag)) chapter += '\n\n';
      }
    });
    length += chapter.length;
    if (length > MAX_TEXT) throw new BookError(TOO_LONG);
    chapters.push(chapter);
  }
  return chapters.join('\n\n');
}
