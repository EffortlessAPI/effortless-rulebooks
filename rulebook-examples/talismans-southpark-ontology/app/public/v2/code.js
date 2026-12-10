// Text shown as code on a stop (Turtle, YAML, JSON): coloured by what each piece is, read or edited, and able to
// show where something is named. It decides nothing about the text: the tools write it and read it.
//   CodeView.read(pre, lang)       -> { set(text), text(), reveal(words) }     a text that is only read
//   CodeView.edit(textarea, lang)  -> { set(text), reveal(words) }             a text that is typed in: the
//       textarea keeps its id and its value; the colours are drawn on a sheet under it, kept in step.
// reveal(words): the first line that names one of the words is brought into view and marked; none: the mark goes.
// (A text that is read can ask for a line that is about the word only: reveal(words, true).)
window.CodeView = (function () {
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const span = (cls, text) => `<span class="${cls}">${esc(text)}</span>`;
  // One pass over a line: each alternative of the pattern is one kind of piece; what lies between is left plain.
  const pass = (pattern, kinds) => (line) => {
    let out = '', at = 0;
    for (const m of line.matchAll(pattern)) {
      out += esc(line.slice(at, m.index));
      const k = m.slice(1).findIndex((g) => g !== undefined);
      out += span(kinds[k], m[0]);
      at = m.index + m[0].length;
    }
    return out + esc(line.slice(at));
  };
  const LANGS = {
    turtle: pass(/("(?:[^"\\]|\\.)*"(?:\^\^[^\s;,]+|@[\w-]+)?)|(<[^>\s]*>)|(#.*$)|(@prefix|@base|(?<![\w:])a(?![\w:]))|([A-Za-z][\w-]*:[\w.-]*[\w-]|[A-Za-z][\w-]*:(?=\s))|((?<![\w.])-?\d+(?:\.\d+)?(?![\w.])|\btrue\b|\bfalse\b)|([;,.[\]()])/g,
      ['j-str', 'c-iri', 'c-note', 'j-bool', 'j-key', 'j-num', 'j-punct']),
    json: pass(/("(?:[^"\\]|\\.)*"(?=\s*:))|("(?:[^"\\]|\\.)*")|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|(\btrue\b|\bfalse\b|\bnull\b)|([{}[\],:])/g,
      ['j-key', 'j-str', 'j-num', 'j-bool', 'j-punct']),
    yaml: (() => {
      const value = pass(/("(?:[^"\\]|\\.)*"|'(?:[^'])*')|(\s#.*$)|((?<![\w.:/-])-?\d+(?:\.\d+)?(?![\w.:/-])|\btrue\b|\bfalse\b|\bnull\b)|([[\]{},])/g, ['j-str', 'c-note', 'j-num', 'j-punct']);
      return (line) => {
        if (/^\s*#/.test(line)) return span('c-note', line);
        const m = /^(\s*(?:- )?)([^\s#:"'][^:#]*?)(:)(?=\s|$)(.*)$/.exec(line);
        return m ? esc(m[1]) + span('j-key', m[2]) + span('j-punct', m[3]) + value(m[4]) : value(line);
      };
    })(),
  };
  function paint(sheet, text, lang, found) {
    const colour = LANGS[lang];
    if (!colour) throw new Error(`No colours for the language "${lang}"`);
    // A text that ends with a new line has a last, empty line the box scrolls to: the sheet draws it too, or the two
    // end at different heights and the colours drift off the text near the bottom.
    sheet.innerHTML = (sheet.classList.contains('code-sheet') ? text + '\n' : text).split('\n').map((line, i) => `<span class="ln${i === found ? ' found' : ''}">${colour(line)}</span>`).join('\n');
  }
  // The line that names a word: one that starts with it (it is what the line is about) before one that mentions it.
  function lineOf(text, words, aboutOnly = false) {
    const lines = text.split('\n');
    for (const word of words.filter(Boolean)) {
      const named = new RegExp(`(^|[^\\w])${String(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\w]|$)`);
      const about = lines.findIndex((l) => { const m = named.exec(l); return m && m.index <= l.search(/\S/) + 14; });
      if (about >= 0) return about;
      if (aboutOnly) continue;
      const any = lines.findIndex((l) => named.test(l));
      if (any >= 0) return any;
    }
    return -1;
  }
  const bring = (scroller, sheet, line) => {
    const row = sheet.querySelectorAll('.ln')[line];
    if (row) scroller.scrollTop = Math.max(0, row.offsetTop - scroller.clientHeight / 3);
  };
  function read(pre, lang) {
    let shown = '', found = -1;
    pre.classList.add('code');
    return {
      set(text) { shown = text; found = -1; paint(pre, shown, lang, found); },
      text: () => shown,
      reveal(words, aboutOnly) { found = words && words.some(Boolean) ? lineOf(shown, words, aboutOnly) : -1; paint(pre, shown, lang, found); if (found >= 0) bring(pre, pre, found); return found; },
    };
  }
  function edit(area, lang) {
    const box = document.createElement('div');
    box.className = 'code-edit';
    const sheet = document.createElement('pre');
    sheet.className = 'code code-sheet';
    sheet.setAttribute('aria-hidden', 'true');
    area.before(box);
    box.append(sheet, area);
    let found = -1, due = 0;
    const draw = () => { due = 0; paint(sheet, area.value, lang, found); sheet.scrollTop = area.scrollTop; sheet.scrollLeft = area.scrollLeft; };
    const soon = () => { if (!due) due = requestAnimationFrame(draw); };
    area.addEventListener('input', () => { found = -1; soon(); });
    area.addEventListener('scroll', () => { sheet.scrollTop = area.scrollTop; sheet.scrollLeft = area.scrollLeft; });
    return {
      // The same text again changes nothing: a box being typed in keeps its caret and its scroll when the page reads the
      // text it already has (a look at how things stand does that), and does not flicker.
      set(text) { if (area.value === text) { if (found !== -1) { found = -1; draw(); } return; } area.value = text; found = -1; draw(); },
      reveal(words) {
        found = words && words.some(Boolean) ? lineOf(area.value, words) : -1;
        draw();
        if (found >= 0) { bring(area, sheet, found); sheet.scrollTop = area.scrollTop; }
        return found;
      },
    };
  }
  return { read, edit };
})();
