 <div align="center">
  <img src="icons/icon-192.png"
     alt="CodeCraft Logo"
     width="96"
     height="96">

# CodeCraft

### A VS Code-style code editor that runs in your browser.
4. [https://shasanalicodeit-spec.github.io/CodeCraft/](https://shasanalicodeit-spec.github.io/CodeCraft/).
<img src="codecraft-browser.png" alt="CodeCraft Editor" width="100%">

</div>

---

CodeCraft is a lightweight, browser-based code editor powered by [Monaco Editor](https://microsoft.github.io/monaco-editor/). It includes a project explorer, tabs, language tools, multi-file search, and installable Progressive Web App (PWA) support with offline caching.

## Features

### Code Editor
- Monaco Editor with syntax highlighting and code folding.
- Word wrap and multi-cursor editing.
- Find and replace in the current file.
- Find and replace across multiple project files.
- Multiple editor tabs with remembered cursor, selection, and scroll position.
- Language modes for Plain Text, HTML, CSS, JavaScript, PHP, SQL, jQuery, JSON, XML, Liquid, and Markdown.

### Project Explorer
- Open files and folders.
- Create new files and folders.
- Rename and delete files and folders.
- Refresh the project explorer.
- Collapse folders.
- Upload files and folders.
- Drag and drop files and folders into the Explorer.

### HTML Productivity Tools
- HTML code snippets.
- Emmet abbreviations.
- Character-entity suggestions.
- Project path autocomplete.
- Image and font viewers.
- Problems panel for detected JavaScript, JSON, and CSS issues.

## GitHub Integration
- Open public and private GitHub repositories.
- Open repositories using an owner/repository name or GitHub URL.
- Select a repository branch.
- Load repository files directly into the Explorer.
- Edit, create, rename, and delete repository files.
- Stage changes using Ctrl + S.
- Review added, modified, and deleted files.
- Commit and push changes directly to GitHub.
- Refresh the Explorer to retrieve the latest repository files.
- Optional personal access token storage in browser localStorage.

### GitHub token permissions:

- Fine-grained token: Contents – Read and write.
- Classic token: repo scope.

## File Upload
- Upload individual files.
- Upload entire folders.
- Drag and drop files or folders into the Explorer.
- Drop files directly onto a folder to select the destination.
- Automatically rename duplicate files using -1, -2, etc.
- Maximum file size: 25 MB per file.
- Files uploaded to a local project are saved to disk.
- Files uploaded to a GitHub repository are staged for Commit & Push.

## Progressive Web App (PWA)
- Installable application.
- Offline app-shell caching after the first successful online visit.
- Browser-based file storage using IndexedDB where applicable.
- Service Worker support.

## Run locally

CodeCraft is a static web app and does not require Node.js, npm, or a build step.

### Option 1: Chromebook – Web Server for Chrome

1. Download or clone this repository.
2. Open the **Web Server for Chrome v0.5.2** app.
3. Click **CHOOSE FOLDER** and select the CodeCraft project folder.
4. Set the port to `8000` (or use your preferred available port).
5. Click **START** to start the web server.
6. Open the displayed web server URL in Chrome.

The server should return **200 OK** when the website loads successfully.

### Option 2: Windows / Linux / macOS

1. Download or clone this repository.
2. Open a terminal in the folder containing `index.html`.
3. Run:

   ```bash
   python3 -m http.server 8000
   ```

4. Visit [http://localhost:8000](http://localhost:8000).

### Important

Use a local HTTP server instead of opening `index.html` directly. Service workers and PWA installation require an HTTP or HTTPS origin.

## Deploy to GitHub Pages

1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select `main` and the `/` folder, then save.
4. Wait for GitHub Pages to publish the site.

The project files, including `index.html`, must be uploaded to the repository root for this configuration.

## Install as an app

- **Chrome / Edge desktop:** Use the install icon in the address bar or the app's install command.
- **Android:** Use the browser menu and choose **Install app** or **Add to Home screen**.
- **iPhone / iPad:** In Safari, use **Share → Add to Home Screen**.

Visit the hosted app once while online before relying on offline access.

## Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl + P` | Go to file |
| `Ctrl + Shift + P` | Open the command palette |
| `Ctrl + S` | Save all files |
| `Ctrl + F` | Find in the current file |
| `Ctrl + H` | Find and replace in the current file |
| `Ctrl + Shift + F` | Search across files |
| `Ctrl + Shift + H` | Replace across files |
| `Ctrl + Shift + M` | Open the Problems panel |
| `Alt + Z` | Toggle word wrap |
| `Ctrl + D` | Add the next occurrence to the selection |
| `Alt + Up / Down` | Move the current line or selection |


## GitHub Workflow

1. Select File → Open from GitHub.
2. Enter the repository owner/name or GitHub URL.
3. Select a branch and provide a personal access token if required.
4. Open and edit repository files.
5. Press Ctrl + S to stage changes.
6. Select File → Commit & Push to GitHub.
7. Enter a commit message and token if requested.
8. Commit and push your changes.

Note: Public repositories can be opened without a token. Private repositories require appropriate authentication.


## Project files

The application entry point is `index.html`. The main application logic and styles are in `codecraft.js` and `codecraft.css`. Monaco Editor is bundled locally in `monaco.js`; PWA configuration is in `manifest.webmanifest` and `sw.js`.

## Technologies

- HTML, CSS, and vanilla JavaScript
- [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- Progressive Web App manifest and Service Worker APIs
- Browser File System Access API where supported
- IndexedDB for browser-stored file data


## Limitations

- GitHub files larger than 1 MB are not opened as text.
- .git and node_modules folders are not listed.
- Empty folders are not stored in Git.
- Only one GitHub repository can be open at a time.
- Branch creation, pull requests, and merging are not supported.
- GitHub staged changes are stored in browser memory and can be lost when the page is closed or refreshed.

## License

No license file is included. Add a `LICENSE` file to specify the terms for using, modifying, and distributing this project.

---

<div align="center">

**Made with ❤️ using HTML, CSS & JavaScript**

</div>
