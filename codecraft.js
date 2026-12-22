(function () {
'use strict';
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
var CLOSE = '</scr' + 'ipt>';
var OPEN = '<scr' + 'ipt';

/* ---------- Old starter project cleanup ---------- */
/* Earlier versions opened with four starter files. Copies you never changed are removed; anything you edited is kept. */
var OLD_STARTER = {"index.html": [441604026, 1257174368], "style.css": [449820661], "script.js": [-2108840894], "README.md": [-1020431109, -324164020]};
function h32(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return h; }
function isOldStarter(files) {
  if (!files || files.length !== 4) return false;
  return files.every(function (f) { return f && typeof f.content === 'string' && (OLD_STARTER[f.name] || []).indexOf(h32(f.content)) >= 0; });
}

/* ---------- Syntax highlighting ---------- */
var RULES = {
  js: { re: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`)|(\b(?:const|let|var|function|return|if|else|for|while|do|new|class|extends|async|await|import|export|from|try|catch|finally|throw|of|in|typeof|instanceof|break|continue|switch|case|default|true|false|null|undefined|this)\b)|(\b\d[\d_]*(?:\.\d+)?\b)|(\b[A-Za-z_$][\w$]*(?=\())/g, cls: ['c', 's', 'k', 'n', 'f'] },
  css: { re: /(\/\*[\s\S]*?\*\/)|("[^"\n]*"|'[^'\n]*')|(@[\w-]+)|(#[0-9a-fA-F]{3,8}\b)|((?<![\w-])-?\d*\.?\d+(?:px|em|rem|%|vh|vw|s|ms|deg|fr)?\b)|([\w-]+(?=\s*:\s*[^;{}]*[;}]))|([.#][A-Za-z_-][\w-]*)/g, cls: ['c', 's', 'k', 'n', 'n', 'a', 'f'] },
  html: { re: /(<!-{2}[\s\S]*?-{2}>)|(<![A-Za-z][^>]*>)|(<\/?[A-Za-z][\w-]*)|((?<==\s*)(?:"[^"]*"|'[^']*'))|([\w:@.-]+(?=\s*=))|(\/?>)/g, cls: ['c', 'k', 't', 's', 'a', 'p'] },
  md: { re: /(^#{1,6} .*$)|(\*\*[^*\n]+\*\*)|(`[^`\n]+`)|(^\s*(?:[-*+]|\d+\.)\s)/gm, cls: ['k', 'f', 's', 'n'] },
  json: { re: /("(?:\\.|[^"\\\n])*"(?=\s*:))|("(?:\\.|[^"\\\n])*")|(\b(?:true|false|null)\b)|(-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)/g, cls: ['a', 's', 'k', 'n'] }
};

RULES.jquery = { re: new RegExp(RULES.js.re.source.replace('(\\b[A-Za-z_$][\\w$]*(?=\\())', '((?<![\\w$])\\$(?![\\w$])|\\bjQuery(?![\\w$])|\\b[A-Za-z_$][\\w$]*(?=\\())'), 'g'), cls: ['c', 's', 'k', 'n', 'f'] };
RULES.php = { re: /(\/\/[^\n]*|#(?!\[)[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(<\?php|<\?=|\?>)|(\$[A-Za-z_]\w*)|(\b(?:abstract|and|array|as|break|case|catch|class|clone|const|continue|declare|default|do|echo|else|elseif|empty|endfor|endforeach|endif|endswitch|endwhile|extends|false|final|finally|fn|for|foreach|function|global|if|implements|include|include_once|instanceof|interface|isset|list|match|namespace|new|null|or|print|private|protected|public|require|require_once|return|static|switch|throw|trait|true|try|unset|use|var|while|xor|yield)\b)|(\b\d[\d_]*(?:\.\d+)?\b)|(\b[A-Za-z_]\w*(?=\())/gi, cls: ['c', 's', 't', 'a', 'k', 'n', 'f'] };
RULES.sql = { re: /(--[^\n]*|\/\*[\s\S]*?\*\/)|('(?:''|[^'])*'|"[^"\n]*")|(\b(?:select|from|where|and|or|not|in|is|null|like|between|exists|insert|into|values|update|set|delete|create|alter|drop|table|index|view|database|schema|primary|key|foreign|references|constraint|default|unique|check|join|inner|left|right|full|outer|cross|on|using|group|by|order|having|limit|offset|union|all|distinct|as|case|when|then|else|end|asc|desc|begin|commit|rollback|transaction|grant|revoke|with|true|false|if|truncate|add|column|rename|to|explain|show|use)\b)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*(?=\())/gi, cls: ['c', 's', 'k', 'n', 'f'] };
RULES.xml = { re: /(<!-{2}[\s\S]*?-{2}>)|(<\?[\s\S]*?\?>|<!\[CDATA\[[\s\S]*?\]\]>|<![A-Za-z][^>]*>)|(<\/?[A-Za-z_][\w:.-]*)|((?<==\s*)(?:"[^"]*"|'[^']*'))|([\w:@.-]+(?=\s*=))|(\/?>)/g, cls: ['c', 'k', 't', 's', 'a', 'p'] };
RULES.liquid = { re: /(\{%-?[\s\S]*?-?%\})|(\{\{-?[\s\S]*?-?\}\})|(<!-{2}[\s\S]*?-{2}>)|(<![A-Za-z][^>]*>)|(<\/?[A-Za-z][\w-]*)|((?<==\s*)(?:"[^"]*"|'[^']*'))|([\w:@.-]+(?=\s*=))|(\/?>)/g, cls: ['k', 'f', 'c', 'k', 't', 's', 'a', 'p'] };
var EXT_LANG = { htm: 'html', xhtml: 'html', markdown: 'md', mjs: 'js', svg: 'xml', xsl: 'xml', xslt: 'xml', rss: 'xml', phtml: 'php', inc: 'php' };
function ext(n) { var m = /\.([^.]+)$/.exec(n); return m ? m[1].toLowerCase() : ''; }
function langOf(n) {
  var o = S.langs && S.langs[n]; if (o !== undefined) return o;
  var e = ext(n); e = EXT_LANG[e] || e; return RULES[e] ? e : '';
}
var LANGNAME = { js: 'JavaScript', css: 'CSS', html: 'HTML', md: 'Markdown', json: 'JSON', php: 'PHP', sql: 'SQL', jquery: 'jQuery', xml: 'XML', liquid: 'Liquid', '': 'Plain Text' };
var LANG_PICK = [['', 'Plain Text'], ['html', 'HTML'], ['css', 'CSS'], ['js', 'JavaScript'], ['php', 'PHP'], ['sql', 'SQL'], ['jquery', 'jQuery'], ['json', 'JSON'], ['xml', 'XML'], ['liquid', 'Liquid'], ['md', 'Markdown']];
function highlight(code, lang) {
  var r = RULES[lang];
  if (!r) return esc(code);
  var out = '', last = 0, m;
  r.re.lastIndex = 0;
  while ((m = r.re.exec(code))) {
    if (m[0] === '') { r.re.lastIndex++; continue; }
    out += esc(code.slice(last, m.index));
    var gi = 1;
    while (gi < m.length && m[gi] === undefined) gi++;
    out += '<span class="t-' + r.cls[gi - 1] + '">' + esc(m[0]) + '</span>';
    last = m.index + m[0].length;
  }
  return out + esc(code.slice(last));
}


/* ---------- Image storage (IndexedDB keeps the bytes out of the saved project text) ---------- */
var IMG = {}, idb = null;
function idbOpen(cb) {
  try {
    var r = indexedDB.open('codecraft-img', 1);
    r.onupgradeneeded = function () { r.result.createObjectStore('img'); };
    r.onsuccess = function () { idb = r.result; cb(); };
    r.onerror = function () { cb(); };
  } catch (e) { cb(); }
}
function idbPut(k, blob) { if (!idb) return; try { idb.transaction('img', 'readwrite').objectStore('img').put(blob, k); } catch (e) {} }
function idbDel(k) { if (!idb) return; try { idb.transaction('img', 'readwrite').objectStore('img').delete(k); } catch (e) {} }
function idbAll(cb) {
  if (!idb) { cb({}); return; }
  var o = {};
  try {
    var q = idb.transaction('img').objectStore('img').openCursor();
    q.onsuccess = function () { var cur = q.result; if (cur) { o[cur.key] = cur.value; cur.continue(); } else cb(o); };
    q.onerror = function () { cb(o); };
  } catch (e) { cb(o); }
}

/* ---------- State ---------- */
var KEY = 'codecraft.v1';
function loadState() {
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) { var j = JSON.parse(raw); if (j && Array.isArray(j.files)) return j; }
  } catch (e) {}
  return null;
}
var S = loadState() || { files: [], open: [], active: null };
var SETTINGS = [
  { id: 'fontSize', cat: 'editor', grp: 'Editor', title: 'Font Size', desc: 'Controls the font size in pixels.', type: 'number', min: 8, max: 32, step: 1, def: 13 },
  { id: 'fontFamily', cat: 'editor', grp: 'Editor', title: 'Font Family', desc: 'Controls the font family used in the editor.', type: 'select', options: [['jetbrains', 'JetBrains Mono'], ['system', 'System monospace'], ['courier', 'Courier New']], def: 'jetbrains' },
  { id: 'lineHeight', cat: 'editor', grp: 'Editor', title: 'Line Height', desc: 'Controls the line height as a multiple of the font size.', type: 'number', min: 1.2, max: 2.4, step: 0.1, def: 1.6 },
  { id: 'tabSize', cat: 'editor', grp: 'Editor', title: 'Tab Size', desc: 'The number of spaces a tab is equal to.', type: 'select', options: [[2, '2'], [4, '4'], [8, '8']], def: 2 },
  { id: 'insertSpaces', cat: 'editor', grp: 'Editor', title: 'Insert Spaces', desc: 'Insert spaces when pressing Tab. Turn this off to insert tab characters.', type: 'bool', def: true },
  { id: 'lineNumbers', cat: 'editor', grp: 'Editor', title: 'Line Numbers', desc: 'Show line numbers in the gutter.', type: 'bool', def: true },
  { id: 'cursorLine', cat: 'editor', grp: 'Editor', title: 'Highlight Active Line', desc: 'Highlight the line the cursor is on.', type: 'bool', def: true },
  { id: 'autoClose', cat: 'editor', grp: 'Editor', title: 'Auto Closing Brackets and Quotes', desc: 'Automatically add a closing bracket or quote when you type an opening one.', type: 'bool', def: true },
  { id: 'autoIndent', cat: 'editor', grp: 'Editor', title: 'Auto Indent', desc: 'Keep the indentation of the current line when pressing Enter.', type: 'bool', def: true },
  { id: 'wordWrap', cat: 'editor', grp: 'Editor', title: 'Word Wrap', desc: 'Wrap long lines at the edge of the editor instead of scrolling sideways. Toggle with Alt+Z.', type: 'bool', def: false },
  { id: 'renderWs', cat: 'editor', grp: 'Editor', title: 'Render Whitespace', desc: 'Show spaces and tabs as visible dots in the editor: none, boundary (only between word characters), selection or all.', type: 'select', options: [['none', 'none'], ['boundary', 'boundary'], ['selection', 'selection'], ['all', 'all']], def: 'none' },
  { id: 'showOdd', cat: 'editor', grp: 'Editor', title: 'Highlight Unusual Characters', desc: 'Mark non-breaking spaces (0xa0) and zero-width characters, which look like normal spaces or nothing at all. Non-breaking spaces get a boxed dot, invisible characters a red bar.', type: 'bool', def: true },
  { id: 'cursorMod', cat: 'editor', grp: 'Editor', title: 'Multi-Cursor Modifier', desc: 'Hold this key and click to add another cursor (also in the Selection menu). The other modifier, Ctrl or Alt, then follows links on click instead.', type: 'select', options: [['alt', 'Alt'], ['ctrlCmd', 'Ctrl']], def: 'alt' },
  { id: 'columnSel', cat: 'editor', grp: 'Editor', title: 'Column Selection Mode', desc: 'Drag with the mouse to select a rectangular block instead of whole lines. Also in Selection > Column Selection Mode.', type: 'bool', def: false },
  { id: 'problems', cat: 'editor', grp: 'Editor', title: 'Problems', desc: 'Check open JavaScript, JSON and CSS files for syntax errors. Shows the error count in the status bar and the Problems panel (Ctrl+Shift+M).', type: 'bool', def: true },
  { id: 'folding', cat: 'editor', grp: 'Editor', title: 'Code Folding', desc: 'Show collapse and expand arrows in the gutter for tags, blocks and comments.', type: 'bool', def: true },
  { id: 'pathSuggest', cat: 'editor', grp: 'Editor', title: 'Path Suggestions', desc: 'Suggest your project\'s files and folders inside href="" and src="".', type: 'bool', def: true },
  { id: 'emmet', cat: 'editor', grp: 'Editor', title: 'Emmet', desc: 'Expand abbreviations such as ul>li.item$*3 or ! with Tab in HTML, Liquid and PHP files.', type: 'bool', def: true },
  { id: 'snippets', cat: 'editor', grp: 'Editor', title: 'HTML5 Snippets', desc: 'Suggest snippets such as html:5, meta:vp, link:css and script:src while you type a name in HTML and Liquid files. Snippet names also expand with Tab.', type: 'bool', def: true },
  { id: 'entities', cat: 'editor', grp: 'Editor', title: 'Character Entities', desc: 'Suggest HTML character entities such as &nbsp; and &copy; after &, each with its glyph and Unicode code point. Numeric forms &#160; and &#xa0; are suggested as you type them.', type: 'bool', def: true },
  { id: 'scrollBeyond', cat: 'editor', grp: 'Editor', title: 'Scroll Beyond Last Line', desc: 'Allow scrolling past the last line so it can be moved to the top of the editor.', type: 'bool', def: false },
  { id: 'wheelSpeed', cat: 'editor', grp: 'Editor', title: 'Mouse Wheel Scroll Sensitivity', desc: 'A multiplier applied to mouse wheel and trackpad scrolling in the editor (1 is the browser default).', type: 'number', min: 0.2, max: 10, step: 0.1, def: 1 },
  { id: 'fastScroll', cat: 'editor', grp: 'Editor', title: 'Fast Scroll Sensitivity', desc: 'Scrolling speed multiplier while holding Alt.', type: 'number', min: 1, max: 20, step: 1, def: 5 },
  { id: 'suggest', cat: 'editor', grp: 'Editor', title: 'Suggestions', desc: 'Show suggestions for tags, attributes, class names, CSS and JavaScript while you type.', type: 'bool', def: true },
  { id: 'autosave', cat: 'files', grp: 'Files', title: 'Auto Save', desc: 'Controls when modified files are saved. With a folder opened from disk, saving writes to the real files.', type: 'select', options: [['off', 'Off'], ['afterDelay', 'After Delay'], ['onFocusChange', 'On Focus Change']], def: 'off' },
  { id: 'autosaveDelay', cat: 'files', grp: 'Files', title: 'Auto Save Delay', desc: 'Delay in milliseconds before a modified file is saved when Auto Save is set to After Delay.', type: 'number', min: 200, max: 10000, step: 100, def: 1000 },
  { id: 'trimTrailing', cat: 'files', grp: 'Files', title: 'Trim Trailing Whitespace', desc: 'Remove trailing spaces and tabs from every line when saving.', type: 'bool', def: false },
  { id: 'finalNewline', cat: 'files', grp: 'Files', title: 'Insert Final Newline', desc: 'Add a newline at the end of the file when saving.', type: 'bool', def: false },
  { id: 'exclude', cat: 'files', grp: 'Files', title: 'Exclude', desc: 'Comma-separated patterns for files to hide from the Explorer, search and file search, for example **/.DS_Store, *.log.', type: 'text', def: '' },
  { id: 'confirmDelete', cat: 'files', grp: 'Files', title: 'Confirm Delete', desc: 'Ask for a second click before deleting a file or folder in the Explorer.', type: 'bool', def: true },
  { id: 'theme', cat: 'workbench', grp: 'Workbench', title: 'Color Theme', desc: 'Controls the color theme of the editor.', type: 'select', options: [['auto', 'Match system'], ['dark', 'Dark'], ['light', 'Light']], def: 'auto' }
];
var DEFAULTS = {};
SETTINGS.forEach(function (x) { DEFAULTS[x.id] = x.def; });
S.settings = Object.assign({}, DEFAULTS, S.settings || {});
if (typeof S.settings.autosave === 'boolean') S.settings.autosave = S.settings.autosave ? 'afterDelay' : 'off';

S.recent = Array.isArray(S.recent) ? S.recent : [];
S.recentFolders = Array.isArray(S.recentFolders) ? S.recentFolders : [];
if (isOldStarter(S.files)) { S.files = []; S.open = []; S.active = null; S.projName = ''; }
S.recentFolders = S.recentFolders.filter(function (r) { return !isOldStarter(r.files); });
S.projName = S.projName || '';
S.files = S.files.filter(function (f) { return f && typeof f.name === 'string'; });
S.files.forEach(function (f) { if (typeof f.content !== 'string') f.content = ''; if (typeof f.saved !== 'string') f.saved = f.content; });
S.open = (S.open || []).filter(function (n) { return S.files.some(function (f) { return f.name === n; }); });
if (!S.files.some(function (f) { return f.name === S.active; })) S.active = S.open[0] || (S.files[0] && S.files[0].name) || null;
if (S.active && S.open.indexOf(S.active) < 0) S.open.push(S.active);

var persistTimer;
var FS = { root: null, fh: {}, dirs: [], warned: false };
/* With a real folder open, only settings and recents are kept in the browser, never the folder's files. */
function persistNow() {
  try { if (hasEditor() && lastLoadedName === S.active) { var cf = act(); if (cf) captureViewState(); } } catch (e) {}
  Object.keys(IMG).forEach(function (k) { if (!byName(k)) { delete IMG[k]; idbDel(k); } });
  if (S.langs) Object.keys(S.langs).forEach(function (k) { if (!byName(k)) delete S.langs[k]; });
  try {
    var o = FS.root ? Object.assign({}, S, { files: [], open: [], active: null, projName: '', collapsed: {}, selDir: '', langs: {} }) : S;
    localStorage.setItem(KEY, JSON.stringify(o));
  } catch (e) {}
}
function persistSoon() { if (typeof probSoon === 'function') probSoon(); clearTimeout(persistTimer); persistTimer = setTimeout(persistNow, 350); }
var byName = function (n) { for (var i = 0; i < S.files.length; i++) if (S.files[i].name === n) return S.files[i]; };
var act = function () { return byName(S.active); };

/* ---------- Elements ---------- */
var app = $('#app'), hl = $('#hl'), gut = $('#gut'), curline = $('#curline'), meas = $('#meas'), scrollerEl = $('#edscroll');
var scroller = scrollerEl; /* re-bound to the CodeMirror scroller once the engine mounts below */
var tabsEl = $('#tabs'), treeEl = $('#tree');
var narrowMQ = window.matchMedia('(max-width: 760px)');
var PAD = 8, metrics = { lh: 21, cw: 7.8 };

/* ---------- Editor engine: Monaco Editor (monaco.js) ----------
   The editing surface is a Monaco editor mounted into #cmhost. `ta` (#ta, hidden)
   is a thin adapter that mimics the textarea API the rest of the app was written
   against (value, selectionStart/End, setRangeText, focus, events), so all of the
   surrounding application logic keeps working unchanged. */
/* `ta` (#ta, hidden) is the adapter the app talks to; the Monaco view mounts
   into a sibling host so real editor events never bubble into the app listeners —
   every event the app sees is delivered by the bridge below, exactly once. */
var ta = $('#ta');
var cmHost = $('#cmhost');
var cmView = monaco.editor.create(cmHost, {
  value: '',
  language: 'plaintext',
  automaticLayout: true,
  minimap: { enabled: false },
  lineNumbers: 'on',
  lineNumbersMinChars: 2,
  folding: true,
  showFoldingControls: 'always',
  renderLineHighlight: 'all',
  scrollBeyondLastLine: true,
  wordWrap: 'off',
  fontSize: 13,
  lineHeight: 18,
  padding: { top: 8, bottom: 8 },
  autoClosingBrackets: 'never', autoClosingQuotes: 'never', autoSurround: 'never', autoIndent: 'none',
  contextmenu: false,
  quickSuggestions: false, suggestOnTriggerCharacters: false, wordBasedSuggestions: 'off',
  /* the SVG whitespace mode of this bundle draws nothing; the classic renderer works */
  experimentalWhitespaceRendering: 'off',
  /* hover is on so detected links show their "Follow link (ctrl+click)" tooltip */
  parameterHints: { enabled: false }, hover: { enabled: true }, codeLens: false,
  occurrencesHighlight: 'off', selectionHighlight: false, matchBrackets: 'never',
  bracketPairColorization: { enabled: false },
  unicodeHighlight: { ambiguousCharacters: false, invisibleCharacters: false, nonBasicASCII: false },
  guides: { indentation: false, bracketPairs: false },
  cursorBlinking: 'solid', cursorStyle: 'line',
  overviewRulerLanes: 0, hideCursorInOverviewRuler: true, overviewRulerBorder: false,
  scrollbar: { verticalScrollbarSize: 12, horizontalScrollbarSize: 12, useShadows: false },
  stickyScroll: { enabled: false },
  dragAndDrop: true, multiCursorModifier: 'alt', columnSelection: false
});
/* The app used to scroll a container element; this shim exposes the editor's scroll state
   through the same surface (scrollTop/scrollLeft/rects/listeners). */
var cmDom = cmView.getDomNode();
scroller = {
  get scrollTop() { return cmView.getScrollTop(); },
  set scrollTop(v) { cmView.setScrollTop(v); },
  get scrollLeft() { return cmView.getScrollLeft(); },
  set scrollLeft(v) { cmView.setScrollLeft(v); },
  get clientWidth() { return cmDom.clientWidth; },
  get clientHeight() { return cmDom.clientHeight; },
  getBoundingClientRect: function () { return cmDom.getBoundingClientRect(); },
  addEventListener: function (t, f, o) {
    if (t === 'scroll') return cmView.onDidScrollChange(function () { f({ type: 'scroll', target: scroller }); });
    return cmDom.addEventListener(t, f, o);
  }
};
/* true while the Monaco editor itself has the focus (the app used to compare document.activeElement with the textarea) */
function edFocused() { return cmView.hasTextFocus(); }
var cmLangCur = null;
var cmQuiet = false;
var fmDecor = null;
/* find-match decorations, driven by the app's find widget */
function fmSet(list, cur) {
  if (!fmDecor) fmDecor = cmView.createDecorationsCollection();
  var model = cmView.getModel(), decs = [], n = Math.min(list ? list.length : 0, 2000);
  for (var i = 0; i < n; i++) {
    var m = list[i]; if (m.e <= m.s) continue;
    decs.push({ range: monaco.Range.fromPositions(model.getPositionAt(m.s), model.getPositionAt(m.e)), options: { inlineClassName: 'cc-fm' + (i === cur ? ' cc-fm-cur' : '') } });
  }
  fmDecor.set(decs);
}
/* Monaco theme: rebuilt from the app's CSS variables whenever the theme changes */
function cmApplyTheme() {
  var dark = effTheme() === 'dark';
  var cs = getComputedStyle(document.documentElement);
  /* Monaco's theme parser only accepts hex colors: convert every CSS var (rgb/rgba/hex) to #RRGGBBAA */
  var v = function (n) {
    var c = cs.getPropertyValue(n).trim();
    var m = /^rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+))?\)$/.exec(c);
    if (m) {
      var hx = function (x) { var q = (+x).toString(16).toUpperCase(); return q.length === 1 ? '0' + q : q; };
      var a = m[4] === undefined ? 'FF' : hx(Math.round(parseFloat(m[4]) * 255));
      return '#' + hx(m[1]) + hx(m[2]) + hx(m[3]) + a;
    }
    return c;
  };
  var hex = function (n) { return v(n).replace('#', ''); };
  monaco.editor.defineTheme(dark ? 'cc-dark' : 'cc-light', {
    base: dark ? 'vs-dark' : 'vs',
    inherit: true,
    rules: [
      { token: 'comment', foreground: hex('--c-comment'), fontStyle: 'italic' },
      { token: 'string', foreground: hex('--c-string') },
      { token: 'attribute.value', foreground: hex('--c-string') },
      { token: 'keyword', foreground: hex('--c-keyword') },
      { token: 'number', foreground: hex('--c-number') },
      { token: 'tag', foreground: hex('--c-tag') },
      { token: 'attribute.name', foreground: hex('--c-attr') },
      { token: 'delimiter', foreground: hex('--c-punct') },
      { token: 'operator', foreground: hex('--c-punct') }
    ],
    colors: {
      'editor.background': v('--bg-editor'),
      'editor.foreground': v('--fg'),
      'editorLineNumber.foreground': v('--fg-gutter'),
      'editorLineNumber.activeForeground': v('--fg'),
      'editor.selectionBackground': v('--sel'),
      'editor.lineHighlightBackground': v('--line-hl'),
      'editorCursor.foreground': v('--accent'),
      'editorWidget.background': v('--bg-input'),
      'editorWidget.border': v('--border'),
      'scrollbarSlider.background': v('--bg-active'),
      'scrollbarSlider.hoverBackground': v('--bg-hover'),
      'scrollbarSlider.activeBackground': v('--fg-gutter')
    }
  });
  monaco.editor.setTheme(dark ? 'cc-dark' : 'cc-light');
}
/* ---------- Folding ranges: gutter arrows for tags, blocks and comments ----------
   Monaco's standalone build ships no folding provider for these languages, so the app
   registers one: HTML/XML/Liquid/Markdown tags, block comments (slash-star and the
   HTML kind), Liquid block tags and curly-brace blocks (strings are skipped). */
(function () {
  var FAM = { html: 1, xml: 1, liquid: 1, markdown: 1 };
  var VOID = { area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1, link: 1, meta: 1, param: 1, source: 1, track: 1, wbr: 1 };
  function tagScan(model, fam) {
    var v = model.getValue(), n = v.length, out = [];
    if (!n) return out;
    var lang = model.getLanguageId();
    var hasBlock = lang === 'javascript' || lang === 'css' || lang === 'php' || lang === 'sql';
    var hasBrace = lang === 'javascript' || lang === 'css' || lang === 'php' || lang === 'json';
    var q = (lang === 'javascript' || lang === 'php') ? { '\'': 1, '"': 1, '`': 1 } : (lang === 'json' ? { '"': 1 } : null);
    var lineAt = function (off) { return model.getPositionAt(Math.max(0, Math.min(off, n - 1))).lineNumber; };
    var push = function (a, b, kind) { if (b > a) out.push(kind ? { start: a, end: b, kind: kind } : { start: a, end: b }); };
    var stack = [], braces = [], inTag = false, tagStart = -1, tagName = '', tagQuote = '';
    var i = 0;
    while (i < n) {
      var c = v.charAt(i);
      if (inTag) {
        if (tagQuote) { if (c === tagQuote) tagQuote = ''; }
        else if (c === '\'' || c === '"') tagQuote = c;
        else if (c === '>') {
          var p = i - 1;
          while (p > tagStart && (v.charAt(p) === ' ' || v.charAt(p) === '\t' || v.charAt(p) === '\n' || v.charAt(p) === '\r')) p--;
          if (v.charAt(p) !== '/' && !VOID[tagName]) stack.push({ name: tagName, start: tagStart });
          inTag = false; tagStart = -1; tagName = '';
        }
        i++; continue;
      }
      if (fam && c === '<') {
        if (v.slice(i, i + 4) === '<!--') {
          var e2 = v.indexOf('-->', i + 4); if (e2 < 0) e2 = n;
          push(lineAt(i), lineAt(Math.min(e2 + 3, n) - 1), 'comment');
          i = e2 + 3; continue;
        }
        if (v.charAt(i + 1) === '/') {
          var k = i + 2, nm = '';
          while (k < n && /[\w:.\-]/.test(v.charAt(k))) { nm += v.charAt(k); k++; }
          var gt = v.indexOf('>', k); if (gt < 0) { i = n; continue; }
          nm = nm.toLowerCase();
          var d = stack.length - 1;
          while (d >= 0 && stack[d].name !== nm) d--;
          if (d >= 0) {
            var en = stack[d]; stack.length = d;
            push(lineAt(en.start), lineAt(gt));
          }
          i = gt + 1; continue;
        }
        if (/[A-Za-z]/.test(v.charAt(i + 1))) {
          var m = i + 1, tn = '';
          while (m < n && /[\w:.\-]/.test(v.charAt(m))) { tn += v.charAt(m); m++; }
          inTag = true; tagStart = i; tagName = tn.toLowerCase(); i = m; continue;
        }
        i++; continue;
      }
      if (hasBlock && c === '/' && v.charAt(i + 1) === '*') {
        var e1 = v.indexOf('*/', i + 2); if (e1 < 0) e1 = n;
        push(lineAt(i), lineAt(Math.min(e1 + 2, n) - 1), 'comment');
        i = e1 + 2; continue;
      }
      if (q && q[c]) {
        var e3 = i + 1;
        while (e3 < n && v.charAt(e3) !== c && v.charAt(e3) !== '\n') { if (v.charAt(e3) === '\\') e3++; e3++; }
        i = Math.min(e3 + 1, n); continue;
      }
      if (hasBrace) {
        if (c === '{') braces.push(i);
        else if (c === '}' && braces.length) {
          var b = braces.pop();
          push(lineAt(b), lineAt(i));
        }
      }
      i++;
    }
    return out;
  }
  function liquidScan(model) {
    var lines = model.getValue().split('\n'), out = [], stack = [];
    var reO = /^\s*\{%-?\s*(if|unless|for|case|capture|form|comment|paginate|schema|style|javascript)\b/;
    var reC = /^\s*\{%-?\s*end(\w+)/;
    for (var i = 0; i < lines.length; i++) {
      var mo = reO.exec(lines[i]), mc = reC.exec(lines[i]);
      if (mo) stack.push({ name: mo[1], start: i + 1 });
      else if (mc) {
        var d = stack.length - 1;
        while (d >= 0 && stack[d].name !== mc[1]) d--;
        if (d >= 0) {
          var en = stack[d]; stack.length = d;
          if (i + 1 > en.start) out.push({ start: en.start, end: i + 1 });
        }
      }
    }
    return out;
  }
  function foldFor(model) {
    var lang = model.getLanguageId();
    var fam = FAM[lang] === 1;
    var out = tagScan(model, fam);
    if (lang === 'liquid') out = out.concat(liquidScan(model));
    /* Monaco expects ranges sorted by start line (outermost first on ties) */
    out.sort(function (a, b) { return a.start - b.start || b.end - a.end; });
    return out;
  }
  ['html', 'xml', 'liquid', 'markdown', 'javascript', 'css', 'php', 'json', 'sql'].forEach(function (id) {
    monaco.languages.registerFoldingRangeProvider(id, { provideFoldingRanges: function (model) { return foldFor(model); } });
  });
})();
/* execCommand must not edit the Monaco content behind the app's back */
var cmExec = document.execCommand.bind(document);
document.execCommand = function (cmd) {
  if (cmd === 'insertText' || cmd === 'delete' || cmd === 'undo' || cmd === 'redo') return false;
  return cmExec.apply(document, arguments);
};
Object.defineProperty(ta, 'value', {
  get: function () { return cmView.getModel().getValue(); },
  set: function (v) {
    var model = cmView.getModel();
    var cur = model.getValue();
    if (v === cur) return;
    cmQuiet = true;
    try {
      /* a fresh model also drops the undo history, like switching files always did */
      var opts = model.getOptions();
      var m2 = monaco.editor.createModel(v, model.getLanguageId());
      m2.updateOptions({ tabSize: opts.tabSize, insertSpaces: opts.insertSpaces });
      cmView.setModel(m2);
      model.dispose();
    } finally { cmQuiet = false; }
    ta.dispatchEvent(new Event('input'));
  }
});
Object.defineProperty(ta, 'selectionStart', { get: function () { var s = cmView.getSelection(); return s ? cmView.getModel().getOffsetAt(s.getStartPosition()) : 0; } });
Object.defineProperty(ta, 'selectionEnd', { get: function () { var s = cmView.getSelection(); return s ? cmView.getModel().getOffsetAt(s.getEndPosition()) : 0; } });
ta.setSelectionRange = function (a, b) {
  var model = cmView.getModel(), len = model.getValueLength();
  a = Math.max(0, Math.min(a, len)); b = Math.max(a, Math.min(b, len));
  var r = monaco.Range.fromPositions(model.getPositionAt(a), model.getPositionAt(b));
  cmView.setSelection(monaco.Selection.fromRange(r));
  cmView.revealRange(r);
};
ta.setRangeText = function (text, s, e, mode) {
  var model = cmView.getModel(), len = model.getValueLength(), ins = text || '';
  s = Math.max(0, Math.min(s, len)); e = Math.max(s, Math.min(e, len));
  cmQuiet = true;
  try {
    var range = monaco.Range.fromPositions(model.getPositionAt(s), model.getPositionAt(e));
    cmView.executeEdits('cc-app', [{ range: range, text: ins, forceMoveMarkers: true }]);
    /* the selection is set after the edit so positions map to the new text */
    var tail = model.getPositionAt(s + ins.length);
    if (mode === 'select') cmView.setSelection(monaco.Selection.fromPositions(model.getPositionAt(s), tail));
    else if (mode === 'start') cmView.setSelection(monaco.Selection.fromPositions(model.getPositionAt(s), model.getPositionAt(s)));
    else cmView.setSelection(monaco.Selection.fromPositions(tail, tail));
    cmView.revealRange(monaco.Range.fromPositions(model.getPositionAt(s), tail));
  } finally { cmQuiet = false; }
};
ta.focus = function () { cmView.focus(); };
ta.blur = function () { var inp = cmHost.querySelector('textarea'); if (inp) inp.blur(); };
ta.select = function () { cmView.setSelection(monaco.Selection.fromPositions(cmView.getModel().getFullModelRange().getStartPosition(), cmView.getModel().getFullModelRange().getEndPosition())); };
/* Bridge keyboard events into the app's handlers; keys it handles are kept away from Monaco.
   The listeners live on #cmhost (a stable node): Monaco may rebuild its own DOM subtree. */
cmHost.addEventListener('keydown', function (ev) {
  if (ev.defaultPrevented || ev.ctrlKey && ev.altKey && ev.key === 'AltGraph') return;
  var syn;
  try {
    syn = new KeyboardEvent('keydown', { key: ev.key, code: ev.code, ctrlKey: ev.ctrlKey, metaKey: ev.metaKey, shiftKey: ev.shiftKey, altKey: ev.altKey, repeat: ev.repeat, isComposing: ev.isComposing, cancelable: true });
  } catch (e) { return; }
  ta.dispatchEvent(syn);
  if (syn.defaultPrevented) { ev.preventDefault(); ev.stopPropagation(); }
}, true);
cmHost.addEventListener('pointerdown', function (ev) {
  try { ta.dispatchEvent(new PointerEvent('pointerdown', { pointerId: ev.pointerId, button: ev.button, cancelable: true })); } catch (e) {}
}, true);
cmHost.addEventListener('contextmenu', function (ev) {
  ev.preventDefault(); ev.stopPropagation();
  try { ta.dispatchEvent(new MouseEvent('contextmenu', { clientX: ev.clientX, clientY: ev.clientY, button: ev.button, cancelable: true })); } catch (e) {}
}, true);
cmView.onDidFocusEditorText(function () { ta.dispatchEvent(new FocusEvent('focus')); });
cmView.onDidBlurEditorText(function () { ta.dispatchEvent(new FocusEvent('blur')); });
cmView.onDidChangeModelContent(function () {
  if (cmQuiet) return;
  ta.dispatchEvent(new Event('input'));
  oddSoon();
  if (act() && !ui.showSettings) updateCaret(false);
});
cmView.onDidChangeCursorSelection(function () { if (act() && !ui.showSettings) updateCaret(false); });
/* Suppress the conflicting Monaco keybindings; the app owns these shortcuts
   (find, replace, go-to-line, suggest, comment, folding via its own handlers).
   Ctrl+D is NOT suppressed: it is Monaco's Add Next Occurrence (multi-cursor). */
[[monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyF, 0], [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyH, 0],
 [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyG, 0], [monaco.KeyMod.CtrlCmd | monaco.KeyCode.Space, 0],
 [monaco.KeyMod.CtrlCmd | monaco.KeyCode.Slash, 0], [monaco.KeyCode.F3, 0],
 [monaco.KeyMod.Shift | monaco.KeyCode.F3, 0]].forEach(function (kb) { try { cmView.addCommand(kb[0], function () {}); } catch (e) {} });
var ICON = {
  x: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  trash: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  pen: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1 11-11-3-3L5 16z"/></svg>'
};
var BADGE = { html: ['HTML', 'b-html'], css: ['CSS', 'b-css'], js: ['JS', 'b-js'], md: ['MD', 'b-md'], json: ['{ }', 'b-json'], php: ['PHP', 'b-php'], sql: ['SQL', 'b-sql'], jquery: ['JQ', 'b-jq'], xml: ['XML', 'b-xml'], liquid: ['LQ', 'b-liq'] };
var IMG_RE = /\.(png|jpe?g|gif|webp|bmp|ico|avif)$/i, FONT_RE = /\.(ttf|otf|woff2?)$/i;
function isMedia(f) { return !!f && !!f.bin && (IMG_RE.test(f.name) || FONT_RE.test(f.name)); }
function badge(n) { var b = BADGE[langOf(n)] || (IMG_RE.test(n) ? ['IMG', 'b-img'] : FONT_RE.test(n) ? ['FNT', 'b-fnt'] : [(function(){ var m = /\.([^.\/]+)$/.exec(n); return m && typeof TEXT_RE !== 'undefined' && !TEXT_RE.test(n) ? m[1].toUpperCase().slice(0, 4) : 'TXT'; })(), '']); return '<span class="bd ' + b[1] + '">' + b[0] + '</span>'; }

/* ---------- Toast ---------- */
var toastTimer;
function toast(msg, ms) {
  var t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, ms || 1800);
}

/* ---------- Editor ---------- */
var lineCount = 0, curLineNo = 1, pointerDown = false;
var FO = { n: 0, rec: {}, nl: {}, off: [], name: '', disabled: false, busy: false, gutHtml: '', chord: 0 };
var FOLD_RE = /[\uE001-\uF76F]/, FOLD_G = /[\uE001-\uF76F]/g;
var WRAP = { on: false, tops: [], idx: null };
var FD = { open: false, cs: false, word: false, re: false, pres: false, insel: null, selAtOpen: null, matches: [], cur: -1, timer: 0, bad: false };
function measure() {
  if (!cmView) return;
  var fi = cmView.getOption(monaco.editor.EditorOption.fontInfo);
  if (fi && fi.lineHeight > 0) metrics.lh = fi.lineHeight;
  if (fi && fi.typicalHalfwidthCharacterWidth > 0) metrics.cw = fi.typicalHalfwidthCharacterWidth;
}
/* Big files (and no word wrap) only render the lines near the viewport; the textarea keeps the whole text. */
var VW = { on: false, name: '', timer: 0, lines: null, rows: null, a: 0, b: 0, n: 0, raf: 0 };
var VIRT_MIN = 1500;
function splitHtml(html) {
  var re = /<span[^>]*>|<\/span>|\n/g, out = [], st = [], last = 0, cur = '', m;
  while ((m = re.exec(html))) {
    cur += html.slice(last, m.index); last = re.lastIndex;
    var t = m[0];
    if (t === '\n') { out.push(cur + '</span>'.repeat(st.length)); cur = st.join(''); }
    else if (t === '</span>') { st.pop(); cur += t; } else { st.push(t); cur += t; }
  }
  out.push(cur + html.slice(last) + '</span>'.repeat(st.length));
  return out;
}
function gutEl(line) { return VW.on ? gut.children[line - 1 - VW.a + 1] : gut.children[line - 1]; }
function vRow(i) {
  var mark = '';
  if (VW.lines[i].indexOf('class="fell"') >= 0) mark = '<i class="fc c" data-i="' + i + '"></i>';
  else if (!FO.disabled && FO.fr && FO.fr[i] >= 0) mark = '<i class="fc o" data-i="' + i + '"></i>';
  return '<div>' + (i + 1 + (FO.off ? FO.off[i] || 0 : 0)) + mark + '</div>';
}
/* Work that only needs to be right a moment after typing stops: fold ranges and the widest line. */
function vIdle() {
  clearTimeout(VW.timer); if (!VW.on) return;
  var f = act(); if (!f) return;
  var text = ta.value, ls = text.split('\n'), i, mc = 0, tab = S.settings.tabSize || 2, hasTab = text.indexOf('\t') >= 0;
  FO.fr = foldRanges(text, langOf(f.name), ls);
  for (i = 0; i < ls.length; i++) { var L = ls[i].length; if (hasTab && L < 4000) { var tc = 0; for (var q = 0; q < ls[i].length; q++) if (ls[i].charCodeAt(q) === 9) tc++; L += tc * (tab - 1); } if (L > mc) mc = L; }
  var mw = Math.ceil(mc * metrics.cw) + 'px'; if (VW.mw !== mw) { VW.mw = mw; hl.style.minWidth = mw; }
  vRender(true);
}
function vRender(force) {
  if (!VW.on) return;
  var lh = metrics.lh, st = scroller.scrollTop, vis = Math.ceil(scroller.clientHeight / lh) + 1, n = VW.n;
  var top = Math.max(0, Math.floor((st - PAD) / lh)), bot = Math.min(n, top + vis);
  if (!force && VW.b > VW.a && (top >= VW.a + 60 || VW.a === 0) && (bot <= VW.b - 60 || VW.b === n)) return;
  var a = Math.max(0, top - 200), b = Math.min(n, bot + 200);
  VW.a = a; VW.b = b;
  hl.innerHTML = '<div class="vsp" style="height:' + a * lh + 'px"></div>' + VW.lines.slice(a, b).join('\n');
  var g = '<div class="gsp" style="height:' + a * lh + 'px"></div>';
  for (var i = a; i < b; i++) g += vRow(i);
  g += '<div class="gsp" style="height:' + (n - b) * lh + 'px"></div>';
  gut.innerHTML = g;
  var cur = gutEl(curLineNo); if (cur && cur.classList) cur.classList.add('on');
}
scroller.addEventListener('scroll', function () { if (VW.on) vRender(false); }, { passive: true });
/* Re-highlights only the lines around an edit when the surrounding lines come out identical; otherwise the whole file. */
var HL_CTX = 30;
function vIncremental(text, lang, oddOn) {
  var old = VW.text, ol = VW.lines, n = text.length, on = old.length, lim = Math.min(n, on), p = 0, sfx = 0, i;
  while (p < lim && old.charCodeAt(p) === text.charCodeAt(p)) p++;
  while (sfx < lim - p && old.charCodeAt(on - 1 - sfx) === text.charCodeAt(n - 1 - sfx)) sfx++;
  var newEnd = n - sfx, nlines = VW.nlNew, dl = nlines - ol.length;
  var lsLine = 0, pos = -1;
  while ((pos = text.indexOf('\n', pos + 1)) >= 0 && pos < p) lsLine++;
  var le = lsLine; pos = p - 1;
  while ((pos = text.indexOf('\n', pos + 1)) >= 0 && pos < newEnd) le++;
  var offA = text.lastIndexOf('\n', p - 1) + 1, lineA = lsLine;
  for (i = 0; i < HL_CTX && offA > 0; i++) { offA = text.lastIndexOf('\n', offA - 2) + 1; lineA--; }
  var offE = text.indexOf('\n', newEnd); if (offE < 0) offE = n;
  var Bl = le;
  for (i = 0; i < HL_CTX && offE < n; i++) { offE = text.indexOf('\n', offE + 1); if (offE < 0) offE = n; Bl++; }
  var regionText = text.slice(offA, offE);
  var html = highlight(regionText, lang); if (oddOn && ODD_RE.test(regionText)) html = oddWs(html);
  var rl = splitHtml(html), oldBl = Bl - dl;
  if (rl.length !== Bl - lineA + 1 || oldBl >= ol.length || oldBl < le - dl) return null;
  for (i = 0; i < lsLine - lineA; i++) if (rl[i] !== ol[lineA + i]) return null;
  for (i = le + 1; i <= Bl; i++) if (rl[i - lineA] !== ol[i - dl]) return null;
  var out = ol.slice(0, lineA).concat(rl, ol.slice(oldBl + 1));
  return out.length === nlines ? out : null;
}
function paint() {
  var f = act(); if (!f) return;
  var text = ta.value, nl = 0, p0 = -1;
  while ((p0 = text.indexOf('\n', p0 + 1)) >= 0) nl++;
  lineCount = nl + 1;
  FO.fr = null;
  /* Monaco draws the text; only the language support has to track the mode here. */
  var lang = langOf(f.name);
  if (cmLangCur !== lang) {
    cmLangCur = lang;
    var ids = { js: 'javascript', jquery: 'javascript', css: 'css', html: 'html', json: 'json', md: 'markdown', php: 'php', sql: 'sql', xml: 'xml', liquid: 'liquid' };
    monaco.editor.setModelLanguage(cmView.getModel(), ids[lang] || 'plaintext');
  }
  if (FD.open) fdSoon();
}
function updateCaret(reveal) {
  var f = act(); if (!f) return;
  var pos = cmView.getPosition();
  var sel = cmView.getSelection(), model = cmView.getModel();
  var s = sel ? model.getOffsetAt(sel.getStartPosition()) : 0;
  var e = sel ? model.getOffsetAt(sel.getEndPosition()) : 0;
  $('#stPos').textContent = 'Ln ' + pos.lineNumber + ', Col ' + pos.column + (e > s ? ' (' + (e - s) + ' selected)' : '');
  /* active-line bar and gutter highlight are drawn by Monaco (renderLineHighlight) */
  curline.hidden = true;
  curLineNo = pos.lineNumber;
}
function revealCaret() { /* scrolling to the caret is handled by the adapter's setSelectionRange */ }
function loadDiskBlob(f) {
  if (!FS.root || FS.fh[f.name] || f._bp) return;
  f._bp = true;
  diskDir(dirName(f.name), false).then(function (d) { return d.getFileHandle(baseName(f.name)); }).then(function (h) { return h.getFile(); })
    .then(function (file) { IMG[f.name] = file; }, function () { f.err = true; })
    .then(function () { f._bp = false; if (act() === f && !ui.showSettings) loadEditor(); });
}
function fmtSize(n) { return n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(1) + ' MB'; }
var fontFace = null, fontTok = 0;
function showFont(f, blob) {
  var info = $('#imgInfo'), spec = $('#fontSpec'), tok = ++fontTok;
  $('#imgBox').hidden = true; $('#fontBox').hidden = false;
  if (fontFace) { try { document.fonts.delete(fontFace); } catch (e) {} fontFace = null; }
  spec.textContent = '';
  if (!blob) { if (FS.root && !f.err) loadDiskBlob(f); info.textContent = f.err ? f.name + ': could not be read from the folder.' : FS.root ? 'Loading ' + f.name + '...' : idb ? 'Loading ' + f.name + '...' : f.name + ': the font data is not available in this browser session.'; return; }
  info.textContent = f.name + '  ·  ' + fmtSize(blob.size) + '  ·  loading...';
  blob.arrayBuffer().then(function (buf) {
    var face = new FontFace('ccfont' + tok, buf);
    return face.load().then(function () { return face; });
  }).then(function (face) {
    if (tok !== fontTok) return;
    document.fonts.add(face); fontFace = face;
    info.textContent = f.name + '  ·  ' + fmtSize(blob.size) + '  ·  ' + (blob.type || f.bin);
    fontSpec();
  }).catch(function () { if (tok === fontTok) info.textContent = f.name + ': this font could not be loaded.'; });
}
function fontSpec() {
  if (!fontFace) return;
  var t = $('#fontText').value || ' ', fam = "'" + fontFace.family + "'", h = '';
  [12, 18, 24, 36, 48, 72].forEach(function (px) { h += '<div class="fsec"><small>' + px + ' px</small><div style="font:' + px + 'px ' + fam + '">' + esc(t) + '</div></div>'; });
  h += '<div class="fsec"><small>Characters</small><div style="font:24px ' + fam + '">ABCDEFGHIJKLMNOPQRSTUVWXYZ\nabcdefghijklmnopqrstuvwxyz\n0123456789 !?@#$%&amp;*()[]{}&lt;&gt;/\\|+-=.,:;\'"</div></div>';
  $('#fontSpec').innerHTML = h;
}
$('#fontText').addEventListener('input', fontSpec);
var imgUrl = '';
function showImage(f) {
  var img = $('#imgEl'), info = $('#imgInfo'), box = $('#imgBox'), blob = IMG[f.name];
  if (FONT_RE.test(f.name)) { showFont(f, blob); return; }
  box.hidden = false; $('#fontBox').hidden = true;
  box.classList.remove('actual');
  if (imgUrl) { URL.revokeObjectURL(imgUrl); imgUrl = ''; }
  if (!blob) { img.removeAttribute('src'); if (FS.root && !f.err) loadDiskBlob(f); info.textContent = f.err ? f.name + ': could not be read from the folder.' : FS.root ? 'Loading ' + f.name + '...' : idb ? 'Loading ' + f.name + '...' : f.name + ': the image data is not available in this browser session.'; return; }
  try { imgUrl = URL.createObjectURL(blob); } catch (e) { info.textContent = f.name + ': this image could not be displayed.'; return; }
  img.src = imgUrl;
  info.textContent = f.name + '  ·  ' + fmtSize(blob.size) + '  ·  ' + (blob.type || f.bin);
  img.onload = function () { info.textContent = f.name + '  ·  ' + img.naturalWidth + ' × ' + img.naturalHeight + '  ·  ' + fmtSize(blob.size) + '  ·  ' + (blob.type || f.bin) + '  ·  click to toggle actual size'; };
  img.onerror = function () { info.textContent = f.name + ': this image could not be displayed.'; };
}
$('#imgEl').addEventListener('click', function () { $('#imgBox').classList.toggle('actual'); });
/* Per-file view state (scroll position, caret and selection), like VS Code: switching
   tabs brings each file back to where you left it, and it survives a reload. Plain
   pixel values are stored so the restore is exact and cannot drift across reloads. */
var lastLoadedName = null;
var scrollPersistTimer = 0;
cmView.onDidScrollChange(function () {
  clearTimeout(scrollPersistTimer);
  scrollPersistTimer = setTimeout(persistSoon, 400);
});
function captureViewState() {
  if (ui.showSettings || !lastLoadedName) return;
  var pf = byName(lastLoadedName);
  if (pf && !pf.bin) {
    try {
      pf.vstate = { top: cmView.getScrollTop(), left: cmView.getScrollLeft(), s: ta.selectionStart, e: ta.selectionEnd };
    } catch (e) {}
  }
}
function loadEditor() {
  acClose();
  var f = act(), showSet = ui.showSettings, isBin = isMedia(f) && !showSet, has = !!f && !showSet && !isBin;
  if (has) captureViewState();
  $('#imgView').hidden = !isBin;
  if (!has && FD.open) { FD.open = false; $('#fw').hidden = true; fmatch.innerHTML = ''; fmSet([], -1); }
  scrollerEl.hidden = !has; $('#empty').hidden = has || showSet || isBin; $('#settingsView').hidden = !showSet; $('#btnSettings').classList.toggle('on', showSet);
  $('#stLang').textContent = has ? LANGNAME[langOf(f.name)] : (isBin ? (FONT_RE.test(f.name) ? 'Font' : 'Image') : '');
  if (!has) { $('#stPos').textContent = ''; if (isBin) showImage(f); else if (showSet) renderSettings(); else renderWelcome(); return; }
  FO.n = 0; FO.rec = {}; FO.nl = {}; FO.name = f.name; FO.disabled = false;
  ta.value = f.content;
  lineCount = 0; paint(); oddSoon(true);
  var vs = f.vstate && typeof f.vstate === 'object' && typeof f.vstate.top === 'number' ? f.vstate : null;
  if (vs) {
    ta.setSelectionRange(Math.min(vs.s || 0, f.content.length), Math.min(vs.e || vs.s || 0, f.content.length));
    cmView.setScrollTop(vs.top); cmView.setScrollLeft(vs.left || 0);
  } else { scroller.scrollTop = 0; scroller.scrollLeft = 0; ta.setSelectionRange(0, 0); }
  measure(); updateCaret(false);
  lastLoadedName = f.name;
  if (FD.open) { FD.insel = null; $('#fSel').setAttribute('aria-pressed', 'false'); fdSoon(); }
}
function insertText(text) {
  ta.focus();
  if (!document.execCommand('insertText', false, text)) {
    ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
}
function deleteSel() {
  if (!document.execCommand('delete')) {
    ta.setRangeText('', ta.selectionStart, ta.selectionEnd, 'end');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
}
function lineRange() {
  var v = ta.value, s = ta.selectionStart, en = ta.selectionEnd;
  var ls = v.lastIndexOf('\n', s - 1) + 1;
  var endPos = (en > s && v.charAt(en - 1) === '\n') ? en - 1 : en;
  var le = v.indexOf('\n', endPos); if (le < 0) le = v.length;
  return { ls: ls, le: le, s: s, en: en, block: v.slice(ls, le) };
}
function indentLines(out) {
  var r = lineRange(), lines = r.block.split('\n'), first = 0, unit = indentUnit(), outRe = new RegExp('^( {1,' + S.settings.tabSize + '}|\\t)');
  var nl = lines.map(function (l, i) {
    if (!out) { if (i === 0) first = unit.length; return unit + l; }
    var m = outRe.exec(l), n = m ? m[0].length : 0;
    if (i === 0) first = -n;
    return l.slice(n);
  }).join('\n');
  ta.setSelectionRange(r.ls, r.le); insertText(nl);
  ta.setSelectionRange(Math.max(r.ls, r.s + first), r.en + nl.length - r.block.length);
}
var CM = { js: ['// ', ''], jquery: ['// ', ''], php: ['// ', ''], sql: ['-- ', ''], css: ['/* ', ' */'], html: ['<!' + '-- ', ' --' + '>'], xml: ['<!' + '-- ', ' --' + '>'], liquid: ['<!' + '-- ', ' --' + '>'], md: ['<!' + '-- ', ' --' + '>'] };
function toggleComment() {
  var f = act(); if (!f) return;
  var c = CM[langOf(f.name)]; if (!c) return;
  var r = lineRange(), pre = c[0], suf = c[1], lines = r.block.split('\n');
  var nb = lines.filter(function (l) { return l.trim(); });
  var all = nb.length > 0 && nb.every(function (l) { var t = l.trim(); return t.indexOf(pre.trim()) === 0 && (!suf || t.slice(-suf.trim().length) === suf.trim()); });
  var nl = lines.map(function (l) {
    if (!l.trim()) return l;
    var ind = /^\s*/.exec(l)[0], body = l.slice(ind.length);
    if (all) {
      body = body.slice(pre.trim().length);
      if (body.charAt(0) === ' ') body = body.slice(1);
      if (suf) body = body.replace(/\s*(\*\/|-->)\s*$/, '');
      return ind + body;
    }
    return ind + pre + body + suf;
  }).join('\n');
  ta.setSelectionRange(r.ls, r.le); insertText(nl);
  ta.setSelectionRange(r.ls, r.ls + nl.length);
}
var PAIRS = { '(': ')', '[': ']', '{': '}' };
ta.addEventListener('keydown', function (e) {
  if (acKey(e)) return;
  var mod = e.ctrlKey || e.metaKey;
  if (mod && e.key === '/') { e.preventDefault(); toggleComment(); return; }
  var lk = (e.key || '').toLowerCase();
  if (mod && e.shiftKey && !e.altKey && e.code === 'KeyM') { e.preventDefault(); probToggle(); return; }
  if (mod && e.shiftKey && !e.altKey && e.code === 'BracketLeft') { e.preventDefault(); foldCaret(); return; }
  if (mod && e.shiftKey && !e.altKey && e.code === 'BracketRight') { e.preventDefault(); unfoldCaret(); return; }
  if (FO.chord && Date.now() - FO.chord < 2000 && mod) {
    FO.chord = 0;
    if (e.key === '0') { e.preventDefault(); foldAll(); return; }
    if (lk === 'j') { e.preventDefault(); unfoldAll(); return; }
    if (lk === 'l') { e.preventDefault(); var vv = ta.value, ii = lineOfPos(vv, ta.selectionStart); toggleFold(ii); return; }
  }
  if (mod && !e.shiftKey && !e.altKey && lk === 'k') { e.preventDefault(); FO.chord = Date.now(); toast('Ctrl+K pressed. Waiting for the second key of the chord...', 1500); return; }
  if (mod && !e.shiftKey && !e.altKey && lk === 'l') { e.preventDefault(); selLine(); return; }
  if (e.altKey && !mod && !e.shiftKey && e.code === 'KeyL') { e.preventDefault(); selLineUp(); return; }
  if (e.altKey && e.shiftKey && !mod && e.key === 'ArrowRight') { e.preventDefault(); expandSel(); return; }
  if (e.altKey && e.shiftKey && !mod && e.key === 'ArrowLeft') { e.preventDefault(); shrinkSel(); return; }
  if (mod && e.shiftKey && !e.altKey && (e.key || '').toLowerCase() === 'a') { e.preventDefault(); toggleBlockComment(); return; }
  if (e.key === 'Tab' && !mod && !e.altKey && !e.shiftKey && ta.selectionStart === ta.selectionEnd && emmetExpand(true)) { e.preventDefault(); return; }
  if (e.key === 'Tab' && !mod && !e.altKey) {
    e.preventDefault();
    var multi = ta.selectionStart !== ta.selectionEnd && ta.value.slice(ta.selectionStart, ta.selectionEnd).indexOf('\n') >= 0;
    if (multi || e.shiftKey) indentLines(e.shiftKey); else insertText(indentUnit());
    return;
  }
  if (mod) return;
  var v = ta.value, s = ta.selectionStart, en = ta.selectionEnd, prev = v.charAt(s - 1), next = v.charAt(s);
  var f = act(), lang = f ? langOf(f.name) : '';
  if (e.key === 'Enter' && s === en && S.settings.autoIndent) {
    e.preventDefault();
    var ls = v.lastIndexOf('\n', s - 1) + 1, ind = /^[ \t]*/.exec(v.slice(ls, s))[0];
    if (PAIRS[prev]) {
      var u = indentUnit();
      if (PAIRS[prev] === next) { insertText('\n' + ind + u + '\n' + ind); ta.setSelectionRange(s + 1 + ind.length + u.length, s + 1 + ind.length + u.length); }
      else insertText('\n' + ind + u);
    } else insertText('\n' + ind);
    return;
  }
  if (S.settings.autoClose && e.key === 'Backspace' && s === en && prev && PAIRS[prev] === next) {
    e.preventDefault(); ta.setSelectionRange(s - 1, s + 1); deleteSel(); return;
  }
  if (e.key.length !== 1) return;
  if (S.settings.autoClose && PAIRS[e.key]) {
    e.preventDefault();
    if (s !== en) { insertText(e.key + v.slice(s, en) + PAIRS[e.key]); ta.setSelectionRange(s + 1, en + 1); }
    else { insertText(e.key + PAIRS[e.key]); ta.setSelectionRange(s + 1, s + 1); }
    return;
  }
  if (S.settings.autoClose && ')]}'.indexOf(e.key) >= 0 && s === en && next === e.key) { e.preventDefault(); ta.setSelectionRange(s + 1, s + 1); return; }
  if (S.settings.autoClose && (e.key === '"' || e.key === "'" || e.key === '`') && lang && lang !== 'md') {
    if (s === en && next === e.key) { e.preventDefault(); ta.setSelectionRange(s + 1, s + 1); return; }
    if (s === en && !/\w/.test(prev || '') && (!next || /[\s)\]}>,;]/.test(next))) {
      e.preventDefault(); insertText(e.key + e.key); ta.setSelectionRange(s + 1, s + 1); if (e.key !== '`') acUpdate(false); return;
    }
    if (s !== en) { e.preventDefault(); insertText(e.key + v.slice(s, en) + e.key); ta.setSelectionRange(s + 1, en + 1); }
  }
});
ta.addEventListener('input', function (ev) {
  var f = act(); if (!f || f.bin) return;
  var wasDirty = f.content !== f.saved;
  f.content = expandFolds(ta.value); paint(); updateCaret(true);
  if (wasDirty !== (f.content !== f.saved)) { renderTabs(); renderTree(); }
  persistSoon(); maybeAutosave();
  if (ev.inputType && ev.inputType.indexOf('delete') === 0) acClose(); else acUpdate(false);
});
ta.addEventListener('pointerdown', function () { pointerDown = true; });
document.addEventListener('pointerup', function () { pointerDown = false; });
document.addEventListener('selectionchange', function () {
  if (edFocused()) updateCaret(!pointerDown);
  if (AC.open && ta.selectionStart !== AC.caret) acClose();
});
scroller.addEventListener('mousedown', function (e) {
  if (e.target === scroller || e.target.classList.contains('ed-inner')) { e.preventDefault(); ta.focus(); }
});

/* ---------- Block comment and Emmet ---------- */
var BM = { js: ['/*', '*/'], jquery: ['/*', '*/'], php: ['/*', '*/'], sql: ['/*', '*/'], css: ['/*', '*/'], html: ['<!' + '--', '--' + '>'], xml: ['<!' + '--', '--' + '>'], liquid: ['<!' + '--', '--' + '>'], md: ['<!' + '--', '--' + '>'] };
function toggleBlockComment() {
  var f = act(); if (!f) return;
  var b = BM[langOf(f.name)]; if (!b) { toast('No block comment for this file type'); return; }
  var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd;
  if (s === e) { var r = lineRange(); s = r.ls + /^[ \t]*/.exec(r.block)[0].length; e = r.le; if (s >= e) return; }
  var txt = v.slice(s, e), t = txt.trim();
  var out;
  if (t.length >= b[0].length + b[1].length && t.indexOf(b[0]) === 0 && t.slice(-b[1].length) === b[1]) {
    out = t.slice(b[0].length, t.length - b[1].length).replace(/^ /, '').replace(/ $/, '');
    var lead = txt.slice(0, txt.indexOf(t)), trail = txt.slice(txt.indexOf(t) + t.length);
    out = lead + out + trail;
  } else out = b[0] + ' ' + txt + ' ' + b[1];
  ta.setSelectionRange(s, e); insertText(out);
  ta.setSelectionRange(s, s + out.length);
}
var EM_TAGS = {}; 'a abbr address article aside audio b blockquote body br button canvas caption code col colgroup dd details div dl dt em fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 head header hr html i iframe img input label legend li link main mark menu meta nav ol optgroup option p pre section select small span strong style sub summary sup table tbody td template textarea tfoot th thead title tr u ul video script'.split(' ').forEach(function (t) { EM_TAGS[t] = 1; });
var EM_VOID = { br: 1, hr: 1, img: 1, input: 1, link: 1, meta: 1, col: 1 };
var EM_ATTR = { a: ' href=""', img: ' src="" alt=""', input: ' type="text"', link: ' rel="stylesheet" href=""', form: ' action=""', script: ' src=""' };
function emParse(src) {
  var i = 0, s = src;
  function num() { var m = /^\d+/.exec(s.slice(i)); if (!m) return 1; i += m[0].length; return +m[0]; }
  function unit() {
    if (s.charAt(i) === '(') {
      i++; var kids = seq(); if (s.charAt(i) !== ')') throw 0; i++;
      var g = { group: true, kids: kids, rep: 1 }; if (s.charAt(i) === '*') { i++; g.rep = num(); } return g;
    }
    var n = { tag: '', id: '', cls: [], attrs: [], text: '', kids: [], rep: 1 }, m = /^[A-Za-z][\w:-]*/.exec(s.slice(i)), any = false;
    if (m) { n.tag = m[0].toLowerCase(); i += m[0].length; any = true; }
    for (;;) {
      var c = s.charAt(i);
      if (c === '#') { i++; m = /^[\w$-]+/.exec(s.slice(i)); if (!m) throw 0; n.id = m[0]; i += m[0].length; any = true; }
      else if (c === '.') { i++; m = /^[\w$-]+/.exec(s.slice(i)); if (!m) throw 0; n.cls.push(m[0]); i += m[0].length; any = true; }
      else if (c === '[') {
        var end = s.indexOf(']', i); if (end < 0) throw 0;
        var body = s.slice(i + 1, end), re = /([\w:@.-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s\]]*)))?/g, am;
        while ((am = re.exec(body))) n.attrs.push([am[1], am[2] !== undefined ? am[2] : am[3] !== undefined ? am[3] : am[4] || '']);
        i = end + 1; any = true;
      } else if (c === '{') {
        var e2 = s.indexOf('}', i); if (e2 < 0) throw 0;
        n.text += s.slice(i + 1, e2); i = e2 + 1; any = true;
      } else break;
    }
    if (!any) throw 0;
    if (s.charAt(i) === '*') { i++; n.rep = num(); }
    return n;
  }
  function seq() {
    var list = [];
    while (i < s.length && s.charAt(i) !== ')' && s.charAt(i) !== '^') {
      var u = unit(); list.push(u);
      var c = s.charAt(i);
      if (c === '+') { i++; continue; }
      if (c === '>') {
        i++; var kids = seq(); u.kids = u.kids.concat(kids);
        if (s.charAt(i) === '^') { i++; continue; }
        break;
      }
      break;
    }
    return list;
  }
  var tree = seq(); if (i < s.length) throw 0;
  return tree;
}
function emRender(nodes, parent, unit, st, idx) {
  var out = [];
  nodes.forEach(function (n) {
    for (var k = 1; k <= n.rep; k++) {
      var kk = n.rep > 1 ? k : (idx || 1);
      var num = function (t) { return t.replace(/\$+/g, function (d) { return String(kk).padStart(d.length, '0'); }); };
      if (n.group) { out.push(emRender(n.kids, parent, unit, st, kk)); continue; }
      var tag = n.tag || (parent === 'ul' || parent === 'ol' ? 'li' : parent === 'table' || parent === 'tbody' ? 'tr' : parent === 'tr' ? 'td' : parent === 'p' || parent === 'span' ? 'span' : 'div');
      var a = '', have = {};
      n.attrs.forEach(function (p) { have[p[0]] = 1; });
      if (n.id) a += ' id="' + num(n.id) + '"';
      if (n.cls.length) a += ' class="' + num(n.cls.join(' ')) + '"';
      n.attrs.forEach(function (p) { a += ' ' + p[0] + '="' + num(p[1]) + '"'; });
      var defaults = EM_ATTR[tag] || '';
      if (defaults) defaults.replace(/ ([\w-]+)="([^"]*)"/g, function (_, an, av) { if (!have[an]) { a += ' ' + an + '="' + (an === 'src' || an === 'href' || an === 'action' ? (st.caret ? '' : (st.caret = 1, '\u0001')) : av) + '"'; } return ''; });
      if (EM_VOID[tag]) { out.push('<' + tag + a + '>'); continue; }
      var kids = n.kids.length ? emRender(n.kids, tag, unit, st, kk) : '';
      var text = num(n.text);
      if (kids) out.push('<' + tag + a + '>' + (text ? text : '') + '\n' + kids.replace(/^/gm, unit) + '\n</' + tag + '>');
      else { if (!text && !st.caret) { st.caret = 1; text = '\u0001'; } out.push('<' + tag + a + '>' + text + '</' + tag + '>'); }
    }
  });
  return out.join('\n');
}
function emAbbrBefore(v, pos) {
  var depth = 0, i = pos;
  while (i > 0) {
    var ch = v.charAt(i - 1);
    if (ch === ']' || ch === '}' || ch === ')') depth++;
    else if (ch === '[' || ch === '{' || ch === '(') { if (depth === 0) break; depth--; }
    else if (depth === 0 && (/\s/.test(ch) || ch === '<' || ch === '"' || ch === "'" || ch === '=')) break;
    else if (ch === '\n') break;
    i--;
  }
  return { s: i, text: v.slice(i, pos) };
}
function emmetExpand(silent) {
  if (S.settings.emmet === false) { if (!silent) toast('Emmet is turned off in Settings'); return false; }
  var f = act(); if (!f || ['html', 'liquid', 'php'].indexOf(langOf(f.name)) < 0) { if (!silent) toast('Emmet works in HTML files'); return false; }
  var v = ta.value, pos = ta.selectionStart, ab = emAbbrBefore(v, pos), t = ab.text, out;
  if (!t) { if (!silent) toast('No abbreviation to expand'); return false; }
  var unit = indentUnit(), lineStart = v.lastIndexOf('\n', ab.s - 1) + 1, base = /^[ \t]*/.exec(v.slice(lineStart, ab.s))[0];
  if (t === '!') {
    out = '<!DOCTYPE html>\n<html lang="en">\n<head>\n' + unit + '<meta charset="UTF-8">\n' + unit + '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n' + unit + '<title>Document</title>\n</head>\n<body>\n' + unit + '\u0001\n</body>\n</html>';
  } else if (SNIPS[t.toLowerCase()]) {
    out = SNIPS[t.toLowerCase()].body;
  } else {
    if (/^[a-z][\w:-]*$/i.test(t) && !EM_TAGS[t.toLowerCase()]) { if (!silent) toast('No abbreviation to expand'); return false; }
    if (/^[\w:-]+$/.test(t) && !/^[a-z]/i.test(t)) return false;
    var tree; try { tree = emParse(t); } catch (e) { if (!silent) toast('Not a valid Emmet abbreviation'); return false; }
    out = emRender(tree, '', unit, { caret: 0 });
  }
  out = out.replace(/\n/g, '\n' + base);
  var ci = out.indexOf('\u0001'); out = out.replace('\u0001', '');
  ta.setSelectionRange(ab.s, pos); insertText(out);
  var np = ab.s + (ci < 0 ? out.length : ci); ta.setSelectionRange(np, np);
  return true;
}

/* ---------- Find and replace in the editor ---------- */
var fw = $('#fw'), fq = $('#fq'), fr = $('#fr'), fmatch = document.createElement('div');
fmatch.className = 'fmatch'; fmatch.setAttribute('aria-hidden', 'true');
$('.code').insertBefore(fmatch, $('#curline'));
function fdSource() { var q = fq.value, src = FD.re ? q : reEsc(q); return FD.word ? '\\b(?:' + src + ')\\b' : src; }
function fdRegex(g) { return new RegExp(fdSource(), (g ? 'g' : '') + (FD.cs ? '' : 'i') + (FD.re ? 'm' : '')); }
function fdScan() {
  var text = ta.value, out = [], re = null, m;
  FD.bad = false;
  if (fq.value) { try { re = fdRegex(true); } catch (e) { FD.bad = true; } }
  if (re) {
    var lo = 0, hi = text.length; if (FD.insel) { lo = FD.insel[0]; hi = FD.insel[1]; }
    while ((m = re.exec(text)) && out.length < 20000) {
      if (m[0] === '') { re.lastIndex++; continue; }
      if (m.index >= lo && m.index + m[0].length <= hi) out.push({ s: m.index, e: m.index + m[0].length });
    }
  }
  FD.matches = out;
}
function fdPick(pos) {
  var ms = FD.matches; if (!ms.length) return -1;
  for (var i = 0; i < ms.length; i++) if (ms[i].s >= pos) return i;
  return 0;
}
function fdCount() {
  var n = FD.matches.length, el = $('#fCnt');
  el.textContent = n ? (FD.cur >= 0 ? (FD.cur + 1) : '?') + ' of ' + (n >= 20000 ? '20000+' : n) : 'No results';
  el.classList.toggle('none', !n && !!fq.value);
  $('#fqBox').classList.toggle('bad', FD.bad);
  $('#fPrev').disabled = $('#fNext').disabled = !n;
}
function fdRender() {
  var ms = FD.matches;
  if (!FD.open || !ms.length || ui.showSettings || !act()) { fmSet([], -1); fmatch.innerHTML = ''; return; }
  /* match highlighting is drawn by Monaco decorations (cc-fm classes) */
  fmSet(ms, FD.cur);
  fmatch.innerHTML = '';
}
function fdSelect() {
  var m = FD.matches[FD.cur]; if (!m) return;
  ta.setSelectionRange(m.s, m.e); updateCaret(true);
}
function fdRefresh(from, select) {
  clearTimeout(FD.timer);
  fdScan(); FD.cur = fdPick(from);
  if (select && FD.cur >= 0) fdSelect();
  fdCount(); fdRender();
}
function fdSoon() { clearTimeout(FD.timer); FD.timer = setTimeout(function () { if (!FD.open) return; fdScan(); FD.cur = fdPick(ta.selectionStart); fdCount(); fdRender(); }, 60); }
function fdMove(dir) {
  var ms = FD.matches, n = ms.length; if (!n) return;
  var cm = ms[FD.cur], s = ta.selectionStart, e = ta.selectionEnd, c = -1, i;
  if (cm && cm.s === s && cm.e === e) c = (FD.cur + dir + n) % n;
  else if (dir > 0) { c = fdPick(e); }
  else { for (i = n - 1; i >= 0; i--) if (ms[i].e <= s) { c = i; break; } if (c < 0) c = n - 1; }
  FD.cur = c; fdSelect(); fdCount(); fdRender();
}
function setFdRep(v) { $('#fRepRow').hidden = !v; $('#fwTgl').setAttribute('aria-expanded', v ? 'true' : 'false'); }
function wordAtCaret() {
  var v = ta.value, p = ta.selectionStart, a = p, b = p;
  while (a > 0 && /\w/.test(v.charAt(a - 1))) a--;
  while (b < v.length && /\w/.test(v.charAt(b))) b++;
  return v.slice(a, b);
}
function fdOpen(rep) {
  if (!hasEditor()) return;
  if (FOLD_RE.test(ta.value)) unfoldAll();
  acClose();
  var s = ta.selectionStart, e = ta.selectionEnd, wasOpen = FD.open;
  if (!wasOpen) {
    FD.selAtOpen = e > s ? [s, e] : null;
    var sel = e > s ? ta.value.slice(s, e) : wordAtCaret();
    if (e > s && sel.indexOf('\n') >= 0) { FD.insel = [s, e]; $('#fSel').setAttribute('aria-pressed', 'true'); sel = ''; }
    if (sel) fq.value = sel;
  } else if (e > s && ta.value.slice(s, e).indexOf('\n') < 0 && edFocused()) fq.value = ta.value.slice(s, e);
  FD.open = true; fw.hidden = false;
  if (rep) setFdRep(true);
  fdRefresh(s, false);
  var f = (rep && fq.value) ? fr : fq; f.focus(); f.select();
}
function fdClose() {
  if (!FD.open) return;
  FD.open = false; fw.hidden = true; fmatch.innerHTML = ''; clearTimeout(FD.timer);
  if (act() && !narrowMQ.matches) ta.focus({ preventScroll: true });
}
function fdFlag(key, btn) {
  FD[key] = !FD[key]; $(btn).setAttribute('aria-pressed', FD[key] ? 'true' : 'false');
  if (key !== 'pres') fdRefresh(ta.selectionStart, true);
  (document.activeElement === fr ? fr : fq).focus();
}
function fdExpand(m, one) {
  var r = FD.re ? m.replace(one, fr.value) : fr.value;
  return FD.pres ? keepCase(m, r) : r;
}
function fdReplaceOne() {
  var m = FD.matches[FD.cur];
  if (!m || ta.selectionStart !== m.s || ta.selectionEnd !== m.e) { fdMove(1); return; }
  var out = fdExpand(ta.value.slice(m.s, m.e), fdRegex(false)), grew = out.length - (m.e - m.s);
  insertText(out);
  if (FD.insel) FD.insel[1] += grew;
  var caret = m.s + out.length;
  fdRefresh(caret, true);
  fr.focus();
}
function fdReplaceAll() {
  var n = FD.matches.length; if (!n) return;
  var text = ta.value, lo = 0, hi = text.length, one = fdRegex(false), pos = ta.selectionStart;
  if (FD.insel) { lo = FD.insel[0]; hi = FD.insel[1]; }
  var seg = text.slice(lo, hi).replace(fdRegex(true), function (mm) { return mm === '' ? mm : fdExpand(mm, one); });
  var next = text.slice(0, lo) + seg + text.slice(hi);
  if (next === text) return;
  ta.setSelectionRange(0, text.length); insertText(next);
  if (FD.insel) FD.insel[1] += next.length - text.length;
  var p = Math.min(pos, next.length); ta.setSelectionRange(p, p); updateCaret(false);
  fdRefresh(p, false); FD.cur = -1; fdCount(); fdRender();
  toast('Replaced ' + n + (n === 1 ? ' occurrence' : ' occurrences'));
  fr.focus();
}
function fdToggleSel() {
  var btn = $('#fSel');
  if (FD.insel) { FD.insel = null; btn.setAttribute('aria-pressed', 'false'); }
  else {
    var r = FD.selAtOpen, s = ta.selectionStart, e = ta.selectionEnd;
    if (e > s && !(FD.matches[FD.cur] && FD.matches[FD.cur].s === s && FD.matches[FD.cur].e === e)) r = [s, e];
    if (!r) { toast('Select some text first'); return; }
    FD.insel = r.slice(); btn.setAttribute('aria-pressed', 'true');
  }
  fdRefresh(FD.insel ? FD.insel[0] : ta.selectionStart, false); fq.focus();
}
fq.addEventListener('input', function () { fdRefresh(ta.selectionStart, true); });
fw.addEventListener('keydown', function (e) {
  var k = e.key, mod = e.ctrlKey || e.metaKey;
  if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); fdClose(); return; }
  if (k === 'Enter' && mod && e.altKey) { e.preventDefault(); fdReplaceAll(); return; }
  if (k === 'Enter' && e.target === fq) { e.preventDefault(); fdMove(e.shiftKey ? -1 : 1); return; }
  if (k === 'Enter' && e.target === fr) { e.preventDefault(); fdReplaceOne(); return; }
  if (k === 'F3') { e.preventDefault(); fdMove(e.shiftKey ? -1 : 1); return; }
  if (e.altKey && !mod) {
    var lk = (k || '').toLowerCase(), code = e.code;
    var map = { KeyC: ['cs', '#fCase'], KeyW: ['word', '#fWord'], KeyR: ['re', '#fRe'], KeyP: ['pres', '#fPres'] };
    if (map[code]) { e.preventDefault(); fdFlag(map[code][0], map[code][1]); return; }
    if (code === 'KeyL') { e.preventDefault(); fdToggleSel(); return; }
  }
});
$('#fCase').addEventListener('click', function () { fdFlag('cs', '#fCase'); });
$('#fWord').addEventListener('click', function () { fdFlag('word', '#fWord'); });
$('#fRe').addEventListener('click', function () { fdFlag('re', '#fRe'); });
$('#fPres').addEventListener('click', function () { fdFlag('pres', '#fPres'); });
$('#fPrev').addEventListener('click', function () { fdMove(-1); });
$('#fNext').addEventListener('click', function () { fdMove(1); });
$('#fSel').addEventListener('click', fdToggleSel);
$('#fClose').addEventListener('click', fdClose);
$('#fRepOne').addEventListener('click', fdReplaceOne);
$('#fRepAll').addEventListener('click', fdReplaceAll);
$('#fwTgl').addEventListener('click', function () { var on = $('#fRepRow').hidden; setFdRep(on); (on ? fr : fq).focus(); });
fw.addEventListener('mousedown', function (e) { if (e.target.closest('button')) e.preventDefault(); });

