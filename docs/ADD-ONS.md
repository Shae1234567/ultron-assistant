# Add-ons

Optional open-source projects that give the agents extra abilities. **Ultron works fine without them.** You don't have to name an add-on when you ask: Ultron picks the right one by itself from what you ask.

**Contents**

1. [What each add-on does](#what-each-add-on-does)
2. [Before you install](#before-you-install)
3. [Install them](#install-them)
4. [Check they work](#check-they-work)
5. [Browser agent (browser-use)](#browser-agent-browser-use)
6. [YouTube and RSS (Agent-Reach)](#youtube-and-rss-agent-reach)
7. [Memory (Hindsight)](#memory-hindsight)
8. [Skills: science guides and lateral thinking](#skills-science-guides-and-lateral-thinking)
9. [Updating and removing](#updating-and-removing)
10. [Problems](#problems)

---

## What each add-on does

| Part | Add-on | What you get | Size on disk (roughly) |
|---|---|---|---|
| `browser` | [browser-use](https://github.com/browser-use/browser-use) | An autonomous browser agent for long, many-step look-ups on **one** website. | 240 MB |
| `youtube` | yt-dlp and feedparser, as used by [Agent-Reach](https://github.com/Panniantong/Agent-Reach) | Reads what's **said in YouTube videos** (transcripts) and **news/blog RSS feeds**. | 35 MB |
| `memory` | [Hindsight](https://github.com/vectorize-io/hindsight) | A second, **learning memory** beside the vault, running on your PC. | 600 MB |
| `skills` | [Scientific Agent Skills](https://github.com/K-Dense-AI/scientific-agent-skills) and [Lateral Thinking](https://github.com/danium/lateral-thinking) | About **170 expert guides** (science, data, maths) plus **8 brainstorming techniques** the agents look up by themselves. | 500 MB |

All of them are MIT-licensed projects by their own authors. They are installed in **your user folder only** (`%USERPROFILE%\UltronTools`), each in its own isolated Python environment with tested, pinned versions. Nothing is installed system-wide, and no admin rights are needed.

---

## Before you install

You need:

1. **uv**, a small Python installer. It downloads Python 3.12 by itself, so you don't need Python installed. In PowerShell:

   ```powershell
   winget install --id astral-sh.uv -e
   ```

   Then **close PowerShell and open a new window** (so it finds `uv`).

   No `winget`? Get uv from [docs.astral.sh/uv](https://docs.astral.sh/uv/getting-started/installation/).

2. **For YouTube transcripts:** [Node.js](https://nodejs.org) (the LTS version). yt-dlp uses it to read YouTube.
3. **For Hindsight memory:** [Ollama](https://ollama.com/download) with a local model, set up as in [AI providers → Local model](AI-PROVIDERS.md#local-model-ollama), and about **1 GB of free RAM** while it runs.
4. About **1.5 GB of free disk space** for everything, and an internet connection.

---

## Install them

1. Download the installer script: open [`install-addons.ps1`](https://github.com/Shae1234567/ultron-assistant/raw/main/scripts/install-addons.ps1), and if your browser shows the text, press **Ctrl+S** to save it (keep the name `install-addons.ps1`), for example in your Downloads folder.
2. Open **PowerShell** in that folder: in File Explorer, open the folder, click the address bar, type `powershell` and press **Enter**.
3. Run it:

   ```powershell
   powershell -ExecutionPolicy Bypass -File install-addons.ps1
   ```

   `-ExecutionPolicy Bypass` lets this one script run without changing any Windows setting. You can read the script first in Notepad; it's short.

4. To install **only some** parts, list them after the file name:

   ```powershell
   powershell -ExecutionPolicy Bypass -File install-addons.ps1 youtube skills
   ```

   The parts are `browser`, `youtube`, `memory` and `skills`.

5. Wait until it finishes. Each part prints `== name -> folder` as it starts. It takes 5 to 15 minutes for everything, depending on your internet.
6. **Restart Ultron** (tray icon → **Quit Ultron**, then open it again).

You can run the script again any time: it checks the Python parts and finishes anything missing, and it skips skill libraries that are already there ("already there - delete the folder to reinstall").

---

## Check they work

Open **APPS** → **ADD-ONS - OPEN-SOURCE PROJECTS ULTRON USES**. Each add-on shows whether it's installed, with a one-line description. Then try:

| Add-on | Ask |
|---|---|
| YouTube | "What does this video say about training? https://www.youtube.com/watch?v=..." |
| RSS | "What's new on the NASA blog feed?" |
| Skills | "Explain how to analyse my experiment's results with a t-test." |
| Lateral thinking | "I'm stuck on a name for my channel, give me fresh ideas." |
| Browser agent | "Go through the first 3 pages of results on books.toscrape.com and list the 5 cheapest books." |
| Hindsight | Talk normally for a while, then "What do you know about my training?" |

In the **Team** tab's activity log you can see when an add-on was used.

---

## Browser agent (browser-use)

An autonomous agent that works through a long job on **one website**: many pages, menus and filters, while you watch or do something else.

- **When Ultron uses it:** for many-step look-ups on one site, when your AI is a cloud one (Gemini, Claude or OpenAI-compatible). Small local models can't drive it well, so it's rarely picked with LOCAL ONLY. Building things, typing into editors, and anything on a signed-in site stay with Daedalus.
- **How it's kept safe:**
  - it uses a **fresh browser signed in to nothing** (not your logins, not the agents' saved logins);
  - it **stays on one site** and **never downloads** files;
  - it can only **read and look**, never buy, post or create accounts, and it never gets past CAPTCHAs.
- **Asking first:** by default it runs without asking (it's read-only). To be asked before every run, turn on **Ask me before the browser agent runs** in the Add-ons section.

---

## YouTube and RSS (Agent-Reach)

- **YouTube:** paste a video link and ask about it. Ultron reads the video's details and its transcript (what's said in it), and for long videos focuses on what you asked. It works on videos that have captions (most do, including automatic ones).
- **RSS:** give it a feed address (most news sites and blogs have one), or ask for a site's latest posts.
- Only these two are set up. Agent-Reach's login-based channels (X/Twitter, Reddit, Instagram...) are **not** used, because they need your account cookies and break those sites' rules.
- Needs **Node.js** for YouTube (yt-dlp uses it to read YouTube's player).

---

## Memory (Hindsight)

A second long-term memory beside the vault. The vault keeps notes; Hindsight learns connections between facts over time and recalls them by meaning ("what do you know about my training?" also finds things you said about the gym).

- It runs **entirely on your PC**, using your **local Ollama model**, so it never sends your memories anywhere.
- It costs about **1 GB of RAM** while it's on, and it starts with your first message after Ultron opens.
- Turn it on or off with **Hindsight memory - ON / Turn on Hindsight memory** in the Add-ons section. When it's off, the vault still works as normal.
- It needs Ollama running with a downloaded model.

---

## Skills: science guides and lateral thinking

**Scientific Agent Skills** is a library of about 170 step-by-step guides by experts (statistics, chemistry, biology, data analysis, maths, writing papers...). When a request matches one, the agents read the guide and follow it.

**Lateral Thinking** adds 8 of Edward de Bono's creative-thinking techniques (Six Thinking Hats, Random Entry, Provocation and others). When you want ideas, are stuck, or are weighing a decision, Ultron picks a technique and works through it with you, instead of just listing obvious ideas.

Both are plain text guides: nothing runs on your PC.

---

## Updating and removing

- **Update:** delete the add-on's folder (see below) and run the script again for that part. The script installs the versions tested with this release of Ultron.
- **Remove one:** quit Ultron, then delete its folder:

  | Add-on | Folder |
  |---|---|
  | browser-use | `%USERPROFILE%\UltronTools\py\browser-use` |
  | YouTube and RSS | `%USERPROFILE%\UltronTools\py\agent-reach` |
  | Hindsight | `%USERPROFILE%\UltronTools\py\hindsight` |
  | Skills | `%USERPROFILE%\UltronTools\skills\scientific-agent-skills` and `...\skills\lateral-thinking` |

- **Remove all:** delete `%USERPROFILE%\UltronTools`.
- **uv** can be removed with `winget uninstall astral-sh.uv`.

To install add-ons somewhere else, set the environment variable `ULTRON_TOOLS_DIR` to that folder before running the script and before starting Ultron.

---

## Problems

| Problem | Fix |
|---|---|
| "uv is not installed" | Install it (see [Before you install](#before-you-install)) and open a **new** PowerShell window. |
| "running scripts is disabled on this system" | You ran `.\install-addons.ps1` directly. Use the full command with `powershell -ExecutionPolicy Bypass -File ...`. |
| The script can't find the file | Run PowerShell in the folder where you saved it, or give the full path, like `-File "$HOME\Downloads\install-addons.ps1"`. |
| Downloads are very slow or fail | Run it again; it continues where it stopped. Antivirus scanning can slow down the first install. |
| The Add-ons section says "not installed" after installing | Restart Ultron completely (tray → **Quit Ultron**). |
| YouTube transcripts fail | Install Node.js, restart Ultron. Some videos have no captions at all; Ultron says so. |
| Hindsight says it isn't running | Start Ollama (it has a tray icon too) and check a model is downloaded. Then send a message. |
| Hindsight uses too much memory | Turn it off in the Add-ons section. |

More in [Troubleshooting](TROUBLESHOOTING.md).
