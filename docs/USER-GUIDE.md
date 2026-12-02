# Backlink Manager user guide

**English** · [Tiếng Việt](HUONG-DAN-SU-DUNG.md)

This guide walks through every screen of Backlink Manager, from installation to link monitoring. It covers both the
desktop app and the web version; where they differ, it says so.

**Contents**
1. [How it works](#1-how-it-works)
2. [First launch](#2-first-launch)
3. [Settings](#3-settings)
4. [Projects](#4-projects)
5. [Site catalog](#5-site-catalog)
6. [Publish](#6-publish)
7. [Link monitor](#7-link-monitor)
8. [Dashboard](#8-dashboard)
9. [Suggested routine](#9-suggested-routine)
10. [FAQ](#10-faq)
11. [Web version (for administrators)](#web-version-for-administrators)

---

## 1. How it works

```
Set up AI  →  Create a project  →  Choose sites  →  Write and post  →  Monitor links
```

The app prepares everything; **you review and click submit**. It never submits forms, never solves CAPTCHAs and never
creates accounts on its own.

## 2. First launch

- **A setup guide** opens on first launch: browser, AI writing, signing in to sites, creating a project.
  - Web version: skip the browser step, because submit pages open in the browser you are already using.
- **Reopen the guide** any time from **Setup guide** at the bottom of the sidebar.
- **Switch language** with **Tiếng Việt / English** at the bottom of the sidebar.
- **Active project:** the selector at the top of the sidebar. Publish and Link monitor work on this project.

## 3. Settings

### AI writing

Choose **one** provider, paste the key and click **Save and test**. A green "Connected via…" line means it works.

| Provider | Where to get a key | Notes |
|---|---|---|
| **Google Gemini** (recommended to start) | [Google AI Studio](https://aistudio.google.com/apikey), Create API key (starts with `AIza…`) | Free tier available. Default model `gemini-3.8-flash`, automatic fallback to `gemini-3.5-flash-lite`. |
| **OpenAI-compatible** | [OpenAI](https://platform.openai.com/api-keys) (starts with `sk-…`), OpenRouter or another gateway | Set endpoint, model and key. Local models work too. |
| **Wriai API** | [Wriai account](https://wriai.com/dashboard/api-docs) | Billed in Wriai credits; needs an active paid plan. |

### Other sections

- **Ahrefs (Domain Rating):** optional. Paste an Ahrefs key and click **Save Ahrefs key** to use **Fetch DR** in the Site catalog.
- **Link monitor:** "Re-check every (hours)", 24 by default.
- **Sign-up profile:** name, username, email and phone used when you register on sites.
  - Leave the password empty to get a strong, unique password per site. **Do not** reuse one password everywhere.
- **Saved accounts:** each site's password (encrypted), with buttons to reveal and copy.
- **Desktop only:**
  - **Browser:** browser path; leave empty to detect Brave, then Chrome, then Edge.
  - **App:** keep running in the system tray when the window is closed, so link checks continue.
  - **Browser extension:** extension status; export or import form recipes.

Click **Save** at the top to save Browser, Ahrefs and Link monitor. AI writing has its own save button.

## 4. Projects

Each website or product you promote is a project. The AI writes from this information, so the more detail, the better
the posts. Click **New project**:

| Field | What to enter |
|---|---|
| **Name, Domain** | Brand name and domain (for example `example.com`) |
| **Tagline** | One short sentence about what you do |
| **Short description** | 1 or 2 sentences, used by directories |
| **Long description** | Products, services, customers, what makes you different, real numbers. **The AI relies on this most.** |
| **Main language, Topics** | English or Vietnamese; topics help find matching sites |
| **Logo, Images** | PNG, JPG or WebP; used when a site asks for uploads |
| **Target URLs and anchor texts** | Pages that should receive links, with 3 to 5 comma-separated anchors |

**Anchor text tip:** mix several kinds so it looks natural.
- Brand: "ABC Company"
- Bare URL: "example.com"
- Generic: "see details"
- Only **a few** anchors with your exact keyword.

**Form memory** (button on the project card): view, edit or delete what the extension remembered from submit forms; export
or import it to share with teammates. It works together with the desktop extension.

## 5. Site catalog

The catalog lists 559 places to publish. Each row shows the priority score, site name with a short rule summary, type,
language, DR, link type and reachability.

- **Filter** by type (directory, launch platform, UGC blog, community, forum, Q&A), priority and language; search by name,
  URL or topic.
- **Sort by priority:** a 0 to 100 score from relevance, effort and link value; once DR is known it is blended 70/30 with DR.
  Scores you edit by hand are kept.
- **Fetch DR:** gets Ahrefs Domain Rating for the sites (needs an Ahrefs key, takes a few minutes, shows progress).
- **Check sites:** tests which sites are reachable. "Unreachable" may only mean blocked from your network, not necessarily dead.
- **Add site:** add a place you know. Edit and delete buttons are at the end of each row.
- **"review" label:** the submit URL or rules have not been verified yet; check them yourself before posting.
- **Link type** stays "unknown" until a real link on that site has been checked.

## 6. Publish

This screen is the queue of the **active project**.

**Add sites to the queue:** click **Add sites**, filter by language, tick the sites and click **Add**. Choose 20 to 40
sites that really fit.

**For each site in the queue:**
1. **Generate:** the AI writes a unique post in the language, length and format (HTML, Markdown or plain text) the site accepts.
2. **Edit post:** read and edit in the editor.
   - **Always correct** prices, numbers and product names.
   - **Regenerate** with your own instruction, for example "shorter, focus on our main product".
   - **Export PDF** for document sites such as Issuu, Scribd or SlideShare.
3. **Open:** opens the submit page.
   - **Desktop:** the page opens in a browser window with the app's own profile. The extension fills the title, body and
     website, attaches the logo and images, and shows a small panel to refill or copy.
   - **Web:** the page opens in a new tab and the post is copied to your clipboard; paste it into the form (Ctrl+V).
   - Sign in or register if the site asks, then **review and click submit yourself**.
4. **Mark as posted** (check-mark button): paste the URL of your live post. The link is added to the Link monitor.
5. **Skip** sites that do not fit or want payment.

**Other buttons:**
- **Clear:** removes tasks by status. Saved links stay in the Link monitor.
- **Desktop only:**
  - **Login window:** opens the app's browser profile so you can sign in to sites (Product Hunt, Reddit...) ahead of time. Logins are remembered.
  - **Start session:** opens the queued sites one by one by priority and saves the post link when you have posted (with Undo).
  - **Close browser:** closes the app's browser window.

## 7. Link monitor

- **Links are added automatically** when you mark a task as posted.
- **Add link** by hand for links placed earlier: the page URL, the target URL and the expected anchor.
- **Every check reports:**
  - whether the page is live;
  - whether the link is still on the page;
  - the `rel` attribute: dofollow, nofollow, ugc or sponsored;
  - the actual anchor text.
- **Automatic re-checks** run on the interval set in Settings. **Check all** runs them now.
- **A link was removed or turned nofollow:** contact the site, or replace it with another site.

## 8. Dashboard

Totals for links placed, live, dofollow and tasks to post; below, a card per project with queue progress and drafts.
Worth a look every week.

## 9. Suggested routine

| When | What to do |
|---|---|
| **First week** | Set up AI, write a detailed project, fetch DR, put 20 to 40 sites in the queue |
| **Every week** | Generate and edit 3 to 5 posts, open the sites, post, mark as posted |
| **Every week** | Review the Link monitor, deal with broken or nofollow links |
| **Every month** | Check the Dashboard, drop site types that do not work, add new sites from your industry |

## 10. FAQ

- **"Save and test" returns 401:** wrong or expired key. **429:** free-tier limit reached; wait a bit and try again.
- **Nothing happens on "Open" (web):** the browser blocked a pop-up. Allow pop-ups for the app's address.
- **The post was not copied (web):** the browser has not allowed clipboard access. Allow it when asked, or copy from **Edit post**.
- **Chrome does not load the extension (desktop):** Brave and Edge load it automatically; Chrome needs it added once, see
  Settings → Browser extension.
- **Windows warns during installation:** the installer is not code-signed yet; click **More info**, then **Run anyway**.
- **Where is my data:** Windows `%APPDATA%\BacklinkBuilder`, macOS `~/Library/Application Support/BacklinkBuilder`,
  Linux `~/.config/BacklinkBuilder`; the web version uses the `data/` folder next to the code. Back this folder up.

---

## Web version (for administrators)

Needs Node.js 22 or later and pnpm 10. Install Chromium (`/usr/bin/chromium`) for PDF export.

```bash
pnpm install
pnpm typecheck && pnpm test
pnpm build:web          # builds out/web (interface) and out/server/index.cjs (server)
PORT=8096 HOST=127.0.0.1 NODE_ENV=production node out/server/index.cjs
```

**Security, read before exposing it to the Internet:**
- The server **has no login of its own**: anyone who reaches the port can use all data and keys. Listen on `127.0.0.1`
  only and put a reverse proxy **with authentication** and HTTPS in front of it (for example Caddy `forward_auth`,
  oauth2-proxy or Cloudflare Access).
- Every API call must carry the `x-bb-web: 1` header and is refused when it comes from another site, against cross-site
  request forgery (CSRF).
- The `data/` folder holds the SQLite database (including API keys) and `.secret-key` (the password encryption key). Set
  permissions to `700`, back it up regularly, never commit it.

**Environment variables:**

| Variable | Meaning |
|---|---|
| `PORT`, `HOST` | Port and listen address (keep `127.0.0.1`) |
| `BB_USER_DATA` | Data folder, `./data` by default |
| `BB_VERSION` | Version label shown in the sidebar |
| `GEMINI_API_KEY`, `OPENAI_API_KEY`, `AHREFS_API_KEY`... | Optional; keys can be entered in Settings instead |

**Run as a systemd service (example):**

```ini
[Unit]
Description=Backlink Manager (web)
After=network.target

[Service]
WorkingDirectory=/path/to/source
Environment=PORT=8096 HOST=127.0.0.1 NODE_ENV=production
ExecStart=/usr/bin/env node out/server/index.cjs
Restart=always
UMask=0077

[Install]
WantedBy=multi-user.target
```

**Updating:** pull the new code, run `pnpm install && pnpm build:web`, then restart the service. Logs:
`journalctl -u <service-name> -f`.

**Differences from the desktop app:**
- **Open** opens the submit page in a new tab and copies the post; there is no form-filling extension yet.
- No **Start session**, **Login window** or **Close browser**.
- Do not run the desktop app and the web version on the same data folder at the same time.