/* ---------- Editor context menu ---------- */
var ctx = $('#ctx');
function clip(kind) {
  ta.focus();
  var s = ta.selectionStart, e = ta.selectionEnd, whole = false;
  if (s === e) { var r = lineRange(); ta.setSelectionRange(r.ls, Math.min(ta.value.length, r.le + 1)); whole = true; }
  var txt = ta.value.slice(ta.selectionStart, ta.selectionEnd), ok = false;
  try { ok = document.execCommand(kind); } catch (x) {}
  if (!ok) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(function () { toast('The browser blocked clipboard access'); });
    if (kind === 'cut') deleteSel();
  }
  if (whole && kind === 'copy') ta.setSelectionRange(s, e);
}
function pasteClip() {
  ta.focus();
  if (!navigator.clipboard || !navigator.clipboard.readText) { toast('Press Ctrl+V to paste', 3000); return; }
  navigator.clipboard.readText().then(function (t) { ta.focus(); if (t) insertText(t); }).catch(function () { toast('The browser blocked clipboard access. Press Ctrl+V to paste.', 3500); });
}
function ctxModel() {
  var f = act(), lang = f ? langOf(f.name) : '';
  return [
    { label: 'Undo', key: 'Ctrl+Z', run: function () { ta.focus(); cmView.trigger('app', 'undo'); } },
    { label: 'Redo', key: 'Ctrl+Y', run: function () { ta.focus(); cmView.trigger('app', 'redo'); } },
    { sep: 1 },
    { label: 'Cut', key: 'Ctrl+X', run: function () { clip('cut'); } },
    { label: 'Copy', key: 'Ctrl+C', run: function () { clip('copy'); } },
    { label: 'Paste', key: 'Ctrl+V', run: pasteClip },
    { label: 'Delete', key: 'Del', run: function () { ta.focus(); if (ta.selectionStart !== ta.selectionEnd) insertText(''); } },
    { sep: 1 },
    { label: 'Find', key: 'Ctrl+F', run: function () { fdOpen(false); } },
    { label: 'Replace', key: 'Ctrl+H', run: function () { fdOpen(true); } },
    { sep: 1 },
    { label: 'Find in Files', key: 'Ctrl+Shift+F', run: function () { openSearch(true); } },
    { label: 'Replace in Files', key: 'Ctrl+Shift+H', run: function () { openSearch(true); setRepVisible(true); $('#rep').focus(); } }
  ];
}
function closeCtx(refocus) { if (ctx.hidden) return; ctx.hidden = true; if (refocus && act() && !ui.showSettings) ta.focus({ preventScroll: true }); }
function openCtx(x, y, kbd) {
  if (!hasEditor()) return;
  acClose(); closeMenu();
  ctx.innerHTML = menuHtml(ctxModel(), 'x');
  ctx.hidden = false; ctx.openedAt = Date.now();
  var r = ctx.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
  ctx.style.left = Math.max(4, Math.min(x, vw - r.width - 4)) + 'px';
  ctx.style.top = Math.max(4, Math.min(y, vh - r.height - 4)) + 'px';
  if (kbd) { var first = $('.mi:not([disabled])', ctx); if (first) first.focus(); }
}
ta.addEventListener('contextmenu', function (e) {
  e.preventDefault();
  var x = e.clientX, y = e.clientY, kbd = e.button !== 2 && x === 0 && y === 0;
  if (kbd) {
    var r = null;
    try { r = cmView.coordsAtPos(cmView.state.selection.main.head); } catch (err) { r = null; }
    if (r) { x = r.left; y = r.bottom; } else { var rect = scroller.getBoundingClientRect(); x = rect.left + 40; y = rect.top + 40; }
  }
  openCtx(x, y, kbd);
});
ctx.addEventListener('click', function (e) {
  var b = e.target.closest('.mi'); if (!b || b.disabled) return;
  var fn = menuRuns[b.dataset.id]; closeCtx(false); if (fn) fn();
});
ctx.addEventListener('mousedown', function (e) { e.preventDefault(); });
ctx.addEventListener('contextmenu', function (e) { e.preventDefault(); });
ctx.addEventListener('keydown', function (e) {
  var items = $$('.mi:not([disabled])', ctx), i = items.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeCtx(true); }
});
document.addEventListener('mousedown', function (e) { if (!ctx.hidden && !e.target.closest('#ctx')) closeCtx(false); }, true);
scroller.addEventListener('scroll', function () { if (Date.now() - ctx.openedAt > 250) closeCtx(false); });
window.addEventListener('blur', function () { closeCtx(false); });
window.addEventListener('resize', function () { closeCtx(false); });

/* ---------- Word wrap geometry and unusual characters ---------- */
var wm = document.createElement('div');
wm.className = 'hl wm'; wm.setAttribute('aria-hidden', 'true');
$('.code').appendChild(wm);
var ODD_RE = /[\u00a0\u1680\u2000-\u200f\u2028-\u202f\u205f-\u2064\u3000\ufeff]/;
function oddWs(html) {
  return html.replace(/[      -⁯ 　]/g, '<span class="ws">$&</span>').replace(/[​-‏⁠﻿]/g, '<span class="zw">$&</span>');
}
/* Unusual characters (0xa0 NBSP, zero-width and bidi marks) are flagged with Monaco
   decorations: non-breaking spaces get a boxed dot (cc-ws), invisible characters a red
   bar (cc-zw). Driven by Settings > Highlight Unusual Characters. */
var ODD_WS_RE = /[\u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]/g;
var ODD_ZW_RE = /[\u00ad\u180e\u200b-\u200f\u2028\u2029\u2060-\u2064\ufeff]/g;
var ODD_MAX = 4000;
var oddDecor = null, oddTimer = 0;
function oddScan() {
  if (!oddDecor) oddDecor = cmView.createDecorationsCollection();
  var decs = [];
  if (S.settings.showOdd && act() && !ui.showSettings && hasEditor()) {
    var model = cmView.getModel(), text = model.getValue(), n = 0;
    var scanRe = function (re, cls) {
      re.lastIndex = 0; var m;
      while ((m = re.exec(text)) && n < ODD_MAX) {
        if (m.index === re.lastIndex) { re.lastIndex++; continue; }
        var p = model.getPositionAt(m.index);
        decs.push({ range: new monaco.Range(p.lineNumber, p.column, p.lineNumber, p.column + 1), options: { inlineClassName: cls, description: 'cc-odd' } });
        n++;
      }
    };
    scanRe(ODD_WS_RE, 'cc-ws');
    scanRe(ODD_ZW_RE, 'cc-zw');
  }
  oddDecor.set(decs);
}
function oddSoon(now) {
  clearTimeout(oddTimer);
  if (now) { oddScan(); return; }
  oddTimer = setTimeout(oddScan, 250);
}

/* ---------- Links, multi-cursor and line commands ----------
   Paths and URLs in href/src/url(...) and Markdown links are detected and underlined;
   hovering shows "Follow link (ctrl+click)". Clicking with the link modifier opens app
   files in the editor and external URLs in a new browser tab. The link modifier is the
   opposite of the multi-cursor modifier, like in VS Code. */
