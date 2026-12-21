\# CodeCraft\
\
\<div align="center">\
\
\# ⚡ CodeCraft\
\
\### A VS Code-style code editor that runs in your browser.\
\
\<img src="assets/codecraft-cover.webp"\
&#x20;    alt="CodeCraft Editor"\
&#x20;    width="100%">\
\
\</div>\
\
\*\*A VS Code-style code editor that runs in your browser.\*\*\
\
CodeCraft is a lightweight, browser-based code editor powered by [Monaco Editor]\(https\://microsoft.github.io/monaco-editor/). It includes a project explorer, tabs, language tools, multi-file search, and installable Progressive Web App (PWA) support with offline caching.\
\
\## Features\
\
\- Monaco editing experience with syntax highlighting, code folding, word wrap, multi-cursor editing, and find-match highlighting.\
\- Project explorer for opening, creating, renaming, deleting, refreshing, and collapsing files and folders.\
\- File editing and saving, using browser file-system access where supported and browser storage elsewhere.\
\- Multiple editor tabs with remembered cursor, selection, and scroll position.\
\- Find and replace in the current file or across the project.\
\- Language modes for Plain Text, HTML, CSS, JavaScript, PHP, SQL, jQuery, JSON, XML, Liquid, and Markdown.\
\- HTML productivity tools including snippets, Emmet abbreviations, character-entity suggestions, and project path autocomplete.\
\- Image and font viewers, plus a Problems panel for detected JavaScript, JSON, and CSS issues.\
\- Installable PWA with offline app-shell caching after the first successful online visit.\
\
\## Run locally\
\
CodeCraft is a static web app and does not require Node.js, npm, or a build step.\
\
1\. Download or clone this repository.\
2\. Open a terminal in the folder containing \`index.html\`.\
3\. Run \`python3 -m http.server 8000\`.\
4\. Visit [http\://localhost:8000]\(http\://localhost:8000).\
\
Use a local HTTP server rather than opening \`index.html\` directly. Service workers and PWA installation require an HTTP or HTTPS origin.\
\
\## Deploy to GitHub Pages\
\
1\. In this repository, open \*\*Settings → Pages\*\*.\
2\. Under \*\*Build and deployment\*\*, select \*\*Deploy from a branch\*\*.\
3\. Select \`main\` and the \`/\` folder, then save.\
4\. Wait for GitHub Pages to publish the site.\
\
The project files, including \`index.html\`, must be uploaded to the repository root for this configuration.\
\
\## Install as an app\
\
\- \*\*Chrome / Edge desktop:\*\* use the install icon in the address bar or the app's install command.\
\- \*\*Android:\*\* use the browser menu and choose \*\*Install app\*\* or \*\*Add to Home screen\*\*.\
\- \*\*iPhone / iPad:\*\* in Safari, use \*\*Share → Add to Home Screen\*\*.\
\
Visit the hosted app once while online before relying on offline access.\
\
\## Keyboard shortcuts\
\
\| Shortcut | Action |\
\| --- | --- |\
\| \`Ctrl + P\` | Go to file |\
\| \`Ctrl + Shift + P\` | Open the command palette |\
\| \`Ctrl + S\` | Save all files |\
\| \`Ctrl + F\` | Find in the current file |\
\| \`Ctrl + H\` | Find and replace in the current file |\
\| \`Ctrl + Shift + F\` | Search across files |\
\| \`Ctrl + Shift + H\` | Replace across files |\
\| \`Ctrl + Shift + M\` | Open the Problems panel |\
\| \`Alt + Z\` | Toggle word wrap |\
\| \`Ctrl + D\` | Add the next occurrence to the selection |\
\| \`Alt + Up / Down\` | Move the current line or selection |\
\
\## Project files\
\
The application entry point is \`index.html\`. The main application logic and styles are in \`codecraft.js\` and \`codecraft.css\`. Monaco Editor is bundled locally in \`monaco.js\`; PWA configuration is in \`manifest.webmanifest\` and \`sw\.js\`.\
\
\## Technologies\
\
\- HTML, CSS, and vanilla JavaScript\
\- [Monaco Editor]\(https\://microsoft.github.io/monaco-editor/)\
\- Progressive Web App manifest and Service Worker APIs\
\- Browser File System Access API where supported\
\- IndexedDB for browser-stored file data\
\
\## License\
\
No license file is included. Add a \`LICENSE\` file to specify the terms for using, modifying, and distributing this project.