# asaplimo

AI chat at **https://gbubemi.uk**, plus a desktop app for Windows and Linux.

## Get the app

Download page: **https://gbubemi.uk/download**
(or grab files directly from [Releases](https://github.com/brandonlua/cuddly-barnacle/releases/latest)).

| System | File | Install |
| --- | --- | --- |
| **Windows 10/11** | `asaplimo-windows-setup.exe` | Run it. If SmartScreen warns, click **More info → Run anyway** (the app is not code-signed yet). |
| **Any Linux** | `asaplimo-linux-x64.AppImage` | `chmod +x asaplimo-linux-x64.AppImage && ./asaplimo-linux-x64.AppImage` |
| **Ubuntu / Debian / Mint** | `asaplimo-linux-x64.deb` | `sudo apt install ./asaplimo-linux-x64.deb` |
| **Fedora / RHEL** | `asaplimo-linux-x64.rpm` | `sudo dnf install ./asaplimo-linux-x64.rpm` |
| **openSUSE** | `asaplimo-linux-x64.rpm` | `sudo zypper install ./asaplimo-linux-x64.rpm` |
| **Arch / CachyOS / Manjaro** | `asaplimo-linux-x64.pacman` | `sudo pacman -U asaplimo-linux-x64.pacman` |

There is no macOS build yet. Use the website.

### Linux troubleshooting

- **AppImage won't start (FUSE error):** install FUSE 2 (`sudo apt install libfuse2`, or `sudo pacman -S fuse2`), or run `./asaplimo-linux-x64.AppImage --appimage-extract-and-run`.
- **"SUID sandbox helper binary ... not configured correctly"** (Ubuntu 24.04): start the app with `--no-sandbox`.
- **Google login finishes in the browser but the app doesn't come back:** register the `asaplimo://` link handler once:
  ```sh
  gio mime x-scheme-handler/asaplimo asaplimo-desktop.desktop
  ```
  (`xdg-mime default asaplimo-desktop.desktop x-scheme-handler/asaplimo` also works on most desktops.)

## Plugins and skills

Open **Plugins** in the left sidebar (or the bottom-left account menu). Like the Perplexity plugins page, it has search, **Plugins / Skills** tabs, **Discover / Installed**, a category filter and **Add custom**.

- **Plugins** (desktop app only): Desktop Control, System Monitor, Git & GitHub, File Organizer. Desktop Control is what lets the AI run commands; every command shows a popup that you approve.
- **Skills** (work everywhere): Code Reviewer, Debugging Coach, Study Tutor, Explain Simply, Short & Direct, Email Drafter, and any skill you write yourself with **Add custom**.

Installed items are stored in your browser (`localStorage`) and the enabled skills are sent with each chat message.

## Building the apps

### In the cloud (recommended)

`.github/workflows/release.yml` builds the Windows installer, AppImage, `.deb`, `.rpm` and `.pacman` on GitHub's servers and attaches them to a Release.

```sh
# 1. bump "version" in desktop/package.json AND version.json, push
# 2. then:
git tag v1.2.0
git push --tags
```

Or go to **Actions → Build desktop apps → Run workflow**. After 5-10 minutes the files appear under **Releases** with fixed names, which is what `download.html` links to.

> The download buttons use `releases/latest/download/...`, which only works for visitors if the repo is **public**. If it is private, upload the built files somewhere public and change `REPO` / `BASE` at the bottom of `download.html`.

### On your own machine

```sh
cd desktop
npm install
npm start                 # run it without packaging
npm run build:linux       # AppImage + deb + rpm + pacman  -> desktop/dist/
npm run build:win         # Windows installer (build it on Windows)
```

Building `.rpm` needs `rpm` installed; `.pacman` needs `bsdtar` (`libarchive`). If `npm start` says "Electron failed to install correctly", run `node node_modules/electron/install.js` once.

## Project layout

```
index.html, chat.html     the website
agent.js                  desktop command runner (only active in the app)
plugins.js                Plugins page + bottom-left account menu
getapp.js                 "Get the asaplimo app" button on the login page
download.html             download and install page
worker.js                 Cloudflare Worker (API)
version.json              newest app version (backup for the update popup)
desktop/                  Electron app (main.js, preload.js, package.json)
.github/workflows/        release build
```

## Website wiring

`chat.html`, load order matters (`plugins.js` must come before `agent.js`):

```html
<script src="learn.js"></script>
<script src="plugins.js"></script>
<script src="agent.js"></script>
```

`index.html`, anywhere before `</body>`:

```html
<script src="getapp.js" defer></script>
```

Deploy `worker.js` too (`npx wrangler deploy`), it now accepts the enabled skills.

## Update popup

The desktop app checks for a newer version 8 seconds after it starts and every 6 hours (and from the tray menu: **Check for updates**). When the newest GitHub Release is higher than the installed version it asks "asaplimo just received an update. Would you like to update?" and **Update** opens the download page.

To ship an update: raise `version` in `desktop/package.json` and `version.json`, push, then tag it (`git tag v1.3.0 && git push --tags`). The workflow builds the apps and the release makes the popup appear for everyone on an older version.