function mx(id) { cmView.focus(); cmView.trigger('app', id); }
var LINK_ATTR_RE = /(?:\b(?:href|src|action|poster|formaction|data-src|data-href)\s*=\s*)(?:"([^"]*)"|'([^']*)')/g;
var LINK_MD_RE = /\[[^\]]*\]\(\s*([^)\s]+)/g;
var LINK_URL_RE = /\bhttps?:\/\/[^\s"'<>()]+/g;
var LINK_CSS_RE = /url\(\s*('([^']*)'|"([^"]*)"|([^'")\s]+))\s*\)/g;
function linkUrlOk(u) {
  if (!u) return false;
  var t = u.trim();
  if (!t || t.charAt(0) === '#' || /^(javascript|data|blob|about|vbscript):/i.test(t)) return false;
  if (/\{\{|\{%|<%|\$\{/.test(t)) return false; /* Liquid / PHP / template placeholders */
  return true;
}
function decodeUrl(u) { return String(u).replace(/&amp;/gi, '&'); }
function resolveAppPath(rel) {
  var f = act(), base = f ? f.name : '';
  var dir = base.indexOf('/') >= 0 ? base.slice(0, base.lastIndexOf('/') + 1) : '';
  if (rel.charAt(0) === '/') dir = '';
  var out = [];
  (dir + rel).split('/').forEach(function (p) { if (!p || p === '.') return; if (p === '..') out.pop(); else out.push(p); });
  return out.join('/');
}
/* Returns [{s, e, url, ext}] spans (offsets in the line text); ext = open in browser. */
function scanLinksLine(text) {
  var out = [], m;
  function push(s, e, url) {
    if (!linkUrlOk(url)) return;
    url = url.trim();
    s = text.indexOf(url, s);
    if (s < 0 || s + url.length > e) return;
    var ext = /^(https?|mailto|tel):/i.test(url);
    out.push({ s: s, e: s + url.length, url: url, ext: ext });
  }
  LINK_ATTR_RE.lastIndex = 0;
  while ((m = LINK_ATTR_RE.exec(text))) {
    var val = m[1] !== undefined ? m[1] : m[2];
    push(m.index + m[0].length - val.length - 1, m.index + m[0].length - 1, val);
  }
  LINK_MD_RE.lastIndex = 0;
  while ((m = LINK_MD_RE.exec(text))) push(m.index + m[0].length - m[1].length, m.index + m[0].length, m[1]);
  LINK_CSS_RE.lastIndex = 0;
  while ((m = LINK_CSS_RE.exec(text))) {
    var v = m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4];
    var at = m.index + m[0].indexOf(v);
    push(at, at + v.length, v);
  }
  LINK_URL_RE.lastIndex = 0;
  while ((m = LINK_URL_RE.exec(text))) push(m.index, m.index + m[0].length, m[0]);
  out.sort(function (a, b) { return a.s - b.s; });
  var dedup = [];
  out.forEach(function (L) { if (!dedup.length || L.s >= dedup[dedup.length - 1].e) dedup.push(L); });
  return dedup;
}
Object.keys({ html: 1, xml: 1, liquid: 1, php: 1, md: 1, css: 1 }).forEach(function (id) {
  monaco.languages.registerLinkProvider(id, {
    provideLinks: function (model) {
      var out = [], n = Math.min(model.getLineCount(), 5000);
      for (var ln = 1; ln <= n; ln++) {
        scanLinksLine(model.getLineContent(ln)).forEach(function (L) {
          out.push({ range: new monaco.Range(ln, L.s + 1, ln, L.e + 1), url: monaco.Uri.parse(L.url), tooltip: 'Follow link (ctrl+click)' });
        });
      }
      return { links: out };
    }
  });
});
cmHost.addEventListener('mousedown', function (e) {
  if (e.button !== 0) return;
  var want = (S.settings.cursorMod || 'alt') === 'alt' ? 'ctrl' : 'alt';
  var got = (e.ctrlKey || e.metaKey) ? 'ctrl' : (e.altKey ? 'alt' : null);
  if (got !== want) return;
  var model = cmView.getModel(); if (!model) return;
  var t = null;
  try { t = cmView.getTargetAtClientPoint(e.clientX, e.clientY); } catch (err) { t = null; }
  if (!t || !t.position) return;
  var off = model.getOffsetAt(t.position);
  var lineStart = model.getOffsetAt({ lineNumber: t.position.lineNumber, column: 1 });
  var hit = null;
  scanLinksLine(model.getLineContent(t.position.lineNumber)).forEach(function (L) {
    if (off >= lineStart + L.s && off < lineStart + L.e) hit = L;
  });
  if (!hit) return;
  e.preventDefault(); e.stopPropagation();
  if (hit.ext) { try { window.open(decodeUrl(hit.url), '_blank', 'noopener'); } catch (err) {} return; }
  var p = resolveAppPath(decodeUrl(hit.url));
  var f = byName(p) || S.files.filter(function (x) { return x.name.slice(-(p.length + 1)) === '/' + p; })[0];
  if (f) openFile(f.name);
  else toast('File not found: ' + p);
}, true);
function applyView() {
  var on = !!S.settings.wordWrap;
  var changed = WRAP.on !== on; WRAP.on = on;
  cmView.updateOptions({ wordWrap: on ? 'on' : 'off' });
  if (changed) cmView.setScrollLeft(0);
  lineCount = 0;
  if (act() && !ui.showSettings) paint();
}
function layoutGutter() { /* gutter layout is handled by CodeMirror */ }
function hlIndex() { return []; }
function hlPoint() { return null; }
function hlRects() { return []; }
function caretPoint(off) {
  try {
    var r = cmView.getScrolledVisiblePosition(cmView.getModel().getPositionAt(off)); if (!r) return null;
    var cr = $('.code').getBoundingClientRect(), er = cmView.getDomNode().getBoundingClientRect();
    return { x: er.left - cr.left + r.left, y: er.top - cr.top + r.top, w: r.width || 0, h: r.height };
  } catch (e) { return null; }
}

/* ---------- Selection commands ---------- */
var EXP = { stack: [], cur: null };
function setSel(a, b) { ta.focus(); ta.setSelectionRange(a, b); updateCaret(true); }
function isWordCh(ch) { return /\w/.test(ch || ''); }
function selAll() { ta.focus(); ta.select(); updateCaret(false); }
function selLine() {
  var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd, ls = v.lastIndexOf('\n', s - 1) + 1, to;
  var full = e > s && s === ls && (e === v.length || v.charAt(e - 1) === '\n');
  if (full) { to = e; if (e < v.length) { var nx = v.indexOf('\n', e); to = nx < 0 ? v.length : nx + 1; } }
  else { var base = (e > s && v.charAt(e - 1) === '\n') ? e - 1 : e, nl = v.indexOf('\n', base); to = nl < 0 ? v.length : nl + 1; }
  setSel(ls, to);
}
function selLineUp() {
  var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd, ls = v.lastIndexOf('\n', s - 1) + 1, from = ls;
  if (e > s && s === ls && s > 0) from = v.lastIndexOf('\n', s - 2) + 1;
  var to;
  if (e > s && v.charAt(e - 1) === '\n') to = e; else { var nl = v.indexOf('\n', e); to = nl < 0 ? v.length : nl + 1; }
  setSel(from, to);
}
function selWord() {
  var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd, a = s, b = e;
  while (a > 0 && isWordCh(v.charAt(a - 1))) a--;
  while (b < v.length && isWordCh(v.charAt(b))) b++;
  if (a !== s || b !== e) { if (b > a) setSel(a, b); return; }
  var txt = v.slice(s, e); if (!txt) return;
  var i = v.indexOf(txt, e); if (i < 0) i = v.indexOf(txt);
  if (i >= 0 && i !== s) setSel(i, i + txt.length); else toast('No other occurrence');
}
function enclosingPair(s, e) {
  var v = ta.value, close = { ')': '(', ']': '[', '}': '{' }, open = { '(': ')', '[': ']', '{': '}' }, cnt = { '(': 0, '[': 0, '{': 0 }, i, ch, o = -1;
  for (i = s - 1; i >= 0 && s - i < 200000; i--) {
    ch = v.charAt(i);
    if (close[ch]) cnt[close[ch]]++;
    else if (open[ch]) { if (cnt[ch] > 0) cnt[ch]--; else { o = i; break; } }
  }
  if (o < 0) return null;
  var oc = v.charAt(o), cc = open[oc], depth = 0;
  for (i = e; i < v.length && i - e < 200000; i++) {
    ch = v.charAt(i);
    if (ch === oc) depth++;
    else if (ch === cc) { if (depth > 0) depth--; else return [o, i]; }
  }
  return null;
}
function expandSel() {
  var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd, cands = [], a = s, b = e;
  while (a > 0 && isWordCh(v.charAt(a - 1))) a--;
  while (b < v.length && isWordCh(v.charAt(b))) b++;
  cands.push([a, b]);
  var ls = v.lastIndexOf('\n', s - 1) + 1, le = v.indexOf('\n', e); if (le < 0) le = v.length;
  var line = v.slice(ls, le), lead = /^\s*/.exec(line)[0].length, trail = /\s*$/.exec(line)[0].length;
  cands.push([ls + lead, Math.max(ls + lead, le - trail)]);
  cands.push([ls, Math.min(v.length, le + 1)]);
  var cs = s, ce = e;
  for (var n = 0; n < 40; n++) {
    var p = enclosingPair(cs, ce); if (!p) break;
    cands.push([p[0] + 1, p[1]], [p[0], p[1] + 1]); cs = p[0]; ce = p[1] + 1;
  }
  cands.push([0, v.length]);
  var best = null;
  cands.forEach(function (k) {
    if (k[0] <= s && k[1] >= e && (k[0] < s || k[1] > e) && k[1] > k[0] && (!best || k[1] - k[0] < best[1] - best[0])) best = k;
  });
  if (!best) return;
  if (!EXP.cur || EXP.cur[0] !== s || EXP.cur[1] !== e) EXP.stack = [];
  EXP.stack.push([s, e]); EXP.cur = best;
  setSel(best[0], best[1]);
}
function shrinkSel() {
  var s = ta.selectionStart, e = ta.selectionEnd;
  if (EXP.cur && EXP.cur[0] === s && EXP.cur[1] === e && EXP.stack.length) { var p = EXP.stack.pop(); EXP.cur = EXP.stack.length ? [p[0], p[1]] : null; setSel(p[0], p[1]); }
}
function hasEditor() { var f = act(); return !!f && !f.bin && !ui.showSettings; }
function toggleWrap() { setSetting('wordWrap', !S.settings.wordWrap); toast('Word wrap ' + (S.settings.wordWrap ? 'on' : 'off')); }

/* ---------- Code folding (indentation based, like VS Code's fallback) ----------
   A folded block is replaced in the editor by one private-use character that is drawn as an ellipsis.
   The hidden text is kept in FO.rec and put back whenever the content is read (saving, copying, searching). */
function indentOf(l) {
  var n = 0, tab = S.settings.tabSize || 2;
  for (var k = 0; k < l.length; k++) { var ch = l.charAt(k); if (ch === ' ') n++; else if (ch === '\t') n += tab - (n % tab); else break; }
  return n;
}
var VOID_TAGS = { area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1, link: 1, meta: 1, param: 1, source: 1, track: 1, wbr: 1 };
/* For every line, the last line a fold starting there would hide (-1 when it cannot fold). Tags and brackets first, indentation as the fallback. */
function foldRanges(text, lang, ls) {
  var n = ls.length, end = [], i, starts = [0];
  for (i = 0; i < n; i++) end.push(-1);
  if (S.settings.folding === false) return end;
  for (i = text.indexOf('\n'); i >= 0; i = text.indexOf('\n', i + 1)) starts.push(i + 1);
  function lineOf(o) { var lo = 0, hi = starts.length - 1; while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (starts[mid] <= o) lo = mid; else hi = mid - 1; } return lo; }
  function add(a, b) { if (b - a >= 2 && b - 1 > end[a]) end[a] = b - 1; }
  if (lang === 'html' || lang === 'xml' || lang === 'liquid') {
    var re = /<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>|<(\/?)([A-Za-z][\w:-]*)\b[^>]*?(\/?)>/gi, m, stack = [];
    while ((m = re.exec(text))) {
      var l0 = lineOf(m.index);
      if (m[0].indexOf('<!--') === 0) { add(l0, lineOf(m.index + m[0].length - 1) + 1); continue; }
      if (m[1]) { add(l0, lineOf(m.index + m[0].lastIndexOf('<'))); continue; }
      var name = (m[3] || '').toLowerCase();
      if (m[2] === '/') {
        for (var k = stack.length - 1; k >= 0; k--) if (stack[k].name === name) { add(stack[k].line, l0); stack.length = k; break; }
      } else if (m[4] !== '/' && !VOID_TAGS[name]) stack.push({ name: name, line: l0 });
    }
  } else if (lang === 'js' || lang === 'jquery' || lang === 'css' || lang === 'json' || lang === 'php' || lang === 'sql') {
    var st = [], len = text.length, p = 0, line = 0;
    while (p < len) {
      var c = text.charCodeAt(p), d = text.charCodeAt(p + 1);
      if (c === 10) { line++; p++; }
      else if (c === 47 && d === 47 && lang !== 'css') { while (p < len && text.charCodeAt(p) !== 10) p++; }
      else if (c === 45 && d === 45 && lang === 'sql') { while (p < len && text.charCodeAt(p) !== 10) p++; }
      else if (c === 35 && lang === 'php') { while (p < len && text.charCodeAt(p) !== 10) p++; }
      else if (c === 47 && d === 42) { var e2 = text.indexOf('*/', p + 2); if (e2 < 0) e2 = len; var sl = line; for (var q = p; q < e2; q++) if (text.charCodeAt(q) === 10) line++; add(sl, line); p = e2 + 2; }
      else if (c === 34 || c === 39 || c === 96) {
        var qq = c; p++;
        while (p < len) { var cc = text.charCodeAt(p); if (cc === 92) { p += 2; continue; } if (cc === 10) { if (qq === 96) line++; else break; } if (cc === qq) { p++; break; } p++; }
      }
      else if (c === 123 || c === 91 || c === 40) { st.push(line); p++; }
      else if (c === 125 || c === 93 || c === 41) { if (st.length) add(st.pop(), line); p++; }
      else p++;
    }
  }
  for (i = 0; i < n; i++) {
    if (end[i] >= 0 || /^\s*$/.test(ls[i])) continue;
    var ind = indentOf(ls[i]), j = i + 1, last = -1;
    while (j < n && j < i + 20000) { if (/^\s*$/.test(ls[j])) { j++; continue; } if (indentOf(ls[j]) > ind) { last = j; j++; } else break; }
    if (last >= 0) end[i] = last;
  }
  return end;
}
function expandFolds(t) {
  if (!FOLD_RE.test(t)) return t;
  return t.replace(FOLD_G, function (ch) { var h = FO.rec[ch.charCodeAt(0) - 0xE000]; return h === undefined ? ch : expandFolds(h); });
}
function foldNl(id) {
  if (FO.nl[id] === undefined) { var h = FO.rec[id]; FO.nl[id] = h === undefined ? 0 : (expandFolds(h).match(/\n/g) || []).length; }
  return FO.nl[id];
}
function isFoldCode(c) { return c >= 0xE001 && c <= 0xF76F; }
/* Folds the given lines (1-based real line numbers, or every foldable line when null) of a text; returns the visible text. */
function foldSet(text, lang, only) {
  var lines = text.split('\n'), end = foldRanges(text, lang, lines), orig = [], i, starts = [];
  for (i = 0; i < lines.length; i++) orig.push(i);
  if (only) only.forEach(function (n) { starts.push(n - 1); }); else for (i = 0; i < lines.length; i++) if (end[i] >= 0) starts.push(i);
  starts.sort(function (a, b) { return b - a; });
  starts.forEach(function (i0) {
    var l0 = end[i0]; if (l0 === undefined || l0 < 0 || FO.n >= 6000) return;
    var lo = 0, hi = orig.length - 1;
    while (lo < hi) { var mid = (lo + hi) >> 1; if (orig[mid] < i0) lo = mid + 1; else hi = mid; }
    if (orig[lo] !== i0 || FOLD_RE.test(lines[lo])) return;
    var cj = lo; while (cj + 1 < orig.length && orig[cj + 1] <= l0) cj++;
    if (cj === lo) return;
    var id = ++FO.n;
    FO.rec[id] = '\n' + lines.slice(lo + 1, cj + 1).join('\n');
    lines[lo] += String.fromCharCode(0xE000 + id);
    lines.splice(lo + 1, cj - lo); orig.splice(lo + 1, cj - lo);
  });
  return lines.join('\n');
}
function foldedValue(real, lines, lang) {
  if (!lines || !lines.length) return real;
  return foldSet(real, lang, lines);
}
function foldLinesOf(v) {
  var out = [];
  (function walk(text, base) {
    var extra = 0;
    text.split('\n').forEach(function (l, k) {
      var m = l.match(FOLD_G);
      if (!m) return;
      var real = base + k + extra + 1;
      m.forEach(function (ch) { var id = ch.charCodeAt(0) - 0xE000; out.push(real); if (FO.rec[id] !== undefined) walk(FO.rec[id], real - 1); extra += foldNl(id); });
    });
  })(v, 0);
  return out;
}
function setTaReal(t) {
  FO.n = 0; FO.rec = {}; FO.nl = {};
  FO.disabled = false;
  ta.value = t;
  oddSoon(true);
}
function replaceAllText(t, caret) {
  FO.busy = true;
  try { ta.focus(); ta.setSelectionRange(0, ta.value.length); insertText(t); var p = Math.max(0, Math.min(caret, t.length)); ta.setSelectionRange(p, p); updateCaret(true); }
  finally { FO.busy = false; }
}
function foldDisabledMsg() { toast('Folding is off for files that contain private-use characters'); }
function foldLine() { return false; }
function unfoldToken() {}
function lineOfPos(v, p) { var n = 0; for (var i = 0; i < p; i++) if (v.charCodeAt(i) === 10) n++; return n; }
/* Folding is Monaco's native folding (gutter chevrons); the text itself always holds the full content. */
function toggleFold(i) {
  var sel = cmView.getSelection();
  cmView.setPosition({ lineNumber: Math.max(1, Math.min(i + 1, cmView.getModel().getLineCount())), column: 1 });
  cmView.trigger('app', 'editor.toggleFold');
  if (sel) cmView.setSelection(sel);
}
function foldCaret() { if (hasEditor()) cmView.trigger('app', 'editor.fold'); }
function unfoldCaret() { if (hasEditor()) cmView.trigger('app', 'editor.unfold'); }
function foldAll() {
  if (!hasEditor()) return;
  cmView.trigger('app', 'editor.foldAll');
}
function unfoldAll() {
  if (!hasEditor()) return;
  cmView.trigger('app', 'editor.unfoldAll');
}
function copyExpanded() { /* the document never contains fold placeholders, so copies need no expansion */ }

/* ---------- Tabs ---------- */
function renderTabs() {
  tabsEl.textContent = '';
  if (!S.active && !ui.showSettings) {
    var w = document.createElement('div');
    w.className = 'tab on'; w.dataset.welcome = '1'; w.setAttribute('role', 'tab'); w.setAttribute('aria-selected', 'true');
    w.innerHTML = ICON.welcome + '<span>Welcome</span><button class="x" aria-label="Close Welcome">' + ICON.x + '<i class="d"></i></button>';
    tabsEl.appendChild(w);
  }
  if (ui.settingsOpen) {
    var stt = document.createElement('div');
    stt.className = 'tab' + (ui.showSettings ? ' on' : ''); stt.dataset.settings = '1'; stt.setAttribute('role', 'tab'); stt.setAttribute('aria-selected', ui.showSettings ? 'true' : 'false');
    stt.innerHTML = ICON.gear + '<span>Settings</span><button class="x" aria-label="Close Settings">' + ICON.x + '<i class="d"></i></button>';
    tabsEl.appendChild(stt);
  }
  S.open.forEach(function (n) {
    var f = byName(n); if (!f) return;
    var d = document.createElement('div');
    d.className = 'tab' + (n === S.active && !ui.showSettings ? ' on' : '') + (f.content !== f.saved ? ' dirty' : '');
    d.dataset.name = n; d.setAttribute('role', 'tab'); d.setAttribute('aria-selected', n === S.active ? 'true' : 'false');
    var dup = S.open.filter(function (x) { return baseName(x) === baseName(n); }).length > 1;
    d.title = n;
    d.innerHTML = badge(n) + '<span>' + esc(baseName(n)) + '</span>' + (dup && dirName(n) ? '<span class="tdir">' + esc(dirName(n)) + '</span>' : '') + '<button class="x" aria-label="Close ' + esc(n) + '">' + ICON.x + '<i class="d"></i></button>';
    tabsEl.appendChild(d);
    if (n === S.active) d.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
}
tabsEl.addEventListener('click', function (e) {
  var tab = e.target.closest('.tab'); if (!tab) return;
  if (tab.dataset.settings) { if (e.target.closest('.x')) closeSettings(); else showSettingsView(); return; }
  if (tab.dataset.welcome) { if (e.target.closest('.x') && S.open.length) openFile(S.open[S.open.length - 1]); return; }
  if (e.target.closest('.x')) closeTab(tab.dataset.name); else openFile(tab.dataset.name);
});
tabsEl.addEventListener('auxclick', function (e) {
  var tab = e.target.closest('.tab'); if (tab && e.button === 1) closeTab(tab.dataset.name);
});
function closeTab(n) {
  var i = S.open.indexOf(n); if (i < 0) return;
  S.open.splice(i, 1);
  if (S.active === n) S.active = S.open[Math.min(i, S.open.length - 1)] || null;
  renderTabs(); renderTree(); loadEditor(); persistSoon();
}
function binMsg(f) { return baseName(f.name) + (f.big ? ' is larger than 1 MB, so it is not opened here' : ' is not a text file, so it cannot be opened in the editor'); }
function openFile(name, line, col) {
  var f = byName(name); if (!f) return;
  if (f.bin && !isMedia(f)) { toast(binMsg(f), 3500); return; }
  if (f.lazy) {
    readLazy(f).then(function (ok) {
      if (ok) openFile(name, line, col);
      else toast(f.bin ? binMsg(f) : 'Could not read ' + baseName(name), 3500);
    });
    return;
  }
  if (S.open.indexOf(name) < 0) S.open.push(name);
  var changed = S.active !== name;
  if (ui.showSettings) { ui.showSettings = false; changed = true; }
  S.active = name; noteRecent(name); reveal(name);
  renderTabs(); renderTree();
  if (changed || line) loadEditor();
  if (line) gotoLine(line, col || 1);
  if (narrowMQ.matches) { app.dataset.sidebar = 'closed'; syncSide(); } else ta.focus({ preventScroll: true });
  persistSoon();
}
function gotoLine(line, col) {
  if (FOLD_RE.test(ta.value)) unfoldAll();
  var v = ta.value, pos = 0, l = 1;
  while (l < line) { var i = v.indexOf('\n', pos); if (i < 0) break; pos = i + 1; l++; }
  pos = Math.min(v.length, pos + (col - 1));
  ta.setSelectionRange(pos, pos); updateCaret(true);
}

/* ---------- Explorer ---------- */
var editing = null, confirmDel = null, confirmTimer;
S.collapsed = S.collapsed || {};
S.selDir = S.selDir || '';
ICON.chevR = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
function baseName(n) { return n.slice(n.lastIndexOf('/') + 1); }
function dirName(n) { var i = n.lastIndexOf('/'); return i < 0 ? '' : n.slice(0, i); }
function cmpName(a, b) { return a.localeCompare(b); }
function normPath(n) { return n.trim().replace(/\\/g, '/').replace(/^(\.\/)+/, '').replace(/\/{2,}/g, '/').replace(/^\//, ''); }
function pathError(n, ignore) {
  if (FS.root && FS.dirs.indexOf(n) >= 0) return 'A folder with that name already exists.';
  if (!n) return 'Enter a file name.';
  if (/\/$/.test(n)) return 'Add a file name after the folder.';
  if (n.split('/').some(function (p) { return p === '.' || p === '..'; })) return 'Paths cannot contain "." or ".." parts.';
  if (/[<>:"|?*\u0000-\u001f]/.test(n)) return 'File names cannot contain < > : " | ? *';
  for (var i = 0; i < S.files.length; i++) {
    var e = S.files[i].name;
    if (ignore && ignore(e)) continue;
    if (e === n) return 'A file with that name already exists.';
    if (n.indexOf(e + '/') === 0) return '"' + e + '" is a file, so it cannot also be a folder.';
    if (e.indexOf(n + '/') === 0) return 'A folder named "' + n + '" already exists.';
  }
  return '';
}
function reveal(name) {
  var parts = name.split('/');
  for (var i = 1; i < parts.length; i++) delete S.collapsed[parts.slice(0, i).join('/')];
  S.selDir = dirName(name);
}
function remap(oldN, newN) {
  S.open = S.open.map(function (x) { return x === oldN ? newN : x; });
  if (S.active === oldN) S.active = newN;
  S.recent = (S.recent || []).map(function (x) { return x === oldN ? newN : x; });
  if (IMG[oldN]) { IMG[newN] = IMG[oldN]; if (!FS.root) idbPut(newN, IMG[newN]); delete IMG[oldN]; idbDel(oldN); }
  if (S.langs && S.langs[oldN] !== undefined) { S.langs[newN] = S.langs[oldN]; delete S.langs[oldN]; }
}
function dropNames(names) {
  var at = S.open.indexOf(S.active);
  S.open = S.open.filter(function (n) { return names.indexOf(n) < 0; });
  if (names.indexOf(S.active) >= 0) S.active = S.open[Math.min(Math.max(at, 0), S.open.length - 1)] || null;
}
function actsHtml(label, armed) {
  return '<span class="acts"><button class="mini" data-act="rename" aria-label="Rename ' + esc(label) + '" title="Rename">' + ICON.pen + '</button>' +
    '<button class="mini' + (armed ? ' danger' : '') + '" data-act="delete" aria-label="Delete ' + esc(label) + '" title="Delete">' + (armed ? 'Delete?' : ICON.trash) + '</button></span>';
}
function drawNode(node, depth) {
  Object.keys(node.dirs).sort(cmpName).forEach(function (k) {
    var d = node.dirs[k];
    if (editing && editing.mode === 'renamedir' && editing.name === d.path) {
      var ew = editRow(d.path); ew.firstChild.style.paddingLeft = (8 + depth * 14) + 'px'; treeEl.appendChild(ew); return;
    }
    var closed = !!S.collapsed[d.path], row = document.createElement('div');
    row.className = 'row dir' + (S.selDir === d.path ? ' sel' : '');
    row.dataset.dir = d.path; row.title = d.path; row.tabIndex = 0; row.setAttribute('role', 'treeitem'); row.setAttribute('aria-expanded', closed ? 'false' : 'true');
    row.style.paddingLeft = (8 + depth * 14) + 'px';
    row.innerHTML = '<span class="cvw' + (closed ? ' shut' : '') + '">' + ICON.chevR + '</span>' + ICON.folder + '<span class="nm">' + esc(k) + '</span>' + actsHtml(d.path, confirmDel === 'dir:' + d.path);
    treeEl.appendChild(row);
    if (!closed) drawNode(d, depth + 1);
  });
  node.files.slice().sort(function (a, b) { return cmpName(baseName(a.name), baseName(b.name)); }).forEach(function (f) {
    if (editing && editing.mode === 'rename' && editing.name === f.name) {
      var ew = editRow(f.name); ew.firstChild.style.paddingLeft = (22 + depth * 14) + 'px'; treeEl.appendChild(ew); return;
    }
    var row = document.createElement('div');
    row.className = 'row' + (f.name === S.active ? ' sel' : '') + (f.bin && !isMedia(f) ? ' bin' : '');
    row.dataset.name = f.name; row.title = f.name; row.tabIndex = 0; row.setAttribute('role', 'treeitem');
    row.style.paddingLeft = (22 + depth * 14) + 'px';
    row.innerHTML = badge(f.name) + '<span class="nm">' + esc(baseName(f.name)) + '</span>' +
      (f.content !== f.saved ? '<i class="dot" title="Unsaved changes"></i>' : '') + actsHtml(f.name, confirmDel === f.name);
    treeEl.appendChild(row);
  });
}
function renderTree() {
  treeEl.textContent = '';
  var none = !S.files.length && !FS.dirs.length && !(editing && editing.mode === 'new');
  $('#noFolder').hidden = !none; $('#treeHint').hidden = none;
  ghUi(); $('#btnRefresh').disabled = none; $('#btnUpload').disabled = false; $('#btnCollapse').disabled = none;
  $('#projName').textContent = none ? 'No Folder Opened' : (S.projName || 'Untitled Project');
  var root = { dirs: {}, files: [] };
  S.files.forEach(function (f) {
    if (isExcluded(f.name)) return;
    var parts = f.name.split('/'), node = root;
    for (var i = 0; i < parts.length - 1; i++) {
      node = node.dirs[parts[i]] = node.dirs[parts[i]] || { dirs: {}, files: [], path: parts.slice(0, i + 1).join('/') };
    }
    node.files.push(f);
  });
  FS.dirs.forEach(function (d) {
    if (isExcluded(d)) return;
    var parts = d.split('/'), node = root;
    for (var i = 0; i < parts.length; i++) {
      node = node.dirs[parts[i]] = node.dirs[parts[i]] || { dirs: {}, files: [], path: parts.slice(0, i + 1).join('/') };
    }
  });
  drawNode(root, 0);
  if (editing && editing.mode === 'new') treeEl.appendChild(editRow('', S.selDir ? S.selDir + '/' : ''));
  if (editing && editing.mode === 'saveas') treeEl.appendChild(editRow(editing.name));
}
function editRow(initial, prefill) {
  var wrap = document.createElement('div');
  var row = document.createElement('div'); row.className = 'row edit';
  var input = document.createElement('input'); input.className = 'field';
  input.value = prefill !== undefined ? prefill : initial;
  input.setAttribute('aria-label', 'File name'); input.placeholder = 'folder/file.ext'; input.spellcheck = false;
  row.innerHTML = badge(initial || 'new.txt'); row.appendChild(input); wrap.appendChild(row);
  var err = document.createElement('div'); err.className = 'errmsg'; err.hidden = true; wrap.appendChild(err);
  var done = false;
  function finish(commit) {
    if (done) return;
    if (!commit) { done = true; editing = null; renderTree(); return; }
    var mode = editing.mode, name = normPath(input.value), msg = '', pre = initial + '/';
    if (mode === 'renamedir') {
      name = name.replace(/\/$/, '');
      if (!name) msg = 'Enter a folder name.';
      else if (name !== initial) {
        if (name.indexOf(pre) === 0) msg = 'A folder cannot be moved into itself.';
        else S.files.some(function (f) {
          if (f.name.indexOf(pre) !== 0) return false;
          msg = pathError(name + '/' + f.name.slice(pre.length), function (e) { return e.indexOf(pre) === 0; });
          return !!msg;
        });
      }
    } else if (mode === 'saveas' && name === initial) { done = true; editing = null; renderTree(); return; }
    else msg = pathError(name, mode === 'rename' ? function (e) { return e === initial; } : null);
    if (msg) { err.textContent = msg; err.hidden = false; input.focus(); return; }
    done = true;
    if (mode === 'new') {
      S.files.push({ name: name, content: '', saved: '' }); editing = null; openFile(name); diskWrite(name, '');
    } else if (mode === 'saveas') {
      var src = byName(initial); editing = null;
      if (src) { S.files.push({ name: name, content: src.content, saved: src.content }); openFile(name); diskWrite(name, src.content); } else renderTree();
    } else if (mode === 'rename') {
      if (name !== initial) { byName(initial).name = name; remap(initial, name); reveal(name); diskRenameFile(initial, name); }
      editing = null; renderTabs(); renderTree(); loadEditor();
    } else {
      if (name !== initial) {
        var moves = [];
        S.files.forEach(function (f) { if (f.name.indexOf(pre) === 0) { var nn = name + '/' + f.name.slice(pre.length); moves.push([f.name, nn, f]); remap(f.name, nn); f.name = nn; } });
        diskRenameMany(moves, initial, name);
        var moved = {};
        Object.keys(S.collapsed).forEach(function (k) {
          if (k === initial || k.indexOf(pre) === 0) { moved[name + k.slice(initial.length)] = S.collapsed[k]; delete S.collapsed[k]; }
        });
        Object.assign(S.collapsed, moved);
        if (S.selDir === initial || S.selDir.indexOf(pre) === 0) S.selDir = name + S.selDir.slice(initial.length);
      }
      editing = null; renderTabs(); renderTree(); loadEditor();
    }
    persistSoon();
  }
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); finish(true); }
    else if (e.key === 'Escape') { e.preventDefault(); finish(false); }
  });
  input.addEventListener('blur', function () { setTimeout(function () { finish(false); }, 120); });
  setTimeout(function () {
    input.focus();
    var v = input.value;
    if (prefill !== undefined) input.setSelectionRange(v.length, v.length);
    else {
      var st = v.lastIndexOf('/') + 1, dot = v.lastIndexOf('.');
      input.setSelectionRange(st, editing && editing.mode === 'renamedir' ? v.length : (dot > st ? dot : v.length));
    }
  }, 0);
  return wrap;
}
function startNew() { showSide('explorer'); editing = { mode: 'new' }; renderTree(); }
function startRename(name) {
  if (!name) return; showSide('explorer'); editing = { mode: 'rename', name: name }; renderTree();
}
function startRenameDir(p) { showSide('explorer'); editing = { mode: 'renamedir', name: p }; renderTree(); }
function deleteFile(name) {
  diskDelete([name], []);
  S.files = S.files.filter(function (f) { return f.name !== name; });
  dropNames([name]);
  confirmDel = null; renderTabs(); renderTree(); loadEditor(); persistSoon();
}
function deleteDir(p) {
  var pre = p + '/', names = S.files.filter(function (f) { return f.name.indexOf(pre) === 0; }).map(function (f) { return f.name; });
  S.files = S.files.filter(function (f) { return f.name.indexOf(pre) !== 0; });
  var dl = dirsUnder(p, names);
  if (FS.root) {
    FS.dirs.forEach(function (d) { if (d === p || d.indexOf(pre) === 0) dl.push(d); });
    FS.dirs = FS.dirs.filter(function (d) { return !(d === p || d.indexOf(pre) === 0); });
  }
  diskDelete(names, dl);
  dropNames(names);
  if (S.selDir === p || S.selDir.indexOf(pre) === 0) S.selDir = dirName(p);
  confirmDel = null; renderTabs(); renderTree(); loadEditor(); persistSoon();
  toast('Deleted ' + p + ' (' + names.length + (names.length === 1 ? ' file)' : ' files)'));
}
treeEl.addEventListener('click', function (e) {
  var row = e.target.closest('.row'); if (!row || row.classList.contains('edit')) return;
  var isDir = row.dataset.dir !== undefined, n = isDir ? row.dataset.dir : row.dataset.name, key = (isDir ? 'dir:' : '') + n;
  var btn = e.target.closest('[data-act]');
  if (btn && btn.dataset.act === 'rename') { if (isDir) startRenameDir(n); else startRename(n); return; }
  if (btn && btn.dataset.act === 'delete') {
    if (confirmDel === key || !S.settings.confirmDelete) { if (isDir) deleteDir(n); else deleteFile(n); return; }
    confirmDel = key;
    if (isDir && FS.root) {
      var cnt = S.files.filter(function (f) { return f.name.indexOf(n + '/') === 0; }).length;
      toast('Click Delete? again to remove "' + baseName(n) + '" and its ' + cnt + (cnt === 1 ? ' file' : ' files') + ' from disk', 3500);
    }
    renderTree(); clearTimeout(confirmTimer);
    confirmTimer = setTimeout(function () { confirmDel = null; renderTree(); }, 3000); return;
  }
  if (isDir) { S.collapsed[n] = !S.collapsed[n]; S.selDir = n; renderTree(); persistSoon(); return; }
  openFile(n);
});
treeEl.addEventListener('dblclick', function (e) {
  var row = e.target.closest('.row');
  if (row && row.dataset.name !== undefined && !e.target.closest('[data-act]') && !row.classList.contains('edit')) startRename(row.dataset.name);
});
treeEl.addEventListener('keydown', function (e) {
  var row = e.target.closest('.row'); if (!row || row.classList.contains('edit') || e.target !== row) return;
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    if (row.dataset.dir !== undefined) { S.collapsed[row.dataset.dir] = !S.collapsed[row.dataset.dir]; S.selDir = row.dataset.dir; renderTree(); persistSoon(); }
    else openFile(row.dataset.name);
  }
});
$('#btnNewFile').addEventListener('click', startNew);
/* ---------- Explorer: refresh and collapse ---------- */
function allDirPaths() {
  var set = {};
  FS.dirs.forEach(function (d) { set[d] = 1; });
  S.files.forEach(function (f) { var d = dirName(f.name); while (d) { set[d] = 1; d = dirName(d); } });
  return Object.keys(set);
}
function collapseFolders() {
  allDirPaths().forEach(function (d) { S.collapsed[d] = true; });
  S.selDir = ''; renderTree(); persistSoon();
}
var refreshing = false;
async function refreshExplorer() {
  if (refreshing) return;
  if (!FS.root) { renderTree(); toast('Explorer refreshed'); return; }
  refreshing = true; var btn = $('#btnRefresh'); btn.classList.add('spin');
  try {
    if (FS.root.gh) await ghFetchTree(FS.root.R);
    var oldDirs = {}; allDirPaths().forEach(function (d) { oldDirs[d] = 1; });
    var st = { n: 0, files: [], dirs: [], skipped: 0, ignored: 0, capped: false, root: FS.root.name };
    await walkDir(FS.root, '', st);
    var have = {}, seen = {}, added = 0, kept = 0, gone = [];
    S.files.forEach(function (f) { have[f.name] = f; });
    st.files.forEach(function (f) { seen[f.name] = 1; });
    S.files.forEach(function (f) {
      if (seen[f.name] || FS.fh[f.name]) return;
      if (f.content !== f.saved) kept++; else gone.push(f.name);
    });
    if (gone.length) { dropNames(gone); S.files = S.files.filter(function (f) { return gone.indexOf(f.name) < 0; }); gone.forEach(function (n) { delete IMG[n]; }); }
    var reread = [];
    st.files.forEach(function (nf) {
      var f = have[nf.name];
      if (!f) { S.files.push(nf); added++; return; }
      if (f.content !== f.saved) return;
      if (f.bin) { delete IMG[f.name]; f._bp = false; f.err = false; return; }
      if (!f.lazy) { f.lazy = true; f.err = false; if (S.open.indexOf(f.name) >= 0) reread.push(f); }
    });
    FS.dirs = st.dirs.slice();
    st.dirs.forEach(function (d) { if (!oldDirs[d]) S.collapsed[d] = true; });
    renderTabs(); renderTree(); doSearch();
    await Promise.all(reread.map(readLazy));
    if (reread.length) loadEditor();
    toast('Explorer refreshed: ' + added + ' added, ' + gone.length + ' removed' + (kept ? ', ' + kept + ' unsaved kept' : ''), 3000);
  } catch (e) { toast('Could not refresh: ' + (e && e.message || e), 4000); }
  finally { refreshing = false; btn.classList.remove('spin'); }
}
$('#btnRefresh').addEventListener('click', refreshExplorer);
$('#btnCollapse').addEventListener('click', collapseFolders);


/* ---------- Search ---------- */
var searchOpts = { cs: false, word: false, re: false, pres: false };
var collapsedFiles = {}, lastFiles = [], searchTok = 0;
ICON.rep = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h13l-3-3M20 17H7l3 3"/></svg>';
ICON.chv = '<svg class="chv" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function buildSearch() {
  var q = $('#q').value;
  if (!q) return null;
  var src = searchOpts.re ? q : reEsc(q);
  if (searchOpts.word) src = '\\b(?:' + src + ')\\b';
  return { re: new RegExp(src, searchOpts.cs ? 'g' : 'gi'), one: new RegExp(src, searchOpts.cs ? '' : 'i') };
}
function globToRe(g) {
  g = g.trim();
  if (!g) return null;
  var s = g.replace(/^\.?\//, '').replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.');
  return new RegExp('^' + s + '$', 'i');
}
function globList(v) { return v.split(',').map(globToRe).filter(Boolean); }
function inScope(name) {
  if (isExcluded(name)) return false;
  var bf = byName(name); if (bf && bf.bin) return false;
  var inc = globList($('#inc').value), exc = globList($('#exc').value);
  if (inc.length && !inc.some(function (r) { return r.test(name) || r.test(baseName(name)); })) return false;
  if (exc.some(function (r) { return r.test(name) || r.test(baseName(name)); })) return false;
  return true;
}
function keepCase(m, r) {
  var up = m.toUpperCase(), low = m.toLowerCase();
  if (m === up && m !== low) return r.toUpperCase();
  if (m === low && m !== up) return r.toLowerCase();
  var c = m.charAt(0);
  if (c === c.toUpperCase() && c !== c.toLowerCase()) return r.charAt(0).toUpperCase() + r.slice(1);
  return r;
}
function replacement(m, sb) {
  var rep = $('#rep').value;
  var r = searchOpts.re ? m.replace(sb.one, rep) : rep;
  return searchOpts.pres ? keepCase(m, r) : r;
}
function applyContent(f, text) {
  f.content = text;
  if (f.name === S.active) { setTaReal(text); paint(); updateCaret(false); }
  renderTabs(); renderTree(); persistSoon(); maybeAutosave();
}
function doSearch() {
  var out = $('#results'), sb;
  out.textContent = '';
  lastFiles = [];
  try { sb = buildSearch(); } catch (e) { out.innerHTML = '<p class="hint err">That is not a valid regular expression.</p>'; return; }
  if (!sb) { out.innerHTML = '<p class="hint">Search across every file in the project.</p>'; return; }
  var repOn = !$('#repRow').hidden && $('#rep').value !== '';
  var total = 0, nfiles = 0, html = '', capped = false, pending = [];
  S.files.forEach(function (f) {
    if (!inScope(f.name) || f.bin) return;
    if (f.lazy) { if (!f.err) pending.push(f); return; }
    var rows = '', cnt = 0;
    f.content.split('\n').forEach(function (ln, i) {
      var re = new RegExp(sb.re.source, sb.re.flags), m;
      while ((m = re.exec(ln))) {
        if (m[0] === '') { re.lastIndex++; continue; }
        cnt++; total++;
        if (total > 300) { capped = true; continue; }
        var lead = ln.length - ln.trimStart().length, at = m.index - lead, t = ln.trim();
        var st = Math.max(0, at - 18), seg = t.slice(st, st + 100), a = at - st, mt = m[0];
        var mid = repOn ? '<mark class="old">' + esc(mt) + '</mark><ins class="new">' + esc(replacement(mt, sb)) + '</ins>' : '<mark>' + esc(mt) + '</mark>';
        var d = ' data-file="' + esc(f.name) + '" data-line="' + (i + 1) + '" data-col="' + (m.index + 1) + '" data-len="' + mt.length + '"';
        rows += '<div class="hitrow"><button class="hit"' + d + '><span class="ln">' + (i + 1) + '</span><span class="tx">' + esc(seg.slice(0, a)) + mid + esc(seg.slice(a + mt.length)) + '</span></button><button class="mini hit-rep"' + d + ' aria-label="Replace this match" title="Replace">' + ICON.rep + '</button></div>';
      }
    });
    if (cnt) {
      nfiles++; lastFiles.push(f.name);
      var col = !!collapsedFiles[f.name];
      html += '<button class="hit-file" data-fgroup="' + esc(f.name) + '" aria-expanded="' + (!col) + '">' + ICON.chv + badge(f.name) + '<span>' + esc(f.name) + '</span><span class="cnt">' + cnt + '</span></button>' + (col ? '' : rows);
    }
  });
  out.innerHTML = total
    ? '<p class="hint">' + total + (total === 1 ? ' result in ' : ' results in ') + nfiles + (nfiles === 1 ? ' file' : ' files') + (capped ? ' (showing the first 300)' : '') + '</p>' + html
    : (pending.length ? '' : '<p class="hint">No results found.</p>');
  if (pending.length) {
    var tok = ++searchTok;
    out.insertAdjacentHTML('afterbegin', '<p class="hint" id="searchProg">Reading ' + pending.length + ' more files...</p>');
    loadMany(pending, function (left) { var el = $('#searchProg'); if (el && tok === searchTok) el.textContent = left ? 'Reading ' + left + ' more files...' : 'Finishing...'; },
      function () { return tok !== searchTok; }).then(function () { if (tok === searchTok) doSearch(); });
  } else searchTok++;
}
function replaceOne(name, line, col, len) {
  var f = byName(name), sb;
  if (!f) return;
  try { sb = buildSearch(); } catch (e) { return; }
  if (!sb) return;
  var lines = f.content.split('\n'), ln = lines[line - 1];
  if (ln === undefined) return;
  var mt = ln.substr(col - 1, len);
  if (!sb.one.test(mt)) { doSearch(); return; }
  lines[line - 1] = ln.slice(0, col - 1) + replacement(mt, sb) + ln.slice(col - 1 + len);
  applyContent(f, lines.join('\n'));
  toast('Replaced 1 occurrence');
  doSearch();
}
function replaceAll() {
  var sb;
  try { sb = buildSearch(); } catch (e) { toast('That is not a valid regular expression'); return; }
  if (!sb) { toast('Enter text to search for first'); return; }
  var pend = S.files.filter(function (f) { return f.lazy && !f.bin && !f.err && inScope(f.name); });
  if (pend.length) { toast('Reading ' + pend.length + ' files first...', 3000); loadMany(pend).then(replaceAll); return; }
  var n = 0, nf = 0;
  S.files.forEach(function (f) {
    if (!inScope(f.name) || f.bin || f.lazy) return;
    var c = 0;
    var next = f.content.replace(new RegExp(sb.re.source, sb.re.flags), function (m) {
      if (m === '') return m;
      c++;
      return replacement(m, sb);
    });
    if (c) { n += c; nf++; applyContent(f, next); }
  });
  toast(n ? 'Replaced ' + n + (n === 1 ? ' occurrence' : ' occurrences') + ' in ' + nf + (nf === 1 ? ' file' : ' files') : 'No matches to replace');
  doSearch();
}
function openSearch(seed) {
  showSide('search');
  if (seed && edFocused() && ta.selectionStart !== ta.selectionEnd) {
    var sel = ta.value.slice(ta.selectionStart, ta.selectionEnd);
    if (sel.indexOf('\n') < 0) $('#q').value = sel;
  }
  $('#q').focus(); $('#q').select(); doSearch();
}
function setRepVisible(v) {
  $('#repRow').hidden = !v;
  $('#sToggleRep').setAttribute('aria-expanded', v ? 'true' : 'false');
  doSearch();
}
['#q', '#rep', '#inc', '#exc'].forEach(function (id) { $(id).addEventListener('input', doSearch); });
[['#tgCase', 'cs'], ['#tgWord', 'word'], ['#tgRe', 're'], ['#tgPres', 'pres']].forEach(function (p) {
  $(p[0]).addEventListener('click', function () {
    searchOpts[p[1]] = !searchOpts[p[1]];
    this.classList.toggle('on', searchOpts[p[1]]);
    this.setAttribute('aria-pressed', searchOpts[p[1]] ? 'true' : 'false');
    doSearch();
  });
});
$('#q').addEventListener('keydown', function (e) { if (e.key === 'Enter') doSearch(); });
$('#rep').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); replaceAll(); } });
$('#sToggleRep').addEventListener('click', function () { setRepVisible($('#repRow').hidden); });
$('#tgDetails').addEventListener('click', function () {
  var d = $('#details'); d.hidden = !d.hidden;
  this.setAttribute('aria-expanded', d.hidden ? 'false' : 'true');
});
$('#btnReplaceAll').addEventListener('click', replaceAll);
$('#sRefresh').addEventListener('click', doSearch);
$('#sClear').addEventListener('click', function () { $('#q').value = ''; $('#rep').value = ''; doSearch(); $('#q').focus(); });
$('#sCollapse').addEventListener('click', function () {
  var allCol = lastFiles.length > 0 && lastFiles.every(function (n) { return collapsedFiles[n]; });
  lastFiles.forEach(function (n) { collapsedFiles[n] = !allCol; });
  doSearch();
});
$('#results').addEventListener('click', function (e) {
  var g = e.target.closest('.hit-file');
  if (g) { collapsedFiles[g.dataset.fgroup] = !collapsedFiles[g.dataset.fgroup]; doSearch(); return; }
  var r = e.target.closest('.hit-rep');
  if (r) { replaceOne(r.dataset.file, +r.dataset.line, +r.dataset.col, +r.dataset.len); return; }
  var b = e.target.closest('.hit');
  if (b) openFile(b.dataset.file, +b.dataset.line, +b.dataset.col);
});

