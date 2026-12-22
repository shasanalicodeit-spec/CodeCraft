CodeCraft
=========
A VS Code-style code editor that runs in your browser. Installable as an app (PWA) and works offline.
asd
Run it
------
Service workers and installing need http(s) or localhost, so serve this folder (do not double-click index.html):

  python3 -m http.server 8000
  then open http://localhost:8000

Or upload the folder to any static host (GitHub Pages, Netlify, Cloudflare Pages) and open the https address.

Install
-------
Chrome or Edge: click the install icon in the address bar, or File > Install as App...
Android: menu > Install app. iPhone/iPad: Share > Add to Home Screen.
After the first visit the app opens offline. Fonts are cached after one online load.

Your files
----------
Real files (Chrome or Edge, from the downloaded copy)
-----------------------------------------------------
File > Open Folder... or Open File... uses the browser's file picker. Every file and folder is listed; text files are read
when you open or search them. Ctrl+S (and Auto Save) writes changes back to the real files. New files, new folders, renames
and deletes in the Explorer are applied on disk too. Images and fonts open in viewers and are renamed or deleted byte for byte.
.git and node_modules are not listed. Opened folders are never stored in the browser.
Other browsers, and the embedded preview, open a copy and keep files in local storage.

Files
-----
index.html, codecraft.css, codecraft.js   the editor shell and application
monaco.js                                 Monaco Editor (the editor that powers VS Code) bundled
                                          into one file with its CSS and web worker embedded; it
                                          powers the editing surface: syntax highlighting, folding,
                                          word wrap, undo history, multi-cursor and find-match marks
manifest.webmanifest, sw.js, icons/       PWA manifest, offline service worker, app icons
add.wasm, add.wat                         example WebAssembly module (add(a, b)) and its text source

The editor engine is Monaco behind a thin textarea-compatible adapter in codecraft.js, so the
explorer, tabs, find widget, autocomplete, Emmet, language modes and settings behave as before.
Folding is Monaco's native folding with always-visible collapse/expand arrows in the gutter:
arrow covers {…} blocks (functions, if/for…), HTML/XML tags, Liquid block tags ({% if %}…),
and comment blocks (slash-star and the HTML comment kind). Ctrl+Shift+[ / Ctrl+Shift+] and the
other fold shortcuts work as documented; saved and copied text is always the full text.

When you change any app file, bump CACHE in sw.js (for example codecraft-v2) so installed copies update.

Find, replace and the right-click menu
--------------------------------------
Ctrl+F finds in the open file, Ctrl+H adds Replace. Enter / Shift+Enter (or F3) go to the next / previous match.
Alt+C match case, Alt+W whole word, Alt+R regular expression, Alt+P preserve case, Alt+L find in selection.
Ctrl+Alt+Enter replaces all. Esc closes. Ctrl+Shift+F / Ctrl+Shift+H search and replace across all files.
Right-click in the editor for Undo, Redo, Cut, Copy, Paste, Find, Replace, and comments.

Selection, View and word wrap
-----------------------------
Selection menu: Select All (Ctrl+A), Expand Selection (Alt+Shift+Right), Shrink Selection (Alt+Shift+Left),
Expand Selection to Line (Ctrl+L, press again for the next line), to Line Upward (Alt+L), to Word.
Copy Line Up / Copy Line Down (Ctrl+Shift+Alt+Up / Down), Move Line Up / Down (Alt+Up / Down) and
Duplicate Selection rearrange code. Multi-cursor commands: Add Cursor Above / Below (Ctrl+Alt+Up / Down),
Add Cursors to Line Ends (Shift+Alt+I), Add Next Occurrence (Ctrl+D), Add Previous Occurrence (Ctrl+Shift+D)
and Select All Occurrences (Ctrl+Shift+L) put several cursors in the file at once; you can also hold Alt and
click (or Ctrl and click, see Selection > Switch to Ctrl+Click for Multi-Cursor) to place a cursor anywhere.
Column Selection Mode (also Settings > Multi-Cursor Modifier / Column Selection Mode) turns dragging into a
rectangular block selection.
Tabs remember where you were: each file keeps its scroll position, caret and selection while you switch
between tabs and across a reload, so file1.html at line 30 and file4.html at line 40 each come back exactly
where you left them. Search-result and Problem jumps still scroll to their target line.
View > Word Wrap, or Alt+Z. Also in Settings > Text Editor.
Non-breaking spaces (0xa0) show as a boxed dot and zero-width or bidi characters as a red bar
(Settings > Highlight Unusual Characters). Spaces and tabs can be drawn as visible dots with
Settings > Render Whitespace (none, boundary, selection or all).

