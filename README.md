<h1 align="center">Backlink Manager</h1>

<p align="center"><b>Plan, write and track backlinks for your website, from one place.</b><br />
Desktop app for Windows, macOS and Linux, plus a self-hosted web version. English and Vietnamese interface.</p>

<p align="center">
  <a href="https://github.com/ngank491/backlink-launchpad-web/releases/latest"><img src="https://img.shields.io/github/v/release/ngank491/backlink-launchpad-web?color=10B981&label=release" alt="Latest release" /></a>
  <a href="https://github.com/ngank491/backlink-launchpad-web/actions/workflows/ci.yml"><img src="https://github.com/ngank491/backlink-launchpad-web/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-6366F1" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/AI-Gemini%20%7C%20OpenAI--compatible%20%7C%20Wriai-0EA5E9" alt="AI providers" />
</p>

<p align="center">
  <a href="https://github.com/ngank491/backlink-launchpad-web/releases/latest"><img src="https://img.shields.io/badge/Download-Windows-0078D4?style=for-the-badge&logo=windows&logoColor=white" alt="Download for Windows" /></a>
  <a href="https://github.com/ngank491/backlink-launchpad-web/releases/latest"><img src="https://img.shields.io/badge/Download-macOS-000000?style=for-the-badge&logo=apple&logoColor=white" alt="Download for macOS" /></a>
  <a href="https://github.com/ngank491/backlink-launchpad-web/releases/latest"><img src="https://img.shields.io/badge/Download-Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black" alt="Download for Linux" /></a>
</p>

<p align="center"><b>English</b> · <a href="README.vi.md">Tiếng Việt</a></p>

<p align="center"><img src="docs/screenshots/en/dashboard.png" width="900" alt="Backlink Manager dashboard: links placed, live and dofollow per project" /></p>

## What is Backlink Manager?

Getting backlinks is mostly repetitive work: finding the right places to post, writing a different text for each one,
filling the same forms again and again, then checking months later whether the link is still there.
Backlink Manager organises that work:

1. You describe your website once (a **project**).
2. You choose suitable places from a **catalog of 559 sites**: directories, launch platforms, blogs, communities, forums, Q&A.
3. **AI writes a draft** for each site, in the right language, length and format.
4. You open the submit page, **review, paste and click submit yourself**.
5. The app **checks your links** on a schedule: is the page up, is the link still there, is it dofollow?

It is a work organiser, not a spam bot: it never submits forms, never solves CAPTCHAs and never creates accounts for you.

## Features

| | |
|---|---|
| **Projects** | One profile per website or product: name, domain, tagline, short and long description, logo, screenshots, target URLs with anchor texts. The AI uses this profile for every post. |
| **Site catalog** | 559 places to publish: 223 directories, 95 communities, 89 forums, 72 UGC blogs, 71 launch platforms and 9 Q&A sites; 496 in English and 63 in Vietnamese. Each site has a priority score (0 to 100), type, language, posting rules and a reachability check. Optional Ahrefs Domain Rating with your own key. You can add your own sites. |
| **AI writing** | One click writes a unique post per site. Three providers: **Google Gemini** (free tier available), any **OpenAI-compatible** API (OpenAI, OpenRouter, a local model...) and **Wriai**. Rich editor, preview, regenerate with your own instructions, PDF export for document-sharing sites. |
| **Publishing queue** | Per-project list of sites with a status (to do, posted, skipped). **Open** takes you to the submit page; in the desktop app a browser extension pre-fills the form. You review and submit, then mark the task as posted with the live URL. |
| **Link monitor** | Re-checks every placed link: page live, link present, `rel` (dofollow, nofollow, ugc, sponsored) and anchor text. Runs automatically, every 24 hours by default. |
| **Form memory** | The desktop extension remembers what you typed in submit forms (pricing, category, social links...) per project and fills the same fields on the next sites. Passwords and card numbers are never stored. |
| **Two languages** | Complete English and Vietnamese interface; switch at the bottom of the sidebar. |
| **Desktop or web** | Install it on your computer, or run the web version on your own server and use it from any browser. |