/* ---------- Layout, theme, settings ---------- */
function syncSide() {
  var open = app.dataset.sidebar === 'open';
  $$('.sp').forEach(function (p) { p.hidden = p.dataset.p !== app.dataset.side; });
  $$('.ab[data-side]').forEach(function (b) { b.classList.toggle('on', open && b.dataset.side === app.dataset.side); });
}
function showSide(name) { app.dataset.side = name; app.dataset.sidebar = 'open'; syncSide(); }
function toggleSidebar() { app.dataset.sidebar = app.dataset.sidebar === 'open' ? 'closed' : 'open'; syncSide(); }
function effTheme() {
  return document.documentElement.dataset.theme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
}
function applyTheme() {
  var t = S.settings.theme;
  if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = t;
  $('#btnTheme').dataset.eff = effTheme();
  cmApplyTheme();
  syncSettingsUI();
}
function setTheme(t) { S.settings.theme = t; applyTheme(); persistSoon(); }
function applyScrollPad() {
  cmView.updateOptions({ scrollBeyondLastLine: !!S.settings.scrollBeyond });
}
scroller.addEventListener('wheel', function (e) {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  var m = (+S.settings.wheelSpeed || 1) * (e.altKey ? (+S.settings.fastScroll || 5) : 1);
  if (m === 1 && !e.altKey) return;
  e.preventDefault();
  var dy = e.deltaMode === 1 ? e.deltaY * (metrics.lh || 20) : e.deltaMode === 2 ? e.deltaY * scroller.clientHeight : e.deltaY, dx = e.deltaMode === 1 ? e.deltaX * (metrics.cw || 8) : e.deltaX;
  scroller.scrollTop += dy * m; scroller.scrollLeft += dx * m;
}, { passive: false });
function applyFont() {
  var st = S.settings, root = document.documentElement.style;
  var fs = st.fontSize = Math.max(8, Math.min(32, st.fontSize || 13));
  root.setProperty('--fs', fs + 'px');
  root.setProperty('--lh', Math.round(fs * st.lineHeight) + 'px');
  root.setProperty('--ed-font', FONTS[st.fontFamily] || FONTS.jetbrains);
  root.setProperty('--tab', st.tabSize);
  cmView.updateOptions({
    fontFamily: FONTS[st.fontFamily] || FONTS.jetbrains,
    fontSize: fs,
    lineHeight: Math.max(1, Math.round(fs * (st.lineHeight || 1.4))),
    lineNumbers: st.lineNumbers !== false ? 'on' : 'off',
    folding: st.folding !== false,
    renderLineHighlight: st.cursorLine !== false ? 'all' : 'none',
    renderWhitespace: st.renderWs || 'none',
    experimentalWhitespaceRendering: 'off',
    multiCursorModifier: st.cursorMod || 'alt',
    columnSelection: !!st.columnSel
  });
  if (cmView.getModel()) cmView.getModel().updateOptions({ tabSize: st.tabSize || 2, insertSpaces: st.insertSpaces !== false });
  applyScrollPad();
  $('#stIndent').textContent = (st.insertSpaces ? 'Spaces: ' : 'Tab Size: ') + st.tabSize;
  measure(); applyView(); updateCaret(false);
}

$$('.ab[data-side]').forEach(function (b) {
  b.addEventListener('click', function () {
    if (app.dataset.sidebar === 'open' && app.dataset.side === b.dataset.side) toggleSidebar(); else showSide(b.dataset.side);
    if (b.dataset.side === 'search') $('#q').focus();
  });
});
$('#btnSide').addEventListener('click', toggleSidebar);
$('#btnTheme').addEventListener('click', function () { setTheme(effTheme() === 'dark' ? 'light' : 'dark'); });
window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', applyTheme);
document.querySelector('.main').addEventListener('mousedown', function () {
  if (narrowMQ.matches && app.dataset.sidebar === 'open') { app.dataset.sidebar = 'closed'; syncSide(); }
});