Follow link (Ctrl+Click)
------------------------
Paths and URLs in href="", src="", form action="" and CSS url(...) as well as Markdown [text](target) links are
underlined in HTML, XML, Liquid, PHP, Markdown and CSS files. Hovering shows "Follow link (ctrl+click)".
Clicking with Ctrl (or Alt, if you switched the multi-cursor modifier to Ctrl) opens the linked file from your
project in a tab (relative paths are resolved against the file you are in; ../ and / work as usual) and opens
http(s), mailto and tel links in a new browser tab. Entities like &amp; inside links are decoded.

Multi-cursor
------------
Hold Alt and click to add a cursor (Ctrl+Click when you switch the modifier), then type at all cursors at once.
The Selection menu has the full set: Add Cursor Above / Below, Add Cursors to Line Ends (put a cursor at the end
of every selected line), Add Next / Previous Occurrence and Select All Occurrences spread cursors over matches of
the word or text you selected, the way VS Code does it. Esc collapses back to one cursor. Ctrl+Z undoes cursor
changes step by step. The app commands (comments, find, autocomplete) work on the primary cursor; everything the
editor itself does - typing, deleting, line moves, occurrences - works on all cursors.

HTML5 snippets
--------------
While you type a name in HTML, Liquid and PHP files CodeCraft suggests snippets such as html:5 (a full HTML5
boilerplate), meta:utf, meta:vp, link:css, script:src and input:text / input:email / input:password /
input:checkbox / input:radio / input:number / input:date / input:file. Pick one to insert it; the caret jumps to
the place you fill in next. Snippet names also expand with Tab through Emmet: type html:5 or meta:vp and press Tab.
Turn suggestions off in Settings > Editor > HTML5 Snippets.

Character entities
------------------
Type & in text and CodeCraft suggests about 250 named character entities, from &amp; and &lt; through &nbsp;,
&copy; and &mdash; to the Greek letters and arrows, each with the glyph and its Unicode code point
(&nbsp; shows U+00A0). Numeric forms are suggested as you type those too: &#160; and &#xa0; both give a
non-breaking space. The command palette (Ctrl+Shift+P) has "Insert Character Entity..." to browse the full list
and drop one at the cursor. Turn suggestions off in Settings > Editor > Character Entities.

Language mode
-------------
Click the language name in the status bar (bottom right), or run "Change Language Mode" from the command palette.
Pick Plain Text, HTML, CSS, JavaScript, PHP, SQL, jQuery, JSON, XML, Liquid or Markdown. The choice is kept per file,
survives renames and reloads, and "Auto Detect" returns to the file extension. Comment toggles, and suggestions follow the mode.

Images
------
Open File / Open Folder also bring in PNG, JPG, GIF, WebP, BMP, ICO and AVIF images (up to 5 MB each). They show in the Explorer
with an IMG badge and open in a viewer (click the picture to switch between fit and actual size). Image data is kept in your
browser's IndexedDB. Rename and delete work like any other file. Images are skipped by search.

Fonts
-----
Open File / Open Folder also bring in TTF, OTF, WOFF and WOFF2 fonts (up to 5 MB). They show in the Explorer with an FNT badge and
open in a specimen viewer: type your own preview text and see it at 12 to 72 px, plus the full character set.

Code folding
- Click the chevron in the gutter (hover it) to collapse or expand a block; a collapsed block shows a "⋯" placeholder (click it to expand).
- Ctrl+Shift+[ fold, Ctrl+Shift+] unfold, Ctrl+K Ctrl+0 fold all, Ctrl+K Ctrl+J unfold all, Ctrl+K Ctrl+L toggle at cursor. Also in the Command Palette.
- HTML/XML tags, { } [ ] ( ) blocks, comments, and indentation are foldable (based on the language syntax tree). Saved/copied text is always the full text.

Performance
- The editor (Monaco) only draws the lines near the viewport and re-colours only the lines around each edit, so typing and scrolling stay fast in very large files, with word wrap on or off.

Path autocomplete
- Inside href="", src="" etc. CodeCraft suggests your project's files and folders (images only for <img>, .js for <script>, .css for stylesheets). Type letters to fuzzy-filter; pick a folder to keep going.

Problems
- Click the error count in the status bar or press Ctrl+Shift+M. It lists syntax errors in open JS, JSON and CSS files with Ln/Col; click one to jump to it.
- Settings > Editor lets you turn Problems, Code Folding and Path Suggestions on or off.

Emmet
- In HTML, Liquid and PHP files type an abbreviation such as ul>li.item$*3>a, html:5 or ! and press Tab.
  Turn it off in Settings > Editor > Emmet.

Scrolling
- Settings > Editor: Scroll Beyond Last Line, Mouse Wheel Scroll Sensitivity, and Fast Scroll Sensitivity (hold Alt while scrolling).
- Very large files draw a wide band of lines around the view, so fast scrolling does not show blank gaps.

Explorer buttons
- Refresh Explorer re-reads the opened folder from disk; Collapse Folders in Explorer closes all folders. See CHANGES-v9.txt.