## Screenshots

| | |
|---|---|
| <img src="docs/screenshots/en/projects.png" alt="Projects" /> | <img src="docs/screenshots/en/catalog.png" alt="Site catalog" /> |
| <img src="docs/screenshots/en/publish.png" alt="Publishing queue" /> | <img src="docs/screenshots/en/links.png" alt="Link monitor" /> |

## Download and install

Get the installer for your system from the [latest release](https://github.com/ngank491/backlink-launchpad-web/releases/latest).

| System | File |
|---|---|
| **Windows 10/11 (64-bit)** | `Backlink-Launchpad-Setup-<version>.exe` |
| macOS, Apple chip (M1 or later) | `Backlink-Launchpad-<version>-arm64.dmg` |
| macOS, Intel chip | `Backlink-Launchpad-<version>-x64.dmg` |
| Linux (64-bit) | `Backlink-Launchpad-<version>-x86_64.AppImage` |

> The installer files of version 0.2.0 still carry the earlier name "Backlink-Launchpad". They will be renamed in the next release.

**Windows**
1. Run the `.exe`. The installer is not code-signed yet, so Windows SmartScreen shows a warning: click **More info**, then **Run anyway**.
2. Choose a folder (no administrator rights needed) and click **Install**.
3. Start the app from the Start menu. It uses Microsoft Edge, which every Windows has, or Brave or Chrome if installed.

**macOS:** open the `.dmg` and drag the app to Applications. The first time, right-click the app, choose **Open**, then **Open** again. If macOS says the app is damaged, run `xattr -cr "/Applications/Backlink Launchpad.app"` once.

**Linux:** `chmod +x Backlink-Launchpad-*.AppImage`, then run it.

**Updates:** on Windows and Linux the app checks this repository's releases at start and every 6 hours, downloads a new version in the background and installs it when you restart. On macOS it tells you a new version is out and opens the download page.

## Quick start

1. **Settings → AI writing:** choose Google Gemini, paste a key from [Google AI Studio](https://aistudio.google.com/apikey), click **Save and test**.
2. **Projects → New project:** fill in your website details. The long description matters most, because the AI writes from it.
3. **Site catalog:** browse and filter by type, language and priority to see which sites fit your business.
4. **Publish → Add sites:** pick 20 to 40 relevant sites for the project's queue.
5. **For each site:** **Generate** a draft, review it in **Edit post**, click **Open**, sign in on the site, paste, check and submit.
6. **Mark as posted** with the URL of your live post. The link moves to the **Link monitor**.

The [user guide](docs/USER-GUIDE.md) explains every screen step by step.

## Good practice

- **Relevance first:** 20 to 40 sites that match your industry and language beat 500 random ones.
- **Edit every AI draft:** check prices, numbers and names before posting.
- **Spread posts out:** 3 to 5 sites per week looks natural; dozens a day look like spam.
- **Follow each community's rules:** say you are the maker, share something useful, avoid link-only posts.
- **Mix anchor texts:** brand name, bare URL and generic words, with only a few exact keywords.

## Web version (self-hosted)

The same app can run on a Linux server and be used from a browser:

```bash
pnpm install
pnpm build:web
PORT=8096 HOST=127.0.0.1 NODE_ENV=production node out/server/index.cjs
```

**The web server has no login of its own.** Keep it on `127.0.0.1` and put a reverse proxy with authentication and HTTPS
in front of it (for example Caddy `forward_auth`, oauth2-proxy or Cloudflare Access). Differences from the desktop app:
**Open** opens the submit page in a new tab and copies the post to your clipboard; the form-filling extension and automatic
posting sessions are desktop only. Setup, a systemd example and security notes are in the
[user guide](docs/USER-GUIDE.md#web-version-for-administrators).

## Your data

Projects, posts, links, settings and API keys stay on your computer (or your server) in a local SQLite database.

| Where | Data folder |
|---|---|
| Windows | `%APPDATA%\BacklinkBuilder` |
| macOS | `~/Library/Application Support/BacklinkBuilder` |
| Linux | `~/.config/BacklinkBuilder` |
| Web version and development | `./data`, or the folder set in `BB_USER_DATA` |

Saved site passwords are encrypted. The app has no server of its own: it only connects to the AI provider and Ahrefs you
configure, the sites you open or check, and GitHub for updates. Back up the data folder and never share it, because it
holds your keys and browser sessions.

## For developers

Requirements: Node.js 22 or later, pnpm 10.

```bash
pnpm install
pnpm dev          # desktop app in development mode
pnpm typecheck    # TypeScript checks
pnpm test         # post URL detection, catalog validation, translations
pnpm build:web    # web version -> out/web and out/server/index.cjs
pnpm build:win    # Windows installer -> release/ (also build:mac, build:linux)
```

**Optional environment variables** (all of them can also be set inside the app):

| Variable | Purpose |
|---|---|
| `GOOGLE_API_KEY` or `GEMINI_API_KEY`, `GOOGLE_TEXT_MODEL` | Google Gemini key and models (separate several models with `\|`) |
| `OPENAI_END_POINT`, `OPENAI_API_KEY`, `OPENAI_TEXT_MODEL` | OpenAI-compatible provider |
| `OPENAI_END_POINT_BK_1`, `OPENAI_API_KEY_BK_1`, `OPENAI_TEXT_MODEL_BK_1` | Fallback provider |
| `OPENAI_TIMEOUT_MS` | AI request timeout in milliseconds (default 120000) |
| `WRIAI_API_KEY`, `WRIAI_API_BASE` | Wriai provider ([API contract](docs/wriai-ai-api.md)) |
| `AHREFS_API_KEY` | Ahrefs key for Domain Rating |
| `BB_USER_DATA` | Data folder |
| `PORT`, `HOST`, `BB_VERSION` | Web version: listen address and version label |

**Project layout**

```
src/core/        logic without Electron: AI providers, post writing, link analysis, Ahrefs, catalog seeding
src/main/        desktop main process: database, IPC handlers, browser control, link checker, updater, tray
src/server/      web version: HTTP server and an Electron stand-in that reuse src/main
src/renderer/    React + Tailwind interface; i18n/ holds the Vietnamese dictionary
src/preload/     typed bridge between the interface and the main process
src/shared/      types shared by every layer
extension/       browser extension that pre-fills submit forms (desktop)
catalog/         sites.json (the site catalog) and forms.json (shared form recipes)
scripts/         build helpers and tests
```

**Releasing:** raise `version` in `package.json`, add notes in `docs/release-notes/`, push a tag `vX.Y.Z`. The Release
workflow builds the Windows, macOS and Linux installers and attaches them to a draft release; publishing the draft delivers
the update to installed apps.

**Adding sites to the catalog:** edit `catalog/sites.json` (name, url, submitUrl, type, language, priority, format, topics,
rules), run `pnpm test`, and raise `CATALOG_VERSION` in `src/core/catalogSeed.ts` so installed apps import the new sites.
Do not put Domain Rating values in the file: Ahrefs does not allow redistributing them.

## License and credits

Released under the [MIT license](LICENSE). Backlink Manager is built on the open-source
[Backlink Launchpad](https://github.com/BoxiBoxi/backlink-launchpad) project (MIT, © 2026 Wriai); this repository adds the
Vietnamese interface, Google Gemini support, the web version and its own documentation.

Site names and logos in the catalog belong to their owners. Domain Rating data comes from [Ahrefs](https://ahrefs.com/) and is
fetched on each user's machine with their own key, under the
[Ahrefs DR license](https://ahrefs.com/legal/domain-rating-license).