/* ---------- Autocomplete ---------- */
var AC = { open: false, items: [], sel: 0, start: 0, caret: -1, word: '' };
var SVGI = function (p) { return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
var KI = { tag: '&lt;&gt;', attr: 'a', prop: 'p', val: 'v', cls: '.', kw: 'k', fn: 'f', word: 'w', ent: '&amp;', snip: 'S',
  dir: SVGI('<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>'),
  img: SVGI('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>'),
  file: SVGI('<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/>') };
var W = function (s) { return s.split(' '); };
var BOOL_ATTRS = ' hidden disabled checked required controls autoplay loop muted multiple selected defer async readonly ';
var HTML_TAGS = W('a abbr article aside audio b blockquote body br button canvas code div em footer form h1 h2 h3 h4 h5 h6 head header hr html i iframe img input label li link main meta nav ol option p pre script section select small span strong style svg table tbody td textarea th thead title tr ul video');
var ATTR_GLOBAL = W('class id style title lang hidden tabindex contenteditable contextmenu draggable spellcheck dir role aria-checked aria-colcount aria-colindex aria-colspan aria-controls aria-current aria-describedby aria-disabled aria-expanded aria-hidden aria-label aria-labelledby aria-live aria-pressed aria-selected onclick oninput onchange onsubmit onkeydown');
var ATTR_TAG = { a: 'href target rel download', img: 'src alt width height loading', input: 'type name value placeholder checked disabled required min max step', button: 'type name value disabled', link: 'rel href type media', script: 'src type defer async', meta: 'charset name content', form: 'action method', label: 'for', textarea: 'name rows cols placeholder', select: 'name multiple', option: 'value selected', iframe: 'src', video: 'src controls autoplay loop muted', audio: 'src controls autoplay loop muted', td: 'colspan rowspan', th: 'colspan rowspan' };
var CSS_PROPS = W('display height width border color margin padding position top background-color font-family font-size right bottom left z-index float clear overflow overflow-x overflow-y min-width max-width min-height max-height margin-top margin-right margin-bottom margin-left padding-top padding-right padding-bottom padding-left border-top border-right border-bottom border-left border-radius border-color border-width border-style outline box-shadow box-sizing background background-image background-size background-position background-repeat opacity font font-weight font-style line-height letter-spacing text-align text-decoration text-transform text-overflow white-space word-break vertical-align list-style cursor pointer-events user-select transition transform animation flex flex-direction flex-wrap flex-grow flex-shrink flex-basis justify-content align-items align-content align-self gap row-gap column-gap grid grid-template-columns grid-template-rows grid-column grid-row place-items place-content object-fit aspect-ratio content visibility resize filter backdrop-filter');
var CSS_VALS = {
  display: 'block inline inline-block flex inline-flex grid none contents', position: 'static relative absolute fixed sticky',
  'flex-direction': 'row column row-reverse column-reverse', 'flex-wrap': 'nowrap wrap wrap-reverse',
  'justify-content': 'flex-start flex-end center space-between space-around space-evenly', 'align-items': 'stretch flex-start flex-end center baseline',
  'text-align': 'left right center justify', overflow: 'visible hidden scroll auto', cursor: 'pointer default text move not-allowed grab',
  'font-weight': 'normal bold 400 500 600 700', 'font-style': 'normal italic', 'text-decoration': 'none underline line-through',
  'text-transform': 'none uppercase lowercase capitalize', 'white-space': 'normal nowrap pre pre-wrap', 'box-sizing': 'border-box content-box',
  'border-style': 'solid dashed dotted none', border: 'solid dashed dotted none', visibility: 'visible hidden', 'object-fit': 'cover contain fill none'
};
CSS_VALS['overflow-x'] = CSS_VALS['overflow-y'] = CSS_VALS.overflow;
var JS_KW = W('const let var function return if else for while do new class extends async await import export from try catch finally throw of in typeof instanceof break continue switch case default true false null undefined this');
var JS_GLOBALS = W('document window console localStorage JSON Math Date Array Object Promise Set Map fetch setTimeout setInterval clearTimeout requestAnimationFrame parseInt parseFloat isNaN WebAssembly Number String Boolean RegExp Error');
var JS_MEMBERS = W('log warn error info getElementById querySelector querySelectorAll addEventListener removeEventListener createElement appendChild removeChild textContent innerHTML classList add remove toggle contains style setAttribute getAttribute forEach map filter reduce find push pop slice splice join split indexOf includes length then catch stringify parse floor ceil round random max min keys values entries instantiate instantiateStreaming exports');

function mk(list, kind, extra) {
  return list.map(function (l) { var o = { label: l, kind: kind }; if (extra) extra(o); return o; });
}
function resolvePath(base, ref) {
  ref = ref.split('#')[0].split('?')[0]; if (!ref || /^([a-z]+:|\/\/|data:)/i.test(ref)) return null;
  var parts = ref.charAt(0) === '/' ? [] : dirName(base).split('/').filter(Boolean);
  try { ref = decodeURIComponent(ref); } catch (e) {}
  ref.split('/').forEach(function (p) { if (p === '..') parts.pop(); else if (p && p !== '.') parts.push(p); });
  return parts.join('/');
}
var PATH_IMG = /\.(png|jpe?g|gif|webp|bmp|ico|avif|svg)$/i;
function acPath(f, tag, attr, seg, val) {
  if (!S.settings.pathSuggest) return null;
  if (['href', 'src', 'action', 'poster', 'data-src', 'data'].indexOf(attr) < 0) return null;
  if (/^([a-z][a-z0-9+.-]*:|#|\/\/|\{|<|\?)/i.test(val)) return null;
  var want = null;
  if (tag === 'img' || attr === 'poster' || attr === 'data-src') want = PATH_IMG;
  else if (tag === 'script') want = /\.(m?js|cjs|json)$/i;
  else if (tag === 'link' && /rel\s*=\s*["']?stylesheet/i.test(seg)) want = /\.css$/i;
  else if (tag === 'video' || tag === 'audio' || tag === 'source') want = /\.(mp4|webm|ogg|mp3|wav|m4a|png|jpe?g|webp|avif)$/i;
  var sl = val.lastIndexOf('/'), dirPart = val.slice(0, sl + 1), word = val.slice(sl + 1);
  var dir = resolvePath(f.name, dirPart || './'); if (dir === null) return null;
  var pre = dir ? dir + '/' : '', seen = {}, list = [];
  S.files.forEach(function (g) {
    if (g.name.indexOf(pre) !== 0 || g.name === f.name) return;
    var rest = g.name.slice(pre.length), i = rest.indexOf('/');
    if (i >= 0) { var d = rest.slice(0, i + 1); if (want && !want.test(rest) && !/\/$/.test(rest) && !hasMatchUnder(pre + d, want)) return; if (!seen[d]) { seen[d] = 1; list.push({ label: d, kind: 'dir', reopen: true }); } }
    else if (!want || want.test(rest)) { if (!seen[rest]) { seen[rest] = 1; list.push({ label: rest, kind: PATH_IMG.test(rest) ? 'img' : 'file' }); } }
  });
  list.sort(function (a, b) { return (a.kind === 'dir' ? 0 : 1) - (b.kind === 'dir' ? 0 : 1) || a.label.localeCompare(b.label, undefined, { numeric: true }); });
  return { word: word, empty: true, list: list };
}
function hasMatchUnder(prefix, re) { for (var i = 0; i < S.files.length; i++) if (S.files[i].name.indexOf(prefix) === 0 && re.test(S.files[i].name)) return true; return false; }
function acHl(t, w) {
  if (!w) return esc(t);
  var lt = t.toLowerCase();
  if (lt.indexOf(w) === 0) return '<b>' + esc(t.slice(0, w.length)) + '</b>' + esc(t.slice(w.length));
  var out = '', i = 0;
  for (var j = 0; j < t.length; j++) { if (i < w.length && lt.charAt(j) === w.charAt(i)) { out += '<b>' + esc(t.charAt(j)) + '</b>'; i++; } else out += esc(t.charAt(j)); }
  return i === w.length ? out : esc(t);
}
function acClasses() {
  var seen = {}, out = [];
  var add = function (c) { if (c && !seen[c]) { seen[c] = 1; out.push(c); } };
  S.files.forEach(function (f) {
    var l = langOf(f.name), t = f.content, m;
    if (l === 'css') {
      t = t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/url\([^)]*\)/g, '').replace(/"[^"\n]*"|'[^'\n]*'/g, '');
      var re = /\.(-?[A-Za-z_][\w-]*)/g;
      while ((m = re.exec(t))) add(m[1]);
    } else if (l === 'html') {
      var re2 = /class\s*=\s*["']([^"']*)["']/g;
      while ((m = re2.exec(t))) m[1].split(/\s+/).forEach(add);
    }
  });
  return out;
}
function acDecl(cur) {
  var ci = cur.indexOf(':');
  if (ci < 0) {
    var w = /[-\w]*$/.exec(cur)[0];
    if (cur.trim() !== w) return null;
    return { word: w, list: mk(CSS_PROPS, 'prop', function (o) { o.insert = o.label + ': '; o.reopen = true; }) };
  }
  var vals = CSS_VALS[cur.slice(0, ci).trim().toLowerCase()];
  if (!vals) return null;
  return { word: /[-\w]*$/.exec(cur.slice(ci + 1))[0], list: mk(W(vals), 'val') };
}
function acCss(text) {
  text = text.replace(/\/\*[\s\S]*?\*\//g, '');
  if (text.indexOf('/*') >= 0) return null;
  if (text.split('{').length - text.split('}').length <= 0) return null;
  var cut = Math.max(text.lastIndexOf(';'), text.lastIndexOf('{'), text.lastIndexOf('}'));
  return acDecl(text.slice(cut + 1));
}
function acJs(text, all) {
  var line = text.slice(text.lastIndexOf('\n') + 1);
  if (line.indexOf('//') >= 0) return null;
  var l2 = line.replace(/\\./g, '');
  if ((l2.match(/'/g) || []).length % 2 || (l2.match(/"/g) || []).length % 2 || (l2.match(/`/g) || []).length % 2) return null;
  var word = /[\w$]*$/.exec(line)[0];
  if (/^\d/.test(word)) return null;
  if (line.charAt(line.length - word.length - 1) === '.') return { word: word, prefixOnly: true, list: mk(JS_MEMBERS, 'fn') };
  if (all.length > 80000) all = all.slice(Math.max(0, text.length - 40000), text.length + 40000);
  var ids = all.match(/[A-Za-z_$][\w$]*/g) || [], count = {}, seen = {}, list = [];
  ids.forEach(function (i) { count[i] = (count[i] || 0) + 1; });
  var push = function (l, kind) { if (!seen[l] && (l !== word || count[l] > 1)) { seen[l] = 1; list.push({ label: l, kind: kind }); } };
  Object.keys(count).forEach(function (i) { if (JS_KW.indexOf(i) < 0 && JS_GLOBALS.indexOf(i) < 0) push(i, 'word'); });
  JS_GLOBALS.forEach(function (g) { push(g, 'fn'); });
  JS_KW.forEach(function (k) { push(k, 'kw'); });
  return { word: word, prefixOnly: true, list: list };
}
function acTag(seg) {
  if (seg === '' || /^[A-Za-z][\w-]*$/.test(seg)) return { word: seg, empty: true, list: mk(HTML_TAGS, 'tag') };
  var t0 = /^([A-Za-z][\w-]*)\s/.exec(seg);
  if (!t0) return null;
  var q = null, qs = -1, i, c;
  for (i = 0; i < seg.length; i++) {
    c = seg.charAt(i);
    if (q) { if (c === q) q = null; } else if (c === '"' || c === "'") { q = c; qs = i; }
  }
  if (q) {
    var m = /([\w:-]+)\s*=\s*$/.exec(seg.slice(0, qs));
    if (!m) return null;
    var attr = m[1].toLowerCase(), val = seg.slice(qs + 1);
    if (attr === 'class') {
      var tok = /\S*$/.exec(val)[0];
      return { word: tok, list: mk(acClasses(), 'cls') };
    }
    if (attr === 'style') return acDecl(val.slice(val.lastIndexOf(';') + 1));
    var pf = act(); return pf ? acPath(pf, t0[1].toLowerCase(), attr, seg, val) : null;
  }
  var word = /[\w:-]*$/.exec(seg)[0];
  if (!/\s/.test(seg.charAt(seg.length - word.length - 1))) return null;
  var have = {}, re = /([\w:-]+)\s*=/g, mm;
  while ((mm = re.exec(seg))) have[mm[1]] = 1;
  var list = ATTR_GLOBAL.concat(W(ATTR_TAG[t0[1].toLowerCase()] || '')).filter(function (a) { return !have[a]; });
  return { word: word, list: mk(list, 'attr', function (o) {
    if (BOOL_ATTRS.indexOf(' ' + o.label + ' ') >= 0) return;
    o.insert = o.label + '=""'; o.back = 1; o.reopen = true;
  }) };
}
/* ---------- HTML5 snippets and character entities ---------- */
var SNIPS = {
  'html:5': { desc: 'HTML5 document boilerplate', body: '<!DOCTYPE html>\n<html lang="en">\n<head>\n\t<meta charset="UTF-8">\n\t<meta name="viewport" content="width=device-width, initial-scale=1.0">\n\t<title>Document</title>\n</head>\n<body>\n\t\u0001\n</body>\n</html>' },
  'meta:utf': { desc: 'Meta charset UTF-8', body: '<meta charset="UTF-8">' },
  'meta:vp': { desc: 'Meta viewport for responsive pages', body: '<meta name="viewport" content="width=device-width, initial-scale=1.0">' },
  'link:css': { desc: 'Link a stylesheet', body: '<link rel="stylesheet" href="\u0001">' },
  'script:src': { desc: 'Load an external script', body: '<script src="\u0001"><\/script>' },
  'input:text': { desc: 'Text input', body: '<input type="text" name="\u0001" id="">' },
  'input:email': { desc: 'Email input', body: '<input type="email" name="\u0001" id="">' },
  'input:password': { desc: 'Password input', body: '<input type="password" name="\u0001" id="">' },
  'input:checkbox': { desc: 'Checkbox input', body: '<input type="checkbox" name="\u0001" id="">' },
  'input:radio': { desc: 'Radio input', body: '<input type="radio" name="\u0001" id="" value="">' },
  'input:number': { desc: 'Number input', body: '<input type="number" name="\u0001" id="">' },
  'input:date': { desc: 'Date input', body: '<input type="date" name="\u0001" id="">' },
  'input:file': { desc: 'File upload input', body: '<input type="file" name="\u0001" id="">' }
};
/* Named HTML character references, as name + hex code point (HTML5 standard set). */
var ENT_SRC = 'quot 22|amp 26|apos 27|lt 3c|gt 3e|nbsp a0|iexcl a1|cent a2|pound a3|curren a4|yen a5|brvbar a6|' +
  'sect a7|uml a8|copy a9|ordf aa|laquo ab|not ac|shy ad|reg ae|macr af|deg b0|plusmn b1|sup2 b2|' +
  'sup3 b3|acute b4|micro b5|para b6|middot b7|cedil b8|sup1 b9|ordm ba|raquo bb|frac14 bc|frac12 bd|frac34 be|' +
  'iquest bf|Agrave c0|Aacute c1|Acirc c2|Atilde c3|Auml c4|Aring c5|AElig c6|Ccedil c7|Egrave c8|Eacute c9|Ecirc ca|' +
  'Euml cb|Igrave cc|Iacute cd|Icirc ce|Iuml cf|ETH d0|Ntilde d1|Ograve d2|Oacute d3|Ocirc d4|Otilde d5|Ouml d6|' +
  'times d7|Oslash d8|Ugrave d9|Uacute da|Ucirc db|Uuml dc|Yacute dd|THORN de|szlig df|agrave e0|aacute e1|acirc e2|' +
  'atilde e3|auml e4|aring e5|aelig e6|ccedil e7|egrave e8|eacute e9|ecirc ea|euml eb|igrave ec|iacute ed|icirc ee|' +
  'iuml ef|eth f0|ntilde f1|ograve f2|oacute f3|ocirc f4|otilde f5|ouml f6|divide f7|oslash f8|ugrave f9|uacute fa|' +
  'ucirc fb|uuml fc|yacute fd|thorn fe|yuml ff|OElig 152|oelig 153|Scaron 160|scaron 161|Yuml 178|fnof 192|circ 2c6|' +
  'tilde 2dc|Alpha 391|Beta 392|Gamma 393|Delta 394|Epsilon 395|Zeta 396|Eta 397|Theta 398|Iota 399|Kappa 39a|Lambda 39b|' +
  'Mu 39c|Nu 39d|Xi 39e|Omicron 39f|Pi 3a0|Rho 3a1|Sigma 3a3|Tau 3a4|Upsilon 3a5|Phi 3a6|Chi 3a7|Psi 3a8|' +
  'Omega 3a9|alpha 3b1|beta 3b2|gamma 3b3|delta 3b4|epsilon 3b5|zeta 3b6|eta 3b7|theta 3b8|iota 3b9|kappa 3ba|lambda 3bb|' +
  'mu 3bc|nu 3bd|xi 3be|omicron 3bf|pi 3c0|rho 3c1|sigmaf 3c2|sigma 3c3|tau 3c4|upsilon 3c5|phi 3c6|chi 3c7|' +
  'psi 3c8|omega 3c9|ensp 2002|emsp 2003|thinsp 2009|zwnj 200c|zwj 200d|lrm 200e|rlm 200f|ndash 2013|mdash 2014|lsquo 2018|' +
  'rsquo 2019|sbquo 201a|ldquo 201c|rdquo 201d|bdquo 201e|dagger 2020|Dagger 2021|bull 2022|hellip 2026|permil 2030|prime 2032|Prime 2033|' +
  'lsaquo 2039|rsaquo 203a|oline 203e|frasl 2044|euro 20ac|image 2111|real 211c|trade 2122|alefsym 2135|larr 2190|uarr 2191|rarr 2192|' +
  'darr 2193|harr 2194|crarr 21b5|lArr 21d0|uArr 21d1|rArr 21d2|dArr 21d3|hArr 21d4|forall 2200|part 2202|exist 2203|empty 2205|' +
  'nabla 2207|isin 2208|notin 2209|ni 220b|prod 220f|sum 2211|minus 2212|lowast 2217|radic 221a|prop 221d|infin 221e|ang 2220|' +
  'and 2227|or 2228|cap 2229|cup 222a|int 222b|there4 2234|sim 223c|cong 2245|asymp 2248|ne 2260|equiv 2261|le 2264|' +
  'ge 2265|sub 2282|sup 2283|nsub 2284|sube 2286|supe 2287|oplus 2295|otimes 2297|perp 22a5|sdot 22c5|lceil 2308|rceil 2309|' +
  'lfloor 230a|rfloor 230b|lang 2329|rang 232a|loz 25ca|spades 2660|clubs 2663|hearts 2665|diams 2666';
var ENT_LIST = [], ENT_NAMED = [];
ENT_SRC.split('|').forEach(function (s) {
  var p = s.split(' '), cp = parseInt(p[1], 16);
  ENT_LIST.push({ name: p[0], cp: cp, ch: String.fromCharCode(cp) });
});
var ENT_INVIS = { 160: 1, 173: 1, 8194: 1, 8195: 1, 8201: 1, 8202: 1, 8204: 1, 8205: 1, 8206: 1, 8207: 1 };
function entDetail(e) {
  return (ENT_INVIS[e.cp] ? '\u2423' : e.ch) + ' U+' + e.cp.toString(16).toUpperCase();
}
ENT_LIST.forEach(function (e) { ENT_NAMED.push({ label: '&' + e.name + ';', kind: 'ent', detail: entDetail(e) }); });
function acEnt(seg) {
  if (!S.settings.entities) return null;
  var m = /&(#x[0-9a-fA-F]*|#[0-9]*|[A-Za-z][A-Za-z0-9]*)$/.exec(seg);
  if (!m) return null;
  var word = m[0], list = [], i, e;
  if (word.charAt(1) === '#') {
    var hex = word.charAt(2) === 'x' || word.charAt(2) === 'X', digits = word.slice(hex ? 3 : 2).toLowerCase();
    for (i = 0; i < ENT_LIST.length; i++) {
      e = ENT_LIST[i];
      var form = hex ? e.cp.toString(16) : String(e.cp);
      if (digits && form.indexOf(digits) !== 0) continue;
      list.push(hex ? { label: '&#x' + form + ';', kind: 'ent', detail: entDetail(e) } : { label: '&#' + form + ';', kind: 'ent', detail: entDetail(e) });
    }
    return list.length ? { word: word, list: list, prefixOnly: true } : null;
  }
  var low = word.slice(1).toLowerCase();
  if (!low) return { word: word, empty: true, list: ENT_NAMED, prefixOnly: true };
  for (i = 0; i < ENT_LIST.length; i++) if (ENT_LIST[i].name.indexOf(low) === 0) list.push(ENT_NAMED[i]);
  return list.length ? { word: word, list: list, prefixOnly: true } : null;
}
function acSnip(v, caret) {
  if (!S.settings.snippets) return null;
  var m = /([\w:.\-]+)$/.exec(v.slice(0, caret));
  if (!m || m[1].length < 2) return null;
  var word = m[0], low = word.toLowerCase(), pre = v.charAt(caret - word.length - 1);
  if (pre === '&' || pre === '<' || pre === '#' || pre === '.') return null;
  var names = [], n;
  for (n in SNIPS) if (n.indexOf(low) === 0) names.push(n);
  if (!names.length) return null;
  var ls = v.lastIndexOf('\n', caret - 1) + 1, pre2 = v.slice(ls, caret - word.length);
  var base = /^\s*$/.test(pre2) ? pre2 : '', unit = indentUnit();
  return { word: word, list: names.map(function (nm) {
    return { label: nm, kind: 'snip', detail: SNIPS[nm].desc, insert: SNIPS[nm].body.replace(/\t/g, unit).replace(/\n/g, '\n' + base) };
  }), prefixOnly: true };
}
function acHtml(v, caret) {
  var so = v.lastIndexOf('<style', caret), sc = v.lastIndexOf('</style', caret), e;
  var jo = v.lastIndexOf('<script', caret), jc = v.lastIndexOf('</script', caret);
  if (so > sc) { e = v.indexOf('>', so); if (e >= 0 && e < caret) return acCss(v.slice(e + 1, caret)); }
  if (jo > jc) { e = v.indexOf('>', jo); if (e >= 0 && e < caret) return acJs(v.slice(e + 1, caret), v); }
  var lt = v.lastIndexOf('<', caret - 1), gt = v.lastIndexOf('>', caret - 1);
  if (lt > gt) return acTag(v.slice(lt + 1, caret));
  var cx = acEnt(v.slice(gt + 1, caret));
  if (cx) return cx;
  return acSnip(v, caret);
}
function acFuzzy(t, q) {
  var i = 0;
  for (var j = 0; j < t.length && i < q.length; j++) if (t.charAt(j) === q.charAt(i)) i++;
  return i === q.length;
}
function acRank(cx) {
  var w = cx.word.toLowerCase(), pre = [], sub = [], seen = {};
  cx.list.forEach(function (it) {
    if (seen[it.label] || (it.kind === 'cls' && it.label === cx.word)) return;
    seen[it.label] = 1;
    var l = it.label.toLowerCase();
    if (l.indexOf(w) === 0) pre.push(it); else if (!cx.prefixOnly && acFuzzy(l, w)) sub.push(it);
  });
  return pre.concat(sub).slice(0, 60);
}
function acClose() { if (AC.open) { AC.open = false; $('#ac').hidden = true; } }
function acUpdate(force) {
  if (!S.settings.suggest) { acClose(); return; }
  var f = act(), v = ta.value, caret = ta.selectionStart, lang = f ? langOf(f.name) : '', cx = null;
  if (!f || !edFocused() || caret !== ta.selectionEnd || caret === 0) { acClose(); return; }
  try {
    if (lang === 'html' || lang === 'liquid') cx = acHtml(v, caret);
    else if (lang === 'css') cx = acCss(v.slice(0, caret));
    else if (lang === 'js' || lang === 'jquery') cx = acJs(v.slice(0, caret), v);
  } catch (e) { cx = null; }
  if (!cx || (!cx.word && !cx.empty && !force)) { acClose(); return; }
  var items = acRank(cx);
  /* a lone item equal to the typed word is useless (you already typed the tag), except
     snippets: typing html:5 and picking the snippet is exactly how you expand it */
  if (!items.length || (items.length === 1 && items[0].label === cx.word && !items[0].insert)) { acClose(); return; }
  AC.open = true; AC.items = items; AC.sel = 0; AC.word = cx.word; AC.start = caret - cx.word.length; AC.caret = caret;
  acRender();
}
function acRender() {
  var el = $('#ac'), w = AC.word.toLowerCase();
  el.innerHTML = AC.items.map(function (it, i) {
    var t = acHl(it.label, w);
    return '<div class="aci' + (i === AC.sel ? ' on' : '') + '" role="option" data-i="' + i + '"><span class="ack k-' + it.kind + '">' + KI[it.kind] + '</span><span class="acl">' + t + '</span>' + (it.detail ? '<span class="acd">' + esc(it.detail) + '</span>' : '') + '</div>';
  }).join('');
  el.hidden = false; acPlace();
  var on = $('.aci.on', el); if (on) on.scrollIntoView({ block: 'nearest' });
}
function acPlace() {
  var el = $('#ac'), host = $('.ed-host'), r = null;
  try { r = cmView.getScrolledVisiblePosition(cmView.getModel().getPositionAt(AC.start)); } catch (e) { r = null; }
  var hr = host.getBoundingClientRect(), er = cmView.getDomNode().getBoundingClientRect();
  var x = r ? er.left - hr.left + r.left : 24, y = r ? er.top - hr.top + r.top + (r.height || 0) : metrics.lh;
  var w = el.offsetWidth, h = el.offsetHeight;
  if (x + w > host.clientWidth - 8) x = Math.max(4, host.clientWidth - w - 8);
  if (y + h > host.clientHeight - 4 && y - metrics.lh - h > 0) y = y - metrics.lh - h;
  el.style.left = Math.max(4, x) + 'px'; el.style.top = Math.max(0, y) + 'px';
}
function acAccept(i) {
  var it = AC.items[i]; if (!it) return;
  ta.setSelectionRange(AC.start, ta.selectionStart);
  var ins = it.insert || it.label, mark = ins.indexOf('\u0001');
  if (mark >= 0) ins = ins.replace('\u0001', '');
  insertText(ins);
  if (mark >= 0) { var mp = AC.start + mark; ta.setSelectionRange(mp, mp); }
  else if (it.back) { var p = ta.selectionStart - it.back; ta.setSelectionRange(p, p); }
  if (it.reopen) acUpdate(true); else acClose();
}
function acKey(e) {
  var mod = e.ctrlKey || e.metaKey;
  if (e.isComposing) return false;
  if (mod && e.code === 'Space') { e.preventDefault(); acUpdate(true); return true; }
  if (!AC.open || mod || e.altKey) return false;
  var n = AC.items.length;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault(); AC.sel = (AC.sel + (e.key === 'ArrowDown' ? 1 : n - 1)) % n; acRender(); return true;
  }
  if ((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey) { e.preventDefault(); acAccept(AC.sel); return true; }
  if (e.key === 'Escape') { e.preventDefault(); acClose(); return true; }
  return false;
}
$('#ac').addEventListener('mousedown', function (e) {
  e.preventDefault();
  var r = e.target.closest('.aci'); if (r) acAccept(+r.dataset.i);
});
ta.addEventListener('blur', acClose);
scroller.addEventListener('scroll', function () { if (AC.open) acPlace(); });

/* ---------- Problems (syntax checking) ---------- */
var PR = { open: false, timer: 0, collapsed: {}, total: 0 };
var AsyncFn = Object.getPrototypeOf(async function () {}).constructor;
function lcOf(text, pos) { var line = 1, last = -1, i = text.indexOf('\n'); while (i >= 0 && i < pos) { line++; last = i; i = text.indexOf('\n', i + 1); } return { line: line, col: pos - last }; }
function chkBrackets(text, lang) {
  var out = [], st = [], n = text.length, p = 0, prev = '', css = lang === 'css', pairs = { ')': '(', ']': '[', '}': '{' }, close = { '(': ')', '[': ']', '{': '}' };
  function err(msg, pos) { var lc = lcOf(text, pos); out.push({ msg: msg, line: lc.line, col: lc.col, src: 'ts(1005)' }); }
  while (p < n) {
    var c = text.charAt(p), d = text.charAt(p + 1);
    if (c === '/' && d === '*') { var e = text.indexOf('*/', p + 2); if (e < 0) { err('Unterminated comment.', p); return out; } p = e + 2; continue; }
    if (c === '/' && d === '/' && !css) { var e1 = text.indexOf('\n', p); p = e1 < 0 ? n : e1; continue; }
    if (c === '"' || c === "'") {
      var q = c, s = p; p++;
      while (p < n && text.charAt(p) !== q && text.charAt(p) !== '\n') { if (text.charAt(p) === '\\') p++; p++; }
      if (text.charAt(p) !== q) { err('Unterminated string literal.', s); p = Math.min(n, p + 1); continue; }
      p++; prev = 'x'; continue;
    }
    if (c === '`' && !css) {
      var s2 = p; p++;
      while (p < n && text.charAt(p) !== '`') { if (text.charAt(p) === '\\') p++; else if (text.charAt(p) === '$' && text.charAt(p + 1) === '{') { st.push({ ch: '`{', pos: p }); p += 2; var depth = 1; while (p < n && depth) { var ch = text.charAt(p); if (ch === '{') depth++; else if (ch === '}') depth--; p++; } continue; } p++; }
      if (p >= n) { err('Unterminated template literal.', s2); return out; }
      p++; prev = 'x'; st = st.filter(function (x) { return x.ch !== '`{'; }); continue;
    }
    if (c === '/' && !css && /[(,=:\[!&|?{};+\-*%<>~^]|^$/.test(prev) ) {
      var q2 = p + 1, cls = false;
      while (q2 < n && text.charAt(q2) !== '\n') { var cc = text.charAt(q2); if (cc === '\\') q2++; else if (cc === '[') cls = true; else if (cc === ']') cls = false; else if (cc === '/' && !cls) break; q2++; }
      if (text.charAt(q2) === '/') { p = q2 + 1; prev = 'x'; continue; }
    }
    if (c === '(' || c === '[' || c === '{') st.push({ ch: c, pos: p });
    else if (c === ')' || c === ']' || c === '}') {
      var want = pairs[c], k = st.length - 1;
      if (k >= 0 && st[k].ch === want) st.pop();
      else {
        var idx = -1; for (var j = st.length - 1; j >= 0; j--) if (st[j].ch === want) { idx = j; break; }
        if (idx >= 0) { while (st.length - 1 > idx) { var o = st.pop(); err("'" + close[o.ch] + "' expected.", p); } st.pop(); }
        else err(css ? 'Unexpected \'' + c + '\'.' : 'Declaration or statement expected.', p);
      }
    }
    if (!/\s/.test(c)) prev = c;
    p++;
  }
  while (st.length) { var o2 = st.pop(); err("'" + close[o2.ch] + "' expected.", n); }
  return out;
}
var JS_INC = /end of input|Unterminated|Unexpected token '?\}?'?$|missing \) after argument list$/;
function chkJs(text) {
  var out = chkBrackets(text, 'js'), bl = {}; out.forEach(function (x) { bl[x.line] = 1; });
  var src = text.replace(/^[ \t]*import\b[^;\n]*?['"][^'"\n]+['"][ \t]*;?/gm, function (m) { return m.replace(/\S/g, ' '); }).replace(/^([ \t]*)export[ \t]+(default[ \t]+)?/gm, function (m) { return m.replace(/\S/g, ' '); });
  var ok = function (t) { try { new AsyncFn(t); return null; } catch (e) { return e; } };
  var e0 = ok(src); if (!e0) return out;
  if (out.length && /end of input|Unexpected token/.test(e0.message)) return out;
  var lines = src.split('\n'), lo = 1, hi = lines.length;
  function hard(k) { var e = ok(lines.slice(0, k).join('\n')); return !!e && !/end of input|Unterminated|Unexpected token '?[)}]'?$/.test(e.message); }
  if (lines.length > 1 && lines.length < 30000) { while (lo < hi) { var mid = (lo + hi) >> 1; if (hard(mid)) hi = mid; else lo = mid + 1; } }
  var ln = lo, tx = lines[ln - 1] || '', col = (/\S/.exec(tx) || { index: 0 }).index + 1;
  if (bl[ln]) return out;
  out.push({ msg: String(e0.message).replace(/^Unexpected token '(.*)'$/, "Unexpected token '$1'.").replace(/([^.])$/, '$1.'), line: ln, col: col, src: 'js' });
  return out;
}
function chkJson(text) {
  if (!/\S/.test(text)) return [];
  try { JSON.parse(text); return []; } catch (e) {
    var m = /position (\d+)/.exec(e.message), pos = m ? +m[1] : text.length, lc = lcOf(text, Math.min(pos, text.length)), lm = /line (\d+) column (\d+)/.exec(e.message);
    if (lm) { lc = { line: +lm[1], col: +lm[2] }; }
    return [{ msg: String(e.message).replace(/ in JSON at position \d+.*$/, '').replace(/ \(line \d+ column \d+\)/, '').replace(/([^.])$/, '$1.'), line: lc.line, col: lc.col, src: 'json' }];
  }
}
function probFor(f) {
  if (f._pc === f.content && f._pl === langOf(f.name)) return f._pr;
  var l = langOf(f.name), r = [];
  if (f.bin || f.lazy || f.content.length > 400000) r = [];
  else try { r = (l === 'js' || l === 'jquery') ? chkJs(f.content) : l === 'json' ? chkJson(f.content) : l === 'css' ? chkBrackets(f.content, 'css').map(function (x) { x.src = 'css'; return x; }) : []; } catch (e) { r = []; }
  f._pc = f.content; f._pl = l; f._pr = r; return r;
}
function probAll() {
  var list = [], names = S.open.slice(); if (S.active && names.indexOf(S.active) < 0) names.push(S.active);
  names.forEach(function (n) { var f = byName(n); if (!f) return; var r = probFor(f); if (r.length) list.push({ f: f, items: r }); });
  return list;
}
function probSoon() { if (!S.settings.problems) return; clearTimeout(PR.timer); PR.timer = setTimeout(probRefresh, 450); }
function probRefresh() {
  var sb = $('#stProb'); sb.hidden = !S.settings.problems;
  if (!S.settings.problems) { PR.open = false; $('#prob').hidden = true; return; }
  var list = probAll(), total = 0; list.forEach(function (g) { total += g.items.length; }); PR.total = total;
  var b = $('#stProb'); b.innerHTML = '<span class="pe">' + ICON_ERR + '</span>' + total + ' <span class="pw">' + ICON_WARN + '</span>0';
  b.title = total ? total + ' problems' : 'No Problems';
  if (PR.open) probRender(list);
  var t = $('#probCnt'); if (t) t.textContent = total;
}
var ICON_ERR = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>';
var ICON_WARN = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/></svg>';
function probRender(list) {
  list = list || probAll();
  var el = $('#probList');
  if (!list.length) { el.innerHTML = '<div class="pempty">No problems have been detected in the workspace.</div>'; return; }
  el.innerHTML = list.map(function (g) {
    var n = g.f.name, col = PR.collapsed[n];
    var h = '<div class="pf" data-f="' + esc(n) + '"><span class="pchev' + (col ? '' : ' o') + '"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span>' + badge(n) + '<span class="pfn">' + esc(baseName(n)) + '</span>' + (dirName(n) ? '<span class="pfd">' + esc(dirName(n)) + '</span>' : '') + '<span class="pcnt">' + g.items.length + '</span></div>';
    if (!col) h += g.items.map(function (it, i) { return '<div class="pi" data-f="' + esc(n) + '" data-l="' + it.line + '" data-c="' + it.col + '"><span class="pie">' + ICON_ERR + '</span><span class="pm">' + esc(it.msg) + '</span><span class="ps">' + esc(it.src) + '</span><span class="pl">[Ln ' + it.line + ', Col ' + it.col + ']</span></div>'; }).join('');
    return h;
  }).join('');
}
function probToggle(show) {
  if (!S.settings.problems) { toast('Turn on Problems in Settings'); return; }
  PR.open = show === undefined ? !PR.open : show; $('#prob').hidden = !PR.open;
  if (PR.open) { probRefresh(); } 
  if (hasEditor()) { measure(); }
}
$('#stProb').addEventListener('click', function () { probToggle(); });
$('#probClose').addEventListener('click', function () { probToggle(false); });
$('#probList').addEventListener('click', function (e) {
  var pi = e.target.closest('.pi'), pf = e.target.closest('.pf');
  if (pi) openFile(pi.dataset.f, +pi.dataset.l, +pi.dataset.c);
  else if (pf) { PR.collapsed[pf.dataset.f] = !PR.collapsed[pf.dataset.f]; probRender(); }
});

/* ---------- Chrome file access (File System Access API) ---------- */
var canPick = 'showDirectoryPicker' in window && window.top === window.self;
var TEXT_RE = /\.(html?|xhtml|mhtml?|css|scss|sass|less|styl|js|mjs|cjs|jsx|ts|tsx|json|jsonc|map|md|markdown|txt|text|log|svg|xml|xsl|csv|tsv|ya?ml|toml|ini|cfg|conf|env|properties|py|rb|php|phtml|asp|aspx|jsp|ejs|hbs|handlebars|mustache|twig|liquid|njk|pug|jade|java|kt|swift|c|h|cpp|hpp|cs|go|rs|sh|bash|zsh|bat|cmd|ps1|sql|vue|svelte|astro|graphql|gql|tex|rst|lock|htaccess|gitignore|editorconfig)$/i;
function looksText(name) { var b = baseName(name); return TEXT_RE.test(b) || b.charAt(0) === '.' || !/\.[^.]+$/.test(b); }
function isTextFile(file) { return file.size <= 1048576 && (/^text\//.test(file.type) || TEXT_RE.test(file.name)); }
function updateDisk() {}
function openFolderDialog() {
  if (canPick) { openDisk(); return; }
  if (!FS.warned) {
    FS.warned = true;
    toast(window.top !== window.self ? 'This view cannot save to disk. Open the downloaded copy in Chrome to edit real folders. Opening a read-only copy.' : 'This browser cannot save to disk, so this opens a read-only copy.', 4500);
  }
  $('#dirIn').click();
}
function openFileDialog() {
  if (canPick && window.showOpenFilePicker) { openFileDisk(); return; }
  $('#fileIn').click();
}
var MAX_ENTRIES = 50000;
/* Lists every folder and file name without reading file contents. Text files are read later, when opened or searched. */
async function walkDir(dir, prefix, st) {
  for await (var pair of dir.entries()) {
    var name = pair[0], h = pair[1];
    if (st.n >= MAX_ENTRIES) { st.capped = true; return; }
    if (h.kind === 'directory') {
      if (name === '.git' || name === 'node_modules') { st.ignored++; continue; }
      if (prefix.split('/').length > 12) { st.skipped++; continue; }
      var p = prefix + name;
      st.dirs.push(p); st.n++;
      await walkDir(h, p + '/', st);
      continue;
    }
    if (name === '.DS_Store' || name === 'Thumbs.db' || name === 'desktop.ini') continue;
    var t = looksText(name);
    st.files.push({ name: prefix + name, content: '', saved: '', lazy: t, bin: !t });
    st.n++;
    if (st.n % 300 === 0) toast('Reading ' + st.root + '... ' + st.n + ' items', 3000);
  }
}
/* Reads a listed text file from disk the first time it is needed. Resolves true when it has text content. */
function readLazy(f) {
  if (!f.lazy) return Promise.resolve(!f.bin);
  if (f._p) return f._p;
  f._p = (async function () {
    try {
      var d = await diskDir(dirName(f.name), false), h = await d.getFileHandle(baseName(f.name)), file = await h.getFile();
      if (file.size > 1048576) { f.bin = true; f.big = true; f.lazy = false; return false; }
      var text = await file.text();
      if (text.slice(0, 8000).indexOf('\u0000') >= 0) { f.bin = true; f.lazy = false; return false; }
      f.content = text; f.saved = text; f.lazy = false; return true;
    } catch (e) { f.err = true; return false; }
    finally { f._p = null; }
  })();
  return f._p;
}
async function loadMany(list, onProgress, cancelled) {
  var i = 0;
  while (i < list.length) {
    if (cancelled && cancelled()) return;
    var batch = list.slice(i, i + 16); i += 16;
    await Promise.all(batch.map(readLazy));
    if (onProgress) onProgress(Math.max(0, list.length - i));
  }
}
async function openDisk() {
  var root;
  try { root = await window.showDirectoryPicker({ mode: 'readwrite' }); }
  catch (e) { if (!e || e.name !== 'AbortError') toast('Could not open the folder: ' + (e && e.message || e), 4000); return; }
  toast('Reading ' + root.name + '...', 3000);
  var st = { n: 0, files: [], dirs: [], skipped: 0, ignored: 0, capped: false, root: root.name };
  try { await walkDir(root, '', st); } catch (e) { toast('Could not read the folder: ' + (e && e.message || e), 4000); return; }
  snapshotProject();
  S.files = st.files; S.projName = root.name; FS.root = root; FS.fh = {}; FS.dirs = st.dirs.slice();
  S.open = []; S.active = null; S.selDir = ''; S.collapsed = {};
  st.dirs.forEach(function (d) { S.collapsed[d] = true; });
  renderTabs(); renderTree(); loadEditor(); doSearch(); updateDisk();
  if (byName('index.html')) openFile('index.html');
  toast('Opened ' + root.name + ' (Ctrl+S saves to the real files): ' + st.files.length + (st.files.length === 1 ? ' file' : ' files') + ', ' + st.dirs.length + (st.dirs.length === 1 ? ' folder' : ' folders') +
    (st.ignored ? '. .git and node_modules are not listed' : '') + (st.capped ? '. Stopped at ' + MAX_ENTRIES + ' items' : '') + (st.skipped ? '. ' + st.skipped + ' too deep' : ''), 5000);
}
async function openFileDisk() {
  var hs;
  try { hs = await window.showOpenFilePicker({ multiple: true }); }
  catch (e) { if (!e || e.name !== 'AbortError') toast('Could not open the file: ' + (e && e.message || e), 4000); return; }
  var last = null, skipped = 0;
  for (var i = 0; i < hs.length; i++) {
    var file = await hs[i].getFile();
    if (!isTextFile(file)) { skipped++; continue; }
    var text = await file.text(), name = uniqueName(file.name);
    S.files.push({ name: name, content: text, saved: text });
    FS.fh[name] = hs[i]; last = name;
  }
  if (last) openFile(last);
  renderTree(); doSearch(); persistSoon();
  toast(last ? 'Opened from disk. Ctrl+S saves back to the original file.' + (skipped ? ' Skipped ' + skipped + ' that are not text.' : '') : 'Those files are not text or are too large', 3500);
}
async function diskDir(path, create) {
  var d = FS.root;
  if (!path) return d;
  var parts = path.split('/');
  for (var i = 0; i < parts.length; i++) d = await d.getDirectoryHandle(parts[i], { create: !!create });
  return d;
}
function noteDirs(name) {
  if (!FS.root) return;
  var d = dirName(name);
  while (d) { if (FS.dirs.indexOf(d) < 0) FS.dirs.push(d); d = dirName(d); }
}
function diskWrite(name, content) {
  if (FS.root && !FS.fh[name]) noteDirs(name);
  var job = FS.fh[name] ? Promise.resolve(FS.fh[name])
    : (FS.root ? diskDir(dirName(name), true).then(function (d) { return d.getFileHandle(baseName(name), { create: true }); }) : null);
  if (!job) return Promise.resolve(true);
  return job.then(function (fh) { return fh.createWritable(); })
    .then(function (w) { return w.write(content).then(function () { return w.close(); }); })
    .then(function () { return true; }, function (e) { toast('Could not save ' + baseName(name) + ': ' + (e && e.message || e), 4000); return false; });
}
function diskRemove(path) {
  if (!FS.root) return Promise.resolve();
  return diskDir(dirName(path), false).then(function (d) { return d.removeEntry(baseName(path)); })
    .catch(function (e) { if (!e || e.name !== 'NotFoundError') toast('Could not remove ' + path + ' on disk: ' + (e && e.message || e), 4000); });
}
function diskRemoveEmptyDirs(dirs) {
  var c = Promise.resolve();
  dirs.sort(function (a, b) { return b.length - a.length; }).forEach(function (d) {
    c = c.then(function () { return diskDir(dirName(d), false).then(function (p) { return p.removeEntry(baseName(d)); }).catch(function () {}); });
  });
  return c;
}
function dirsUnder(p, names) {
  var set = {}; set[p] = 1;
  names.forEach(function (n) { var d = dirName(n); while (d && (d === p || d.indexOf(p + '/') === 0)) { set[d] = 1; d = dirName(d); } });
  return Object.keys(set);
}
function diskDelete(names, dirs) {
  var chain = Promise.resolve(), real = 0;
  names.forEach(function (n) {
    if (FS.fh[n]) { delete FS.fh[n]; return; }
    if (FS.root) { real++; chain = chain.then(function () { return diskRemove(n); }); }
  });
  if (FS.root && dirs.length) chain = chain.then(function () { return diskRemoveEmptyDirs(dirs.slice()); });
  if (real) chain.then(function () { toast('Deleted from disk'); });
}
/* Moves a file on disk. Loaded text is written from memory (keeping unsaved edits); anything else is copied byte for byte. */
function diskMove(oldN, newN, f) {
  var blob = !!(f.lazy || f.bin), content = f.content;
  var src = blob
    ? diskDir(dirName(oldN), false).then(function (d) { return d.getFileHandle(baseName(oldN)); }).then(function (h) { return h.getFile(); })
    : Promise.resolve(content);
  return src.then(function (data) {
    return diskDir(dirName(newN), true).then(function (d) { return d.getFileHandle(baseName(newN), { create: true }); })
      .then(function (fh) { return fh.createWritable(); })
      .then(function (w) { return w.write(data).then(function () { return w.close(); }); });
  }).then(function () {
    if (!blob && f.content === content) f.saved = content;
    return diskRemove(oldN);
  }, function (e) { toast('Could not move ' + baseName(oldN) + ': ' + (e && e.message || e), 4000); return false; });
}
function diskRenameFile(oldN, newN) {
  if (FS.fh[oldN]) { FS.fh[newN] = FS.fh[oldN]; delete FS.fh[oldN]; toast('Renamed here only. The original file keeps its name on disk.', 3500); return; }
  var f = byName(newN); if (!FS.root || !f) return;
  noteDirs(newN);
  diskMove(oldN, newN, f).then(function () { renderTabs(); renderTree(); });
}
function diskRenameMany(moves, oldDir, newDir) {
  if (!FS.root) return;
  var chain = Promise.resolve(), olds = {}, pre = oldDir + '/';
  olds[oldDir] = 1;
  FS.dirs = FS.dirs.map(function (d) { if (d === oldDir || d.indexOf(pre) === 0) { olds[d] = 1; return newDir + d.slice(oldDir.length); } return d; });
  noteDirs(newDir + '/x');
  Object.keys(olds).forEach(function (od) {
    var nd = newDir + od.slice(oldDir.length);
    chain = chain.then(function () { return diskDir(nd, true).catch(function () {}); });
  });
  moves.forEach(function (m) {
    var d = dirName(m[0]);
    while (d && (d === oldDir || d.indexOf(pre) === 0)) { olds[d] = 1; d = dirName(d); }
    chain = chain.then(function () { return diskMove(m[0], m[1], m[2]); });
  });
  chain.then(function () { return diskRemoveEmptyDirs(Object.keys(olds)); }).then(function () { renderTabs(); renderTree(); });
}
function saveAll(quiet) {
  var dirty = S.files.filter(function (f) { return f.content !== f.saved; });
  if (!dirty.length) { if (!quiet) toast('Nothing to save'); return Promise.resolve(); }
  var fails = 0;
  dirty.forEach(prepareForSave);
  return Promise.all(dirty.map(function (f) {
    var content = f.content;
    return diskWrite(f.name, content).then(function (ok) { if (!ok) fails++; else if (f.content === content) f.saved = content; });
  })).then(function () {
    persistNow(); renderTabs(); renderTree();
    if (!quiet && !fails) toast(ghRoot() ? 'Saved here. File > Commit & Push sends it to GitHub (' + ghCount() + ' pending)' : FS.root || Object.keys(FS.fh).length ? 'Saved to disk' : 'Saved', ghRoot() ? 3500 : undefined);
  });
}
function maybeAutosave() {
  if (S.settings.autosave !== 'afterDelay') return;
  clearTimeout(autosaveTimer);
  autosaveTimer = setTimeout(function () { saveAll(true); }, S.settings.autosaveDelay);
}

/* ---------- GitHub: open a repository, edit, commit and push ---------- */
/* A GitHub repository is presented to the folder code as a virtual folder (the same handle shape the File System
   Access API gives). Reads come from GitHub, writes are staged in memory until Commit & Push. */
function ghErr(name, msg) { var e = new Error(msg || name); e.name = name; return e; }
function ghMsg(s, m) {
  if (s === 401) return 'GitHub rejected the token (401). Check it is correct and has not expired.';
  if (s === 403) return /rate limit/i.test(m || '') ? 'GitHub rate limit reached. Add a token, or try again later.' : 'GitHub refused the request (403): ' + (m || 'no permission');
  if (s === 404) return 'Not found (404). Check the repository and branch names. Private repositories need a token.';
  if (s === 422) return 'GitHub could not apply the change (422): ' + (m || '');
  return 'GitHub error ' + s + (m ? ': ' + m : '');
}
async function ghFetch(R, path, o) {
  o = o || {};
  var h = { 'Accept': 'application/vnd.github+json' };
  if (R.token) h.Authorization = 'Bearer ' + R.token;
  if (o.body) h['Content-Type'] = 'application/json';
  Object.assign(h, o.headers || {});
  var res;
  try { res = await fetch('https://api.github.com' + path, { method: o.method || 'GET', headers: h, body: o.body ? JSON.stringify(o.body) : undefined }); }
  catch (e) { throw new Error('Could not reach GitHub. Check your connection.'); }
  if (!res.ok) {
    var m = ''; try { m = (await res.json()).message; } catch (e) {}
    var er = new Error(ghMsg(res.status, m)); er.status = res.status; throw er;
  }
  return res;
}
function ghRepoPath(R) { return '/repos/' + R.owner + '/' + R.repo; }
async function ghFetchTree(R) {
  var ref = await (await ghFetch(R, ghRepoPath(R) + '/git/ref/heads/' + R.branch.split('/').map(encodeURIComponent).join('/'))).json();
  var sha = ref.object.sha;
  var tree = await (await ghFetch(R, ghRepoPath(R) + '/git/trees/' + sha + '?recursive=1')).json();
  var base = new Map();
  (tree.tree || []).forEach(function (t) { if (t.type === 'blob') base.set(t.path, { sha: t.sha, size: t.size || 0, mode: t.mode || '100644' }); });
  R.base = base; R.commit = sha; R.idx = null; R.truncated = !!tree.truncated;
}
function ghIndex(R) {
  if (R.idx) return R.idx;
  var idx = new Map(); idx.set('', new Map());
  function dirChain(p, last) {
    var parts = p.split('/'), d = '', n = last ? parts.length - 1 : parts.length;
    for (var i = 0; i < n; i++) {
      var nd = d ? d + '/' + parts[i] : parts[i];
      idx.get(d).set(parts[i], 'dir');
      if (!idx.has(nd)) idx.set(nd, new Map());
      d = nd;
    }
    return d;
  }
  function addFile(p) { var d = dirChain(p, true); idx.get(d).set(p.split('/').pop(), 'file'); }
  R.base.forEach(function (v, p) { var s = R.staged.get(p); if (!(s && s.del)) addFile(p); });
  R.staged.forEach(function (s, p) { if (!s.del) addFile(p); });
  R.extra.forEach(function (d) { dirChain(d, false); });
  R.idx = idx; return idx;
}
function ghBlob(R, path, b) {
  if (R.cache.has(b.sha)) return Promise.resolve(R.cache.get(b.sha));
  var pub = R.token ? Promise.reject() : fetch('https://raw.githubusercontent.com/' + R.owner + '/' + R.repo + '/' + R.commit + '/' + path.split('/').map(encodeURIComponent).join('/'))
    .then(function (r) { if (!r.ok) throw 0; return r.blob(); });
  return pub.catch(function () {
    return ghFetch(R, ghRepoPath(R) + '/git/blobs/' + b.sha, { headers: { Accept: 'application/vnd.github.raw+json' } }).then(function (r) { return r.blob(); });
  }).then(function (blob) { R.cache.set(b.sha, blob); return blob; });
}
function GHDir(R, path) { this.R = R; this.path = path; this.kind = 'directory'; this.name = path ? path.split('/').pop() : R.name; }
GHDir.prototype._join = function (n) { return this.path ? this.path + '/' + n : n; };
GHDir.prototype.entries = async function* () {
  var m = ghIndex(this.R).get(this.path);
  if (!m) return;
  var list = Array.from(m.entries()), self = this;
  for (var i = 0; i < list.length; i++) yield [list[i][0], list[i][1] === 'dir' ? new GHDir(self.R, self._join(list[i][0])) : new GHFile(self.R, self._join(list[i][0]))];
};
GHDir.prototype.getDirectoryHandle = async function (n, o) {
  var p = this._join(n), R = this.R;
  if (ghIndex(R).has(p)) return new GHDir(R, p);
  if (o && o.create) { R.extra.add(p); R.idx = null; return new GHDir(R, p); }
  throw ghErr('NotFoundError');
};
GHDir.prototype.getFileHandle = async function (n, o) {
  var p = this._join(n), R = this.R, m = ghIndex(R).get(this.path);
  if (m && m.get(n) === 'file') return new GHFile(R, p);
  if (o && o.create) return new GHFile(R, p);
  throw ghErr('NotFoundError');
};
GHDir.prototype.removeEntry = async function (n) {
  var p = this._join(n), R = this.R, m = ghIndex(R).get(this.path);
  if (!m || !m.has(n)) throw ghErr('NotFoundError');
  function drop(path) { if (R.base.has(path)) R.staged.set(path, { del: true }); else R.staged.delete(path); }
  if (m.get(n) === 'file') drop(p);
  else {
    var pre = p + '/';
    R.base.forEach(function (v, k) { if (k.indexOf(pre) === 0) drop(k); });
    Array.from(R.staged.keys()).forEach(function (k) { if (k.indexOf(pre) === 0 && !(R.staged.get(k) || {}).del) drop(k); });
    Array.from(R.extra).forEach(function (d) { if (d === p || d.indexOf(pre) === 0) R.extra.delete(d); });
  }
  R.idx = null;
};
function GHFile(R, path) { this.R = R; this.path = path; this.kind = 'file'; this.name = path.split('/').pop(); }
GHFile.prototype.getFile = async function () {
  var R = this.R, s = R.staged.get(this.path), self = this;
  if (s && !s.del) return new File([s.data], this.name);
  var b = R.base.get(this.path);
  if (!b) throw ghErr('NotFoundError');
  if (b.size > 1048576 && looksText(this.name)) return { name: this.name, size: b.size, type: '', text: function () { return ghBlob(R, self.path, b).then(function (x) { return x.text(); }); } };
  var blob = await ghBlob(R, this.path, b);
  return new File([blob], this.name);
};
GHFile.prototype.createWritable = async function () {
  var R = this.R, path = this.path, parts = [];
  return {
    write: function (d) { parts.push(d); return Promise.resolve(); },
    close: function () {
      R.staged.set(path, { data: new Blob(parts) }); R.idx = null;
      var d = path.split('/'); d.pop(); d = d.join('/');
      while (d) { R.extra.delete(d); d = d.split('/').slice(0, -1).join('/'); }
      ghUi(); return Promise.resolve();
    }
  };
};
function ghRoot() { return FS.root && FS.root.gh ? FS.root.R : null; }
function ghCount() { var R = ghRoot(); return R ? R.staged.size : 0; }
function ghUi() {
  var b = $('#btnPush'); if (!b) return;
  var R = ghRoot(), n = ghCount();
  b.hidden = !R; b.title = 'Commit & Push to GitHub' + (n ? ' (' + n + ' changed)' : '');
  b.classList.toggle('has', n > 0);
  b.firstElementChild.setAttribute('data-n', n || '');
}
function ghSaved() { try { return JSON.parse(localStorage.getItem('codecraft.gh') || '{}'); } catch (e) { return {}; } }
function ghParse(s) {
  s = (s || '').trim(); var m, branch = '';
  if ((m = s.match(/github\.com[\/:]([^\/\s]+)\/([^\/\s#?]+?)(?:\.git)?(?:\/tree\/([^#?\s]+?))?\/?(?:[#?].*)?$/i))) return { owner: m[1], repo: m[2], branch: m[3] || '' };
  if ((m = s.match(/^([\w.-]+)\/([\w.-]+?)(?:\.git)?$/))) return { owner: m[1], repo: m[2], branch: branch };
  return null;
}
function ghModal(title, body, okLabel, onOk) {
  var ov = document.createElement('div'); ov.className = 'ghov';
  ov.innerHTML = '<form class="ghdlg" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><h3>' + esc(title) + '</h3>' + body +
    '<div class="gherr" hidden></div><div class="ghbtns"><button type="button" class="wbtn alt" data-x="cancel">Cancel</button><button type="submit" class="wbtn" data-x="ok">' + esc(okLabel) + '</button></div></form>';
  document.body.appendChild(ov);
  var form = ov.firstChild, err = $('.gherr', ov), ok = $('[data-x=ok]', ov), busy = false;
  function close() { ov.remove(); }
  ov.addEventListener('mousedown', function (e) { if (e.target === ov && !busy) close(); });
  $('[data-x=cancel]', ov).addEventListener('click', function () { if (!busy) close(); });
  ov.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !busy) { e.stopPropagation(); close(); } });
  form.addEventListener('submit', async function (e) {
    e.preventDefault(); if (busy) return;
    busy = true; ok.disabled = true; err.hidden = true;
    try { var r = await onOk(form, function (t) { ok.textContent = t; }); if (r !== false) { close(); return; } }
    catch (x) { err.textContent = x && x.message || String(x); err.hidden = false; }
    busy = false; ok.disabled = false; ok.textContent = okLabel;
  });
  var first = $('input', ov); if (first) first.focus();
  return ov;
}
function ghOpenDialog() {
  var sv = ghSaved();
  ghModal('Open from GitHub',
    '<label>Repository<input class="field" name="repo" placeholder="owner/repo or https://github.com/owner/repo" value="' + esc(sv.repo || '') + '" autocomplete="off" spellcheck="false"></label>' +
    '<label>Branch <span class="mut">(optional, default branch if empty)</span><input class="field" name="branch" autocomplete="off" spellcheck="false"></label>' +
    '<label>Personal access token <span class="mut">(optional for public repositories, needed to push)</span><input class="field" name="token" type="password" value="' + esc(sv.token || '') + '" autocomplete="off"></label>' +
    '<label class="chk"><input type="checkbox" name="remember"' + (sv.token ? ' checked' : '') + '> Remember token in this browser</label>' +
    '<p class="mut">The token needs Contents: read and write (fine-grained) or the repo scope (classic).</p>',
    'Open', async function (form, say) {
      var spec = ghParse(form.repo.value);
      if (!spec) throw new Error('Enter the repository as owner/repo or paste its GitHub address.');
      var old = ghRoot();
      if (old && old.staged.size && !confirm('You have ' + old.staged.size + ' uncommitted GitHub change(s). Opening another repository discards them. Continue?')) return false;
      var R = { gh: true, owner: spec.owner, repo: spec.repo, name: spec.owner + '/' + spec.repo, branch: form.branch.value.trim() || spec.branch,
        token: form.token.value.trim(), base: new Map(), staged: new Map(), extra: new Set(), idx: null, cache: new Map(), commit: '' };
      say('Opening...');
      var info = await (await ghFetch(R, ghRepoPath(R))).json();
      R.name = info.full_name || R.name; R.branch = R.branch || info.default_branch || 'main';
      await ghFetchTree(R);
      try { localStorage.setItem('codecraft.gh', JSON.stringify({ repo: R.name, token: form.remember.checked ? R.token : '' })); } catch (e) {}
      var root = new GHDir(R, ''); root.gh = true; root.R = R; root.name = R.name;
      var st = { n: 0, files: [], dirs: [], skipped: 0, ignored: 0, capped: false, root: R.name };
      await walkDir(root, '', st);
      snapshotProject();
      S.files = st.files; S.projName = R.name; FS.root = root; FS.fh = {}; FS.dirs = st.dirs.slice();
      S.open = []; S.active = null; S.selDir = ''; S.collapsed = {};
      st.dirs.forEach(function (d) { S.collapsed[d] = true; });
      renderTabs(); renderTree(); loadEditor(); doSearch();
      var first = ['README.md', 'index.html'].filter(byName)[0]; if (first) openFile(first);
      toast('Opened ' + R.name + ' (' + R.branch + '): ' + st.files.length + ' files. Ctrl+S stages changes; File > Commit & Push sends them.' + (R.truncated ? ' GitHub truncated this very large tree.' : ''), 6000);
    });
}
function blobB64(blob) {
  return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(String(r.result).split(',')[1] || ''); }; r.onerror = rej; r.readAsDataURL(blob); });
}
async function ghPush(R, message, say) {
  var rp = ghRepoPath(R), ref = await (await ghFetch(R, rp + '/git/ref/heads/' + R.branch.split('/').map(encodeURIComponent).join('/'))).json();
  if (ref.object.sha !== R.commit) throw new Error('The branch has new commits on GitHub. Use Refresh Explorer (your staged changes are kept), then commit again.');
  var commit = await (await ghFetch(R, rp + '/git/commits/' + R.commit)).json();
  var entries = [], todo = [], done = new Map();
  R.staged.forEach(function (s, p) { if (s.del) entries.push({ path: p, mode: '100644', type: 'blob', sha: null }); else todo.push(p); });
  for (var i = 0; i < todo.length; i += 4) {
    say('Uploading ' + Math.min(i + 4, todo.length) + '/' + todo.length + '...');
    await Promise.all(todo.slice(i, i + 4).map(async function (p) {
      var data = R.staged.get(p).data, b = await (await ghFetch(R, rp + '/git/blobs', { method: 'POST', body: { content: await blobB64(data), encoding: 'base64' } })).json();
      var old = R.base.get(p); done.set(p, b.sha);
      entries.push({ path: p, mode: old ? old.mode : '100644', type: 'blob', sha: b.sha });
    }));
  }
  say('Committing...');
  var tree = await (await ghFetch(R, rp + '/git/trees', { method: 'POST', body: { base_tree: commit.tree.sha, tree: entries } })).json();
  var nc = await (await ghFetch(R, rp + '/git/commits', { method: 'POST', body: { message: message, tree: tree.sha, parents: [R.commit] } })).json();
  try { await ghFetch(R, rp + '/git/refs/heads/' + R.branch.split('/').map(encodeURIComponent).join('/'), { method: 'PATCH', body: { sha: nc.sha } }); }
  catch (e) { if (e.status === 422) throw new Error('GitHub refused the push because the branch moved. Use Refresh Explorer, then commit again.'); throw e; }
  R.staged.forEach(function (s, p) {
    if (s.del) R.base.delete(p);
    else { var old = R.base.get(p); R.base.set(p, { sha: done.get(p), size: s.data.size, mode: old ? old.mode : '100644' }); R.cache.set(done.get(p), s.data); }
  });
  var n = R.staged.size; R.staged.clear(); R.idx = null; R.commit = nc.sha;
  return { n: n, sha: nc.sha };
}
async function ghCommitDialog() {
  var R = ghRoot();
  if (!R) { toast('Open a repository from GitHub first (File > Open from GitHub...)'); return; }
  await saveAll(true);
  if (!R.staged.size) { toast('No changes to commit'); return; }
  var rows = []; R.staged.forEach(function (s, p) { rows.push([s.del ? 'D' : R.base.has(p) ? 'M' : 'A', p]); });
  rows.sort(function (a, b) { return a[1] < b[1] ? -1 : 1; });
  var list = rows.slice(0, 60).map(function (r) { return '<div class="ghf ' + r[0] + '"><b>' + r[0] + '</b>' + esc(r[1]) + '</div>'; }).join('') + (rows.length > 60 ? '<div class="ghf mut">and ' + (rows.length - 60) + ' more</div>' : '');
  ghModal('Commit & Push to ' + R.name + ' (' + R.branch + ')',
    '<div class="ghlist">' + list + '</div>' +
    '<label>Commit message<input class="field" name="msg" value="Update ' + (rows.length === 1 ? esc(baseName(rows[0][1])) : rows.length + ' files') + '" autocomplete="off"></label>' +
    '<label>Personal access token<input class="field" name="token" type="password" value="' + esc(R.token || '') + '" autocomplete="off"></label>' +
    '<label class="chk"><input type="checkbox" name="remember"' + (ghSaved().token ? ' checked' : '') + '> Remember token in this browser</label>',
    'Commit & Push', async function (form, say) {
      var msg = form.msg.value.trim(), tok = form.token.value.trim();
      if (!msg) throw new Error('Enter a commit message.');
      if (!tok) throw new Error('A token is required to push.');
      R.token = tok;
      try { localStorage.setItem('codecraft.gh', JSON.stringify({ repo: R.name, token: form.remember.checked ? tok : '' })); } catch (e) {}
      var r = await ghPush(R, msg, say);
      ghUi(); renderTree();
      toast('Pushed ' + r.n + ' change' + (r.n === 1 ? '' : 's') + ' to ' + R.name + ' (' + R.branch + ') as ' + r.sha.slice(0, 7), 5000);
    });
}
$('#btnPush').addEventListener('click', ghCommitDialog);
window.addEventListener('beforeunload', function (e) { if (ghCount()) { e.preventDefault(); e.returnValue = ''; } });

/* ---------- Explorer: upload files and folders ---------- */
var UP_MAX = 26214400;
async function uploadItems(items) {
  if (!items.length) return;
  var base = S.selDir ? S.selDir + '/' : '', added = 0, skipped = 0, last = null, fails = 0;
  if (!S.files.length && !FS.root && items[0].rel.indexOf('/') > 0 && !S.projName) S.projName = items[0].rel.split('/')[0];
  toast('Uploading ' + items.length + (items.length === 1 ? ' file' : ' files') + '...', 2500);
  for (var i = 0; i < items.length; i++) {
    var file = items[i].file, rel = items[i].rel || file.name;
    if (/(^|\/)(node_modules|\.git)\//.test(rel) || rel.split('/').length > 12 || file.size > UP_MAX) { skipped++; continue; }
    var name = uniqueName(normPath(base + rel)), media = IMG_RE.test(name) || FONT_RE.test(name), text = false, content = '';
    if (!media && looksText(name) && file.size <= 1048576) {
      content = await file.text();
      text = content.slice(0, 8000).indexOf('\u0000') < 0;
    }
    if (!text && !media && !FS.root) { skipped++; continue; }
    var f = text ? { name: name, content: content, saved: FS.root ? '' : content }
      : { name: name, content: '', saved: '', bin: file.type || (media ? (FONT_RE.test(name) ? 'font/' : 'image/') + ext(name) : 'application/octet-stream') };
    S.files.push(f);
    if (media) { IMG[name] = file; if (!FS.root) idbPut(name, file); }
    if (FS.root) {
      var ok = await diskWrite(name, text ? content : file);
      if (!ok) { fails++; S.files.pop(); continue; }
      if (text) f.saved = content;
    }
    if (!last && text) last = name;
    added++;
  }
  var d = dirName(base + 'x');
  while (d) { delete S.collapsed[d]; d = dirName(d); }
  renderTabs(); renderTree(); doSearch(); persistSoon();
  if (last) openFile(last);
  toast((added ? 'Uploaded ' + added + (added === 1 ? ' file' : ' files') + (ghRoot() ? '. Commit & Push sends them to GitHub' : '') : 'Nothing uploaded') +
    (skipped ? ', skipped ' + skipped + ' (too large (25 MB max), in node_modules/.git' + (FS.root ? '' : ', or not text/image/font without a real folder open') + ')' : '') + (fails ? ', ' + fails + ' failed' : ''), 4500);
}
function inputItems(list) {
  return Array.prototype.map.call(list, function (f) { return { file: f, rel: f.webkitRelativePath || f.name }; });
}
async function dropItems(dt) {
  var out = [], ents = [];
  Array.prototype.forEach.call(dt.items || [], function (it) { var e = it.webkitGetAsEntry && it.webkitGetAsEntry(); if (e) ents.push(e); });
  if (!ents.length) return inputItems(dt.files || []);
  async function walk(e, pre) {
    if (out.length > 5000) return;
    if (e.isFile) { var f = await new Promise(function (r, j) { e.file(r, j); }); out.push({ file: f, rel: pre + e.name }); return; }
    var rd = e.createReader(), all = [];
    while (true) { var b = await new Promise(function (r, j) { rd.readEntries(r, j); }); if (!b.length) break; all = all.concat(Array.prototype.slice.call(b)); }
    for (var i = 0; i < all.length; i++) await walk(all[i], pre + e.name + '/');
  }
  for (var i = 0; i < ents.length; i++) await walk(ents[i], '');
  return out;
}
var upMenu = null;
function closeUpMenu() { if (upMenu) { upMenu.remove(); upMenu = null; } }
$('#btnUpload').addEventListener('click', function (e) {
  e.stopPropagation();
  if (upMenu) { closeUpMenu(); return; }
  var r = this.getBoundingClientRect(); upMenu = document.createElement('div'); upMenu.className = 'upmenu';
  upMenu.style.left = Math.max(4, r.right - 170) + 'px'; upMenu.style.top = r.bottom + 4 + 'px';
  upMenu.innerHTML = '<button data-u="f">Upload Files...</button><button data-u="d">Upload Folder...</button>';
  upMenu.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    closeUpMenu(); $(b.dataset.u === 'f' ? '#upFiles' : '#upDir').click();
  });
  document.body.appendChild(upMenu);
});
document.addEventListener('click', closeUpMenu);
$('#upFiles').addEventListener('change', function (e) { uploadItems(inputItems(e.target.files)); e.target.value = ''; });
$('#upDir').addEventListener('change', function (e) { uploadItems(inputItems(e.target.files)); e.target.value = ''; });
var sidebarEl = $('#sidebar'), dragDepth = 0;
function isFileDrag(e) { return e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0; }
sidebarEl.addEventListener('dragenter', function (e) { if (isFileDrag(e)) { dragDepth++; sidebarEl.classList.add('dropping'); } });
sidebarEl.addEventListener('dragleave', function (e) { if (isFileDrag(e) && --dragDepth <= 0) { dragDepth = 0; sidebarEl.classList.remove('dropping'); } });
sidebarEl.addEventListener('dragover', function (e) { if (isFileDrag(e)) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; } });
sidebarEl.addEventListener('drop', async function (e) {
  if (!isFileDrag(e)) return;
  e.preventDefault(); dragDepth = 0; sidebarEl.classList.remove('dropping');
  var row = e.target.closest && e.target.closest('.row.dir'); if (row) S.selDir = row.dataset.dir;
  uploadItems(await dropItems(e.dataTransfer));
});

/* ---------- File menu ---------- */
var fileMenu = $('#fileMenu'), btnFile = $('#btnFile'), menuRuns = {}, armedClose = false, autosaveTimer;
function uniqueName(base) {
  if (!byName(base)) return base;
  var dot = base.lastIndexOf('.'), stem = dot > 0 ? base.slice(0, dot) : base, e = dot > 0 ? base.slice(dot) : '';
  for (var i = 1; i < 1000; i++) { var n = stem + '-' + i + e; if (!byName(n)) return n; }
  return base;
}
function noteRecent(n) {
  S.recent = (S.recent || []).filter(function (x) { return x !== n; });
  S.recent.unshift(n);
  S.recent = S.recent.slice(0, 8);
}
function newTextFile() {
  var n = 1;
  while (byName('Untitled-' + n + '.txt')) n++;
  var name = 'Untitled-' + n + '.txt';
  S.files.push({ name: name, content: '', saved: '' });
  openFile(name); persistSoon();
}
function importFiles(list) {
  var files = Array.prototype.slice.call(list), added = 0, skipped = 0, pending = files.length, last = null;
  if (!pending) return;
  if (!S.files.length && files[0].webkitRelativePath) S.projName = files[0].webkitRelativePath.split('/')[0];
  function done() {
    if (last) openFile(last);
    renderTree(); doSearch(); persistSoon(); 
    toast((added ? 'Added ' + added + (added === 1 ? ' file' : ' files') : 'No files added') + (skipped ? ', skipped ' + skipped + ' (not text, image or font, too large or in node_modules)' : ''));
  }
  files.forEach(function (file) {
    var rel = file.webkitRelativePath || '', depth = rel ? rel.split('/').length : 1;
    var skipPath = depth > 8 || /(^|\/)(node_modules|\.git)\//.test(rel);
    if (!skipPath && (IMG_RE.test(file.name) || FONT_RE.test(file.name)) && file.size <= 5242880) {
      var nm = uniqueName((rel && rel.split('/').slice(1).join('/')) || file.name);
      S.files.push({ name: nm, content: '', saved: '', bin: file.type || (FONT_RE.test(file.name) ? 'font/' : 'image/') + ext(file.name) });
      IMG[nm] = file; idbPut(nm, file);
      if (!last) last = nm;
      added++; if (!--pending) done(); return;
    }
    var okType = file.size <= 1048576 && (/^text\//.test(file.type) || /\.(html?|xhtml|css|js|mjs|jquery|json|md|markdown|txt|svg|xml|xsl|xslt|rss|php|phtml|inc|sql|liquid|csv|ts|tsx|jsx|ya?ml)$/i.test(file.name));
    if (!okType || depth > 8 || /(^|\/)(node_modules|\.git)\//.test(rel)) { skipped++; if (!--pending) done(); return; }
    var r = new FileReader();
    r.onload = function () {
      var name = uniqueName((rel && rel.split('/').slice(1).join('/')) || file.name), text = String(r.result);
      S.files.push({ name: name, content: text, saved: text });
      if (!last) last = name;
      added++; if (!--pending) done();
    };
    r.onerror = function () { skipped++; if (!--pending) done(); };
    r.readAsText(file);
  });
}
function saveAs() {
  var f = act();
  if (!f) { toast('No file is open'); return; }
  if (f.bin) { toast('Images cannot be copied with Save As'); return; }
  showSide('explorer'); editing = { mode: 'saveas', name: f.name }; renderTree();
}
function closeFolder() {
  if (!S.files.length && !FS.dirs.length) { toast('The project is already empty'); return; }
  if (!armedClose) {
    armedClose = true; toast('Choose Close Folder again to remove all files');
    setTimeout(function () { armedClose = false; }, 4000); return;
  }
  if (ghCount() && !confirm('You have ' + ghCount() + ' uncommitted GitHub change(s). Close the folder and discard them?')) { armedClose = false; return; }
  armedClose = false; snapshotProject(); S.files = []; S.open = []; S.active = null; S.recent = []; S.projName = ''; FS.root = null; FS.fh = {}; FS.dirs = []; updateDisk(); ghUi();
  renderTabs(); renderTree(); loadEditor(); doSearch(); persistSoon(); 
}
function copyText(text, msg) {
  try {
    navigator.clipboard.writeText(text).then(function () { toast(msg); }, function () { toast('Copying is blocked in this view'); });
  } catch (e) { toast('Copying is blocked in this view'); }
}
function recentItems() {
  var out = [], r = (S.recent || []).filter(function (n) { return byName(n); });
  S.recentFolders.forEach(function (f, i) { out.push({ label: f.name, run: function () { openRecentFolder(i); } }); });
  if (out.length && r.length) out.push({ sep: 1 });
  r.forEach(function (n) { out.push({ label: n, run: function () { openFile(n); } }); });
  if (!out.length) return [{ label: 'No Recent Files', disabled: true }];
  return out.concat([{ sep: 1 }, { label: 'Clear Recently Opened', run: function () { S.recent = []; S.recentFolders = []; persistSoon(); } }]);
}
function menuModel() {
  var f = act(), dirty = S.files.some(function (x) { return x.content !== x.saved; });
  return [
    { label: 'New Text File', key: 'Alt+N', run: newTextFile },
    { label: 'New File...', key: 'Ctrl+Alt+N', run: startNew },
    { sep: 1 },
    { label: 'Open File...', key: 'Ctrl+O', run: function () { openFileDialog(); } },
    { label: 'Open Folder...', run: function () { openFolderDialog(); } },
    { label: 'Open from GitHub...', run: ghOpenDialog },
    { label: 'Upload Files...', run: function () { $('#upFiles').click(); } },
    { label: 'Upload Folder...', run: function () { $('#upDir').click(); } },
    { label: 'Commit & Push to GitHub...' + (ghCount() ? ' (' + ghCount() + ')' : ''), disabled: !ghRoot(), run: ghCommitDialog },
    { label: 'Open Recent', sub: recentItems() },
    { sep: 1 },
    { label: 'Save', key: 'Ctrl+S', run: function () { saveAll(); } },
    { label: 'Save As...', key: 'Ctrl+Shift+S', disabled: !f, run: saveAs },
    { label: 'Save All', key: 'Ctrl+Alt+S', disabled: !dirty, run: function () { saveAll(); } },
    { sep: 1 },
    { label: 'Auto Save', check: S.settings.autosave !== 'off', run: toggleAutosave },
    { label: 'Preferences', sub: [
      { label: 'Settings', key: 'Ctrl+,', run: openSettings },
      { sep: 1 },
      { label: 'Color Theme: Dark', run: function () { setTheme('dark'); } },
      { label: 'Color Theme: Light', run: function () { setTheme('light'); } },
      { label: 'Color Theme: Match System', run: function () { setTheme('auto'); } },
      { sep: 1 },
      { label: 'Increase Font Size', run: function () { S.settings.fontSize++; applyFont(); persistSoon(); } },
      { label: 'Decrease Font Size', run: function () { S.settings.fontSize--; applyFont(); persistSoon(); } }
    ] },
    { sep: 1 },
    { label: 'Close Editor', key: 'Alt+W', disabled: !f, run: function () { closeTab(S.active); } },
    { label: 'Close Folder', run: closeFolder }
  ];
}
function menuHtml(items, path) {
  return items.map(function (it, i) {
    if (it.sep) return '<div class="msep" role="separator"></div>';
    var id = path + i;
    if (it.sub) {
      return '<div class="sw"><button class="mi" role="menuitem" aria-haspopup="menu" data-sub="1">' + esc(it.label) + '<span class="arr">&rsaquo;</span></button><div class="submenu" role="menu">' + menuHtml(it.sub, id + '.') + '</div></div>';
    }
    menuRuns[id] = it.run;
    return '<button class="mi" role="menuitem" data-id="' + id + '"' + (it.disabled ? ' disabled' : '') + '>' +
      (it.check !== undefined ? '<span class="ck">' + (it.check ? '✓' : '') + '</span>' : '') +
      esc(it.label) + (it.key ? '<span class="k">' + esc(it.key) + '</span>' : '') + '</button>';
  }).join('');
}
function openMenu() {
  closeMenu(); menuRuns = {};
  fileMenu.innerHTML = menuHtml(menuModel(), 'm');
  fileMenu.hidden = false; btnFile.setAttribute('aria-expanded', 'true');
}
function closeMenu() {
  fileMenu.hidden = true; btnFile.setAttribute('aria-expanded', 'false');
  xMenus.forEach(function (m) { m.el.hidden = true; m.btn.setAttribute('aria-expanded', 'false'); });
}
function anyMenuOpen() { return !fileMenu.hidden || xMenus.some(function (m) { return !m.el.hidden; }); }
function selModel() {
  var on = hasEditor();
  return [
    { label: 'Select All', key: 'Ctrl+A', disabled: !on, run: selAll },
    { sep: 1 },
    { label: 'Expand Selection', key: 'Alt+Shift+Right', disabled: !on, run: function () { ta.focus(); expandSel(); } },
    { label: 'Shrink Selection', key: 'Alt+Shift+Left', disabled: !on, run: function () { ta.focus(); shrinkSel(); } },
    { label: 'Expand Selection to Line', key: 'Ctrl+L', disabled: !on, run: function () { ta.focus(); selLine(); } },
    { label: 'Expand Selection to Line Upward', key: 'Alt+L', disabled: !on, run: function () { ta.focus(); selLineUp(); } },
    { label: 'Expand Selection to Word', disabled: !on, run: function () { ta.focus(); selWord(); } },
    { sep: 1 },
    { label: 'Copy Line Up', key: 'Ctrl+Shift+Alt+Up', disabled: !on, run: function () { mx('editor.action.copyLinesUpAction'); } },
    { label: 'Copy Line Down', key: 'Ctrl+Shift+Alt+Down', disabled: !on, run: function () { mx('editor.action.copyLinesDownAction'); } },
    { label: 'Move Line Up', key: 'Alt+Up', disabled: !on, run: function () { mx('editor.action.moveLinesUpAction'); } },
    { label: 'Move Line Down', key: 'Alt+Down', disabled: !on, run: function () { mx('editor.action.moveLinesDownAction'); } },
    { label: 'Duplicate Selection', key: '', disabled: !on, run: function () { mx('editor.action.duplicateSelection'); } },
    { sep: 1 },
    { label: 'Add Cursor Above', key: 'Ctrl+Alt+Up', disabled: !on, run: function () { mx('editor.action.insertCursorAbove'); } },
    { label: 'Add Cursor Below', key: 'Ctrl+Alt+Down', disabled: !on, run: function () { mx('editor.action.insertCursorBelow'); } },
    { label: 'Add Cursors to Line Ends', key: 'Shift+Alt+I', disabled: !on, run: function () { mx('editor.action.insertCursorAtEndOfEachLineSelected'); } },
    { label: 'Add Next Occurrence', key: 'Ctrl+D', disabled: !on, run: function () { mx('editor.action.addSelectionToNextFindMatch'); } },
    { label: 'Add Previous Occurrence', key: 'Ctrl+Shift+D', disabled: !on, run: function () { mx('editor.action.addSelectionToPreviousFindMatch'); } },
    { label: 'Select All Occurrences', key: 'Ctrl+Shift+L', disabled: !on, run: function () { mx('editor.action.selectHighlights'); } },
    { sep: 1 },
    { label: S.settings.cursorMod === 'alt' ? 'Switch to Ctrl+Click for Multi-Cursor' : 'Switch to Alt+Click for Multi-Cursor', disabled: !on, run: function () { setSetting('cursorMod', S.settings.cursorMod === 'alt' ? 'ctrlCmd' : 'alt'); toast(S.settings.cursorMod !== 'alt' ? 'Ctrl+Click adds cursors; Alt+Click follows links' : 'Alt+Click adds cursors; Ctrl+Click follows links'); } },
    { label: 'Column Selection Mode', check: !!S.settings.columnSel, disabled: !on, run: function () { setSetting('columnSel', !S.settings.columnSel); } }
  ];
}
function viewModel() {
  return [
    { label: 'Command Palette...', key: 'Ctrl+Shift+P', run: function () { openPalette('>'); } },
    { label: 'Search', key: 'Ctrl+Shift+F', run: function () { openSearch(true); } },
    { label: 'Toggle Sidebar', key: 'Ctrl+B', run: toggleSidebar },
    { sep: 1 },
    { label: 'Word Wrap', key: 'Alt+Z', check: !!S.settings.wordWrap, run: toggleWrap }
  ];
}
var xMenus = [
  { btn: $('#btnSel'), el: $('#selMenu'), id: 's', model: selModel },
  { btn: $('#btnView'), el: $('#viewMenu'), id: 'v', model: viewModel }
];
function openX(m) {
  closeMenu();
  m.el.innerHTML = menuHtml(m.model(), m.id);
  m.el.hidden = false; m.btn.setAttribute('aria-expanded', 'true');
}
xMenus.forEach(function (m) {
  m.btn.addEventListener('click', function () { if (m.el.hidden) openX(m); else closeMenu(); });
  m.btn.addEventListener('mouseenter', function () { if (anyMenuOpen() && m.el.hidden) openX(m); });
  m.el.addEventListener('click', function (e) {
    var b = e.target.closest('.mi'); if (!b || b.disabled) return;
    var fn = menuRuns[b.dataset.id]; closeMenu(); if (fn) fn();
  });
});
btnFile.addEventListener('mouseenter', function () { if (anyMenuOpen() && fileMenu.hidden) openMenu(); });
btnFile.addEventListener('click', function () { if (fileMenu.hidden) openMenu(); else closeMenu(); });
fileMenu.addEventListener('click', function (e) {
  var b = e.target.closest('.mi');
  if (!b || b.disabled) return;
  if (b.dataset.sub) {
    var sw = b.parentNode, was = sw.classList.contains('open');
    $$('.sw.open', fileMenu).forEach(function (x) { x.classList.remove('open'); });
    if (!was) sw.classList.add('open');
    return;
  }
  var fn = menuRuns[b.dataset.id];
  closeMenu();
  if (fn) fn();
});
document.addEventListener('mousedown', function (e) { if (!fileMenu.hidden && !e.target.closest('.menubar')) closeMenu(); });
$('#fileIn').addEventListener('change', function (e) { importFiles(e.target.files); e.target.value = ''; });
$('#dirIn').addEventListener('change', function (e) { importFiles(e.target.files); e.target.value = ''; });

/* ---------- Welcome and empty explorer ---------- */
ICON.folder = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>';
ICON.welcome = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--accent)"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/></svg>';
function snapshotProject() {
  if (!S.files.length || FS.root) return;
  var snap = { name: S.projName || 'Untitled Project', files: S.files.filter(function (f) { return !f.bin; }).map(function (f) { return { name: f.name, content: f.content }; }), open: S.open.slice(), active: S.active };
  S.recentFolders = [snap].concat(S.recentFolders.filter(function (r) { return r.name !== snap.name; })).slice(0, 5);
}
function openRecentFolder(i) {
  var r = S.recentFolders[i]; if (!r) return;
  S.recentFolders = S.recentFolders.filter(function (x) { return x !== r; });
  snapshotProject();
  S.files = r.files.map(function (f) { return { name: f.name, content: f.content, saved: f.content }; });
  S.projName = r.name; FS.root = null; FS.fh = {}; FS.dirs = []; updateDisk();
  S.open = (r.open || []).filter(function (n) { return byName(n); });
  S.active = byName(r.active) ? r.active : (S.open[0] || (S.files[0] && S.files[0].name) || null);
  if (S.active && S.open.indexOf(S.active) < 0) S.open.push(S.active);
  renderTabs(); renderTree(); loadEditor(); doSearch(); persistSoon(); 
  toast('Opened ' + r.name);
}
function showWelcome() { S.active = null; renderTabs(); renderTree(); loadEditor(); persistSoon(); }
function renderWelcome() {
  var h = '';
  S.recentFolders.forEach(function (r, i) {
    h += '<button class="wlink" data-w="rfolder" data-i="' + i + '">' + ICON.folder + esc(r.name) + '<span class="path">' + r.files.length + (r.files.length === 1 ? ' file' : ' files') + '</span></button>';
  });
  (S.recent || []).filter(function (n) { return byName(n); }).slice(0, 5).forEach(function (n) {
    h += '<button class="wlink" data-w="rfile" data-n="' + esc(n) + '">' + badge(n) + esc(n) + '</button>';
  });
  $('#wRecent').innerHTML = h || '<span class="wmuted">No recent folders or files yet.</span>';
}
$('#empty').addEventListener('click', function (e) {
  var b = e.target.closest('[data-w]'); if (!b) return;
  var w = b.dataset.w;
  if (w === 'newfile') startNew(); else if (w === 'openfile') openFileDialog(); else if (w === 'openfolder') openFolderDialog(); else if (w === 'opengh') ghOpenDialog();
  else if (w === 'rfolder') openRecentFolder(+b.dataset.i); else if (w === 'rfile') openFile(b.dataset.n);
});
$('#nfOpen').addEventListener('click', function () { openFolderDialog(); });
$('#nfGh').addEventListener('click', ghOpenDialog);
$('#nfRecent').addEventListener('click', function () {
  openMenu();
  $$('.sw', fileMenu).forEach(function (x) { if (x.firstElementChild.textContent.indexOf('Open Recent') === 0) x.classList.add('open'); });
});

/* ---------- Settings page ---------- */
var ui = { settingsOpen: false, showSettings: false };
var SET_CATS = [['editor', 'Text Editor'], ['files', 'Files'], ['workbench', 'Workbench']];
var FONTS = { jetbrains: "'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace", system: "ui-monospace, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace", courier: "'Courier New', Courier, monospace" };
ICON.gear = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" style="color:var(--accent)"><circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>';
function openSettings() { ui.settingsOpen = true; ui.showSettings = true; renderTabs(); loadEditor(); }
function showSettingsView() { ui.showSettings = true; renderTabs(); loadEditor(); }
function closeSettings() { ui.settingsOpen = false; ui.showSettings = false; renderTabs(); loadEditor(); }
function settingDef(id) { return SETTINGS.filter(function (x) { return x.id === id; })[0]; }
function indentUnit() { return S.settings.insertSpaces ? new Array(S.settings.tabSize + 1).join(' ') : '\t'; }
function isExcluded(name) {
  var pats = (S.settings.exclude || '').split(',').map(function (p) { return p.trim().replace(/^\*\*\//, ''); }).filter(Boolean);
  if (!pats.length) return false;
  return pats.some(function (p) { var r = globToRe(p); return r && (r.test(name) || r.test(baseName(name))); });
}
function prepareForSave(f) {
  var t = f.content, st = S.settings;
  if (st.trimTrailing) t = t.replace(/[ \t]+$/gm, '');
  if (st.finalNewline && t && t.charAt(t.length - 1) !== '\n') t += '\n';
  if (t === f.content) return;
  f.content = t;
  if (f.name === S.active && !ui.showSettings) {
    var p = Math.min(ta.selectionStart, t.length);
    setTaReal(t); paint(); ta.setSelectionRange(p, p); updateCaret(false);
  }
}
function toggleAutosave() {
  setSetting('autosave', S.settings.autosave === 'off' ? 'afterDelay' : 'off');
  toast('Auto Save ' + (S.settings.autosave === 'off' ? 'off' : 'on'));
}
function setSetting(id, v) {
  if (!settingDef(id)) return;
  S.settings[id] = v;
  if (id === 'theme') applyTheme();
  else if (['fontSize', 'fontFamily', 'lineHeight', 'tabSize', 'insertSpaces', 'lineNumbers', 'cursorLine', 'wordWrap', 'renderWs', 'cursorMod', 'columnSel'].indexOf(id) >= 0) applyFont();
  else if (id === 'autosave' || id === 'autosaveDelay') { clearTimeout(autosaveTimer); maybeAutosave(); }
  else if (id === 'exclude') { renderTree(); doSearch(); }
  else if (id === 'suggest' && !v) acClose();
  else if (id === 'showOdd') oddSoon(true);
  else if ((id === 'snippets' || id === 'entities') && !v) acClose();
  else if (id === 'problems') probRefresh();
  else if (id === 'scrollBeyond') applyScrollPad();
  else if (id === 'folding') { cmView.updateOptions({ folding: !!v }); if (!v) unfoldAll(); lineCount = 0; if (act()) paint(); }
  persistSoon(); syncSettingsUI();
}
function settingRow(s) {
  var v = S.settings[s.id], idc = 'set-' + s.id, ctl = '';
  if (s.type === 'bool') ctl = '<label class="schk"><input type="checkbox" id="' + idc + '" data-set="' + s.id + '"' + (v ? ' checked' : '') + '><span>' + esc(s.desc) + '</span></label>';
  else if (s.type === 'select') ctl = '<select id="' + idc + '" data-set="' + s.id + '" aria-label="' + esc(s.title) + '">' + s.options.map(function (o) { return '<option value="' + o[0] + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>';
  else if (s.type === 'number') ctl = '<input class="num" type="number" id="' + idc + '" data-set="' + s.id + '" aria-label="' + esc(s.title) + '" min="' + s.min + '" max="' + s.max + '" step="' + s.step + '" value="' + v + '">';
  else ctl = '<input class="txt" type="text" id="' + idc + '" data-set="' + s.id + '" aria-label="' + esc(s.title) + '" value="' + esc(v) + '" placeholder="e.g. **/.DS_Store, *.log" spellcheck="false" autocomplete="off">';
  return '<div class="srow' + (v !== s.def ? ' mod' : '') + '" data-id="' + s.id + '"><div class="stitle"><span class="scat">' + esc(s.grp) + ': </span><b>' + esc(s.title) + '</b><button class="reset" data-reset="' + s.id + '" aria-label="Reset ' + esc(s.title) + '">Reset</button></div>' +
    (s.type === 'bool' ? '' : '<div class="sdesc">' + esc(s.desc) + '</div>') + '<div class="sctl">' + ctl + '</div></div>';
}
function renderSettings() {
  var q = ($('#setQ').value || '').trim().toLowerCase(), html = '', nav = '', total = 0;
  SET_CATS.forEach(function (c) {
    var items = SETTINGS.filter(function (s) { return s.cat === c[0] && (!q || (c[1] + ' ' + s.grp + ' ' + s.title + ' ' + s.desc + ' ' + s.id).toLowerCase().indexOf(q) >= 0); });
    nav += '<button class="snav" data-cat="' + c[0] + '"' + (items.length ? '' : ' disabled') + '>' + esc(c[1]) + '<span class="cnt">' + items.length + '</span></button>';
    if (!items.length) return;
    total += items.length;
    html += '<section class="sset" id="sc-' + c[0] + '"><h2>' + esc(c[1]) + '</h2>' + items.map(settingRow).join('') + '</section>';
  });
  $('#setNav').innerHTML = nav;
  $('#setList').innerHTML = total ? html : '<p class="hint">No settings found.</p>';
}
function syncSettingsUI() {
  $$('#setList [data-set]').forEach(function (el) {
    var v = S.settings[el.dataset.set];
    if (el.type === 'checkbox') el.checked = !!v; else if (document.activeElement !== el) el.value = v;
  });
  $$('#setList .srow').forEach(function (r) { r.classList.toggle('mod', S.settings[r.dataset.id] !== DEFAULTS[r.dataset.id]); });
}
$('#setQ').addEventListener('input', renderSettings);
$('#setNav').addEventListener('click', function (e) {
  var b = e.target.closest('.snav'); if (!b || b.disabled) return;
  var sec = $('#sc-' + b.dataset.cat); if (sec) sec.scrollIntoView({ block: 'start' });
});
$('#setList').addEventListener('input', function (e) {
  var el = e.target, id = el.dataset.set, s = id && settingDef(id); if (!s) return;
  if (s.type === 'number') { var n = parseFloat(el.value); if (isFinite(n) && n >= s.min && n <= s.max) setSetting(id, n); }
  else if (s.type === 'text') setSetting(id, el.value);
});
$('#setList').addEventListener('change', function (e) {
  var el = e.target, id = el.dataset.set, s = id && settingDef(id); if (!s) return;
  if (s.type === 'bool') setSetting(id, el.checked);
  else if (s.type === 'select') setSetting(id, typeof s.def === 'number' ? +el.value : el.value);
  else if (s.type === 'number') {
    var n = parseFloat(el.value); if (!isFinite(n)) n = s.def;
    n = Math.max(s.min, Math.min(s.max, Math.round(n / s.step) * s.step)); n = parseFloat(n.toFixed(2));
    el.value = n; setSetting(id, n);
  }
});
$('#setList').addEventListener('click', function (e) {
  var b = e.target.closest('[data-reset]'); if (!b) return;
  var id = b.dataset.reset; setSetting(id, DEFAULTS[id]);
  var el = $('#set-' + id); if (el) { if (el.type === 'checkbox') el.checked = !!DEFAULTS[id]; else el.value = DEFAULTS[id]; }
});
$('#btnSettings').addEventListener('click', function () { if (ui.showSettings) closeSettings(); else openSettings(); });
ta.addEventListener('blur', function () { if (S.settings.autosave === 'onFocusChange') saveAll(true); });
window.addEventListener('blur', function () { if (S.settings.autosave === 'onFocusChange') saveAll(true); });

/* ---------- Command palette ---------- */
var pal = $('#pal'), palIn = $('#palIn'), palList = $('#palList'), palItems = [], palSel = 0;
var COMMANDS = [
  { label: 'Save All Files', key: 'Ctrl+S', run: function () { saveAll(); } },
  { label: 'New File', key: '', run: startNew },
  { label: 'Rename Active File', key: 'F2', run: function () { startRename(S.active); } },
  { label: 'Close Active Tab', key: '', run: function () { if (S.active) closeTab(S.active); } },
  { label: 'Delete Active File', key: '', run: function () { if (S.active) { startRename(null); showSide('explorer'); confirmDel = S.active; renderTree(); toast('Press the delete button again to confirm'); } } },
  { label: 'Toggle Comment', key: 'Ctrl+/', run: function () { ta.focus(); toggleComment(); } },
  { label: 'Toggle Block Comment', key: 'Ctrl+Shift+A', run: function () { ta.focus(); toggleBlockComment(); } },
  { label: 'Emmet: Expand Abbreviation', key: 'Tab', run: function () { ta.focus(); emmetExpand(false); } },
  { label: 'Insert Character Entity...', key: '', run: openEntPicker },
  { label: 'Change Language Mode', key: '', run: openLangPicker },
  { label: 'Fold', key: 'Ctrl+Shift+[', run: function () { ta.focus(); foldCaret(); } },
  { label: 'Unfold', key: 'Ctrl+Shift+]', run: function () { ta.focus(); unfoldCaret(); } },
  { label: 'Fold All', key: 'Ctrl+K Ctrl+0', run: foldAll },
  { label: 'Unfold All', key: 'Ctrl+K Ctrl+J', run: function () { if (hasEditor()) unfoldAll(); } },
  { label: 'View: Toggle Problems', key: 'Ctrl+Shift+M', run: function () { probToggle(); } },
  { label: 'Toggle Word Wrap', key: 'Alt+Z', run: toggleWrap },
  { label: 'Select All', key: 'Ctrl+A', run: selAll },
  { label: 'Expand Selection', key: 'Alt+Shift+Right', run: function () { ta.focus(); expandSel(); } },
  { label: 'Expand Selection to Line', key: 'Ctrl+L', run: function () { ta.focus(); selLine(); } },
  { label: 'Expand Selection to Line Upward', key: 'Alt+L', run: function () { ta.focus(); selLineUp(); } },
  { label: 'Expand Selection to Word', key: 'Ctrl+D', run: function () { ta.focus(); selWord(); } },
  { label: 'Find', key: 'Ctrl+F', run: function () { fdOpen(false); } },
  { label: 'Replace', key: 'Ctrl+H', run: function () { fdOpen(true); } },
  { label: 'Toggle Sidebar', key: 'Ctrl+B', run: toggleSidebar },
  { label: 'Color Theme: Dark', key: '', run: function () { setTheme('dark'); } },
  { label: 'Color Theme: Light', key: '', run: function () { setTheme('light'); } },
  { label: 'Color Theme: Match System', key: '', run: function () { setTheme('auto'); } },
  { label: 'Increase Font Size', key: '', run: function () { S.settings.fontSize++; applyFont(); persistSoon(); } },
  { label: 'Decrease Font Size', key: '', run: function () { S.settings.fontSize--; applyFont(); persistSoon(); } },
  { label: 'New Text File', key: 'Alt+N', run: newTextFile },
  { label: 'Open File...', key: 'Ctrl+O', run: function () { openFileDialog(); } },
  { label: 'Save As...', key: 'Ctrl+Shift+S', run: saveAs },
  { label: 'Close Folder', key: '', run: closeFolder },
  { label: 'Toggle Auto Save', key: '', run: toggleAutosave },
  { label: 'Open Settings', key: 'Ctrl+,', run: openSettings },
  { label: 'Install CodeCraft as App', key: '', run: installApp },
  { label: 'Help: Welcome', key: '', run: showWelcome },
  { label: 'Replace in Files', key: 'Ctrl+Shift+H', run: function () { openSearch(false); setRepVisible(true); $('#rep').focus(); } },
  { label: 'Search in Files', key: 'Ctrl+Shift+F', run: function () { openSearch(false); } }
];
function fuzzy(text, q) {
  if (!q) return true;
  var i = 0;
  for (var j = 0; j < text.length && i < q.length; j++) if (text.charAt(j) === q.charAt(i)) i++;
  return i === q.length;
}
var palMode = '', palPh = palIn.placeholder;
function langItems() {
  var f = act(), cur = f ? langOf(f.name) : '', auto = f && S.langs && S.langs[f.name] !== undefined, out = [];
  LANG_PICK.forEach(function (p) {
    out.push({ label: p[1], hint: (p[0] === cur ? 'Current' : '') + (p[0] === cur && auto ? ' (set by you)' : ''), run: function () { setLang(p[0]); } });
  });
  if (auto) { var det = LANGNAME[(function () { var e = ext(f.name); e = EXT_LANG[e] || e; return RULES[e] ? e : ''; })()]; out.unshift({ label: 'Auto Detect', hint: det + ' from the file name', run: function () { setLang(null); } }); }
  return out;
}
function setLang(l) {
  var f = act(); if (!f) return;
  S.langs = S.langs || {};
  if (l === null) delete S.langs[f.name]; else S.langs[f.name] = l;
  $('#stLang').textContent = LANGNAME[langOf(f.name)];
  acClose(); paint(); renderTabs(); renderTree(); persistSoon();
  if (FD.open) fdSoon();
  toast(l === null ? 'Language mode set automatically: ' + LANGNAME[langOf(f.name)] : 'Language mode: ' + LANGNAME[l]);
  if (!narrowMQ.matches) ta.focus({ preventScroll: true });
}
function openLangPicker() {
  if (!hasEditor()) { toast('Open a file to change its language mode'); return; }
  palMode = 'lang'; pal.hidden = false; palIn.value = ''; palIn.placeholder = 'Select Language Mode'; palSel = 0; renderPal(); palIn.focus();
}
function openEntPicker() {
  if (!hasEditor()) { toast('Open a file to insert an entity'); return; }
  palMode = 'ent'; pal.hidden = false; palIn.value = ''; palIn.placeholder = 'Insert Character Entity'; palSel = 0; renderPal(); palIn.focus();
}
function entPickItems() {
  return ENT_LIST.map(function (e) {
    return { label: '&' + e.name + ';', hint: entDetail(e), run: function () { insertText('&' + e.name + ';'); } };
  });
}
function renderPal() {
  var q = palIn.value, cmd = q.charAt(0) === '>';
  if (cmd) q = q.slice(1);
  q = q.trim().toLowerCase();
  var items = palMode === 'lang' ? langItems()
    : palMode === 'ent' ? entPickItems()
    : cmd
    ? COMMANDS.map(function (c) { return { label: c.label, hint: c.key, run: c.run }; })
    : S.files.filter(function (f) { return !isExcluded(f.name) && (!f.bin || isMedia(f)); }).map(function (f) { return { label: f.name, hint: LANGNAME[langOf(f.name)], badge: f.name, run: function () { openFile(f.name); } }; });
  items = items.filter(function (i) { return fuzzy(i.label.toLowerCase(), q); });
  items.sort(function (a, b) { return (b.label.toLowerCase().indexOf(q) === 0) - (a.label.toLowerCase().indexOf(q) === 0); });
  palItems = items; palSel = Math.min(palSel, Math.max(0, items.length - 1));
  palList.innerHTML = items.length ? items.map(function (it, i) {
    return '<li role="option" data-i="' + i + '" class="' + (i === palSel ? 'on' : '') + '">' + (it.badge ? badge(it.badge) : '') + '<span>' + esc(it.label) + '</span><span class="hint">' + esc(it.hint || '') + '</span></li>';
  }).join('') : '<li class="none">No matches</li>';
  var on = $('li.on', palList); if (on) on.scrollIntoView({ block: 'nearest' });
}
function openPalette(prefix) { palMode = ''; palIn.placeholder = palPh; pal.hidden = false; palIn.value = prefix || ''; palSel = 0; renderPal(); palIn.focus(); }
function closePalette() { pal.hidden = true; palMode = ''; if (act() && !narrowMQ.matches) ta.focus({ preventScroll: true }); }
function choose(i) { var it = palItems[i]; if (!it) return; pal.hidden = true; palMode = ''; it.run(); }
palIn.addEventListener('input', function () { palSel = 0; renderPal(); });
palIn.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowDown') { e.preventDefault(); palSel = Math.min(palItems.length - 1, palSel + 1); renderPal(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); palSel = Math.max(0, palSel - 1); renderPal(); }
  else if (e.key === 'Enter') { e.preventDefault(); choose(palSel); }
  else if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
});
palList.addEventListener('click', function (e) { var li = e.target.closest('li[data-i]'); if (li) choose(+li.dataset.i); });
pal.addEventListener('mousedown', function (e) { if (e.target === pal) closePalette(); });
$('#btnPalette').addEventListener('click', function () { openPalette(''); });
$('#stLang').addEventListener('click', openLangPicker);
$('#btnPalette2').addEventListener('click', function () { openPalette(''); });

document.addEventListener('keydown', function (e) {
  var mod = e.ctrlKey || e.metaKey, k = (e.key || '').toLowerCase();
  if (mod && e.shiftKey && !e.altKey && k === 's') { e.preventDefault(); saveAs(); return; }
  if (mod && e.altKey && k === 's') { e.preventDefault(); saveAll(); return; }
  if (mod && e.altKey && k === 'n') { e.preventDefault(); startNew(); return; }
  if (!mod && e.altKey && k === 'n') { e.preventDefault(); newTextFile(); return; }
  if (!mod && !e.shiftKey && e.altKey && e.code === 'KeyZ' && act() && !ui.showSettings) { e.preventDefault(); toggleWrap(); return; }
  if (!mod && e.altKey && k === 'w' && !(FD.open && fw.contains(document.activeElement))) { e.preventDefault(); if (S.active) closeTab(S.active); return; }
  if (mod && !e.shiftKey && !e.altKey && k === 'o') { e.preventDefault(); openFileDialog(); return; }
  if (mod && e.shiftKey && !e.altKey && k === 'f') { e.preventDefault(); openSearch(true); return; }
  if (mod && e.shiftKey && !e.altKey && k === 'h') { e.preventDefault(); openSearch(true); setRepVisible(true); $('#rep').focus(); return; }
  if (mod && !e.shiftKey && !e.altKey && (k === 'f' || k === 'h') && hasEditor() && pal.hidden) {
    var ae = document.activeElement, inOther = ae && ae.tagName === 'INPUT' && !fw.contains(ae);
    if (!inOther) { e.preventDefault(); fdOpen(k === 'h'); return; }
  }
  if (e.key === 'F3' && FD.open && !(fw.contains(document.activeElement))) { e.preventDefault(); fdMove(e.shiftKey ? -1 : 1); return; }
  if (mod && k === 's') { e.preventDefault(); saveAll(); return; }
  if ((mod && e.shiftKey && k === 'p') || e.key === 'F1') { e.preventDefault(); openPalette('>'); return; }
  if (mod && !e.shiftKey && k === 'p') { e.preventDefault(); openPalette(''); return; }
  if (mod && e.key === ',') { e.preventDefault(); openSettings(); return; }
  if (mod && k === 'b') { e.preventDefault(); toggleSidebar(); return; }
  if (e.key === 'F2' && !editing && !(document.activeElement && document.activeElement.tagName === 'INPUT')) { e.preventDefault(); startRename(S.active); return; }
  if (e.key === 'Escape' && !ctx.hidden) { closeCtx(true); return; }
  if (e.key === 'Escape' && FD.open && edFocused() && !AC.open && pal.hidden) { fdClose(); return; }
  if (e.key === 'Escape' && anyMenuOpen()) closeMenu();
  if (e.key === 'Escape' && !pal.hidden) closePalette();
}, true);

window.addEventListener('beforeunload', persistNow); window.addEventListener('pagehide', persistNow);
window.addEventListener('resize', function () { measure(); });

/* ---------- Install as app ---------- */
var installEv = null, inFrame = window.top !== window.self;
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEv = e; });
window.addEventListener('appinstalled', function () { installEv = null; toast('CodeCraft installed'); });
function installApp() {
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  if (installEv) { var ev = installEv; installEv = null; ev.prompt(); return; }
  if (standalone) toast('CodeCraft is already running as an app');
  else if (inFrame) toast('Installing works from the downloaded copy, served over localhost or https', 4500);
  else if (location.protocol === 'file:') toast('Serve the folder over localhost or https to install it (see README)', 4500);
  else toast('Use the install icon in the address bar, or Add to Home Screen on a phone', 4500);
}
if ('serviceWorker' in navigator && !inFrame && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
}

/* ---------- Init ---------- */
if (narrowMQ.matches) { app.dataset.sidebar = 'closed'; }
applyTheme(); syncSide();
renderTabs(); renderTree(); doSearch(); applyFont(); loadEditor();

idbOpen(function () {
  idbAll(function (o) {
    Object.keys(o).forEach(function (k) { if (byName(k)) IMG[k] = o[k]; else idbDel(k); });
    var f = act(); if (f && isMedia(f) && !ui.showSettings) loadEditor();
  });
});
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); updateCaret(false); });
probRefresh();
})();
