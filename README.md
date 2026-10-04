<p align="center"><img src="public/ultron-logo-512.png" width="160" alt="Ultron logo"></p>

# ULTRON

**A desktop AI command center for Windows.** An animated HUD you talk to, with a team of seven AI agents behind it. They work in parallel: they browse the web, research, work with your files (asking first), open your apps and games, run your connected apps, and remember what matters.

You bring the AI. Ultron runs on your choice of:

- **Google Gemini:** a free key, and the easiest start.
- **Claude (Anthropic).**
- **An OpenAI-compatible service:** OpenAI, OpenRouter, Groq, DeepSeek, or LM Studio on your own PC.
- **A local model through Ollama:** free and private.

You choose which apps it may use, and you can make it yours: **rename it, pick its personality, and choose its colours.**

> Windows 10 or 11 (64-bit). Some features (PC control, Spotify control, secure key storage) are Windows-only.

![Ultron's main screen](docs/images/main-screen.png)

---

## Documentation

New here? Start with **Getting started**: it takes you from download to your first conversation in about 10 minutes.

| Guide | What's in it |
|---|---|
| **[Getting started](docs/GETTING-STARTED.md)** | What you need, downloading, the "Windows protected your PC" message, the setup screen, getting a free AI key, your first conversation, updating, uninstalling. |
| **[AI providers](docs/AI-PROVIDERS.md)** | Gemini, Claude, OpenAI / OpenRouter / Groq / DeepSeek / LM Studio, and local models with Ollama: step-by-step keys, costs, limits, which to pick. |
| **[Using Ultron](docs/USING-ULTRON.md)** | A tour of the screen, typing and voice, the team, approvals, tasks, files, memory, shortcuts, and things to try. |
| **[Personalize](docs/PERSONALIZE.md)** | Give it another name (and wake word), choose how it talks (assistant, kind, blunt and sarcastic, hype coach... or your own), and pick its colours. |
| **[Settings](docs/SETTINGS.md)** | Every setting explained, with recommended combinations. |
| **[Apps and integrations](docs/APPS-AND-INTEGRATIONS.md)** | Gmail, Calendar, Docs, Notion, GitHub and more through Composio; school D2L; your own Discord bot; Spotify; website logins; opening apps and games. |
| **[Add-ons](docs/ADD-ONS.md)** | Optional extras: an autonomous browser agent, YouTube transcripts and RSS, a second memory, 170 expert guides and brainstorming techniques. |
| **[Privacy and safety](docs/PRIVACY-AND-SAFETY.md)** | What's stored, what leaves your PC, what it asks before doing, what it never does, under-18 protections, a note for parents. |
| **[Troubleshooting](docs/TROUBLESHOOTING.md)** | Fixes by symptom: installing, the AI, voice, web, apps, files, reminders, speed, starting over. |
| **[Building from source](docs/BUILDING.md)** | For developers: running from code, tests, packaging, the project layout, adding tools. |

---

## What it does

- **Talks and listens.** Type, or hold <kbd>Space</kbd> to speak (speech recognition runs on your PC). Say its name to wake it, if you turn that on. It answers out loud.
- **A team of seven.** One lead and seven specialists:

  | Agent | Job |
  |---|---|
  | Athena | Plans and thinks |
  | Argus | Research and browsing |
  | Hephaestus | Your PC, files, apps and games |
  | Hermes | Your connected apps |
  | Chronos | Tasks and reminders |
  | Mnemosyne | Memory |
  | Daedalus | Builds on websites |

  The lead brings in whoever a job needs. Their work shows live in the HUD.
- **Make it yours.** Rename it ("Jarvis", "Friday"...), and the name is also its wake word. Choose a personality: the default dry wit, a polite personal assistant, kind and friendly, blunt and sarcastic, a hype coach, a calm mentor, or one you describe yourself. Pick a colour theme, or any two colours of your own. [How →](docs/PERSONALIZE.md)
- **Memory.** Everything important goes into a Markdown vault on your PC (`~/Ultron Vault`, which you can open in Obsidian). Each fact records where it came from. You can correct or delete anything.
- **Your apps, your choice.** Gmail, Google Calendar, Docs, Sheets, Drive, Notion, GitHub, Canva, Figma, YouTube, Instagram and more, through [Composio](https://composio.dev). You connect only the ones you want.
- **Opens your apps and games:** "open Chrome", "open Discord", "open Steam", "open Minecraft", "launch Rocket League". It finds anything in your Start menu, Microsoft Store apps and your Steam library.
- **Research and the web.** A hidden browser reads pages, searches, and writes cited research briefs.
- **Checks its own work.** It computes numbers instead of guessing them, checks citations against their sources, and says plainly when it doesn't know.
- **Tasks and reminders**, with Windows notifications.
- **School:** what's due, grades and announcements from your school's **D2L Brightspace**.
- **Your own Discord bot.** It can manage channels, roles and messages in a server you own.
- **Spotify on this PC:** play, pause, skip, and "what's playing". This works with Spotify Free.
- **Optional add-ons:** an autonomous browser agent (browser-use), YouTube transcripts and RSS feeds, a second learning memory (Hindsight), and 170 science and brainstorming guides the agents look up by themselves.

**It asks before it does anything that matters:** sending, posting, deleting, or changing files or settings. It never types your passwords, buys anything, creates accounts, or tries to get past CAPTCHAs. [Details →](docs/PRIVACY-AND-SAFETY.md)

---

## Install it on a new computer (quick version)

The full walkthrough with every screen is in **[Getting started](docs/GETTING-STARTED.md)**.

1. Go to **[Releases](https://github.com/Shae1234567/ultron-assistant/releases/latest)** and download **`Ultron-Setup-<version>.exe`** from **Assets** (not "Source code").
2. Run it. It installs for your Windows user only, needs no admin rights, and asks no questions.
3. **"Windows protected your PC"?** The installer isn't code-signed (certificates cost money). Click **More info → Run anyway**. All the code is in this repository if you want to check it.
4. Ultron opens. In the background it downloads the browser its agents use (Chromium, about 700 MB once unpacked).
5. The **setup screen** asks your name, city and age, and which AI to use:

   | Choice | Where to get a key | Cost |
   |---|---|---|
   | **Gemini** (recommended to start) | [aistudio.google.com/apikey](https://aistudio.google.com/apikey): sign in with Google, then **Create API key** | Free tier, with daily limits |
   | **Claude** | [console.anthropic.com](https://console.anthropic.com/settings/keys) | Pay per use, so the account needs credit |
   | **OpenAI-compatible** | OpenAI: [platform.openai.com/api-keys](https://platform.openai.com/api-keys) · OpenRouter: [openrouter.ai/keys](https://openrouter.ai/keys) (some models are free) · Groq: [console.groq.com/keys](https://console.groq.com/keys) · DeepSeek · or **LM Studio** on your PC (no key) | Depends on the service |
   | **Local (Ollama)** | No key. Install [Ollama](https://ollama.com/download), then Settings → *Local model setup* → download `qwen3.5:4b` (3.4 GB) | Free, but needs a decent graphics card (6 GB or more) and is much less capable |

   Step-by-step for each: [AI providers](docs/AI-PROVIDERS.md). Keys are checked when you press **Finish** and stored encrypted by Windows on your PC.
6. Optional next steps: [connect your apps](docs/APPS-AND-INTEGRATIONS.md), [sign in to D2L](docs/APPS-AND-INTEGRATIONS.md#d2l-brightspace-school), [set up your Discord bot](docs/APPS-AND-INTEGRATIONS.md#discord-your-own-bot), [install add-ons](docs/ADD-ONS.md), [personalize it](docs/PERSONALIZE.md).

**Updating:** quit Ultron from its tray icon (**Quit Ultron**), download the newest installer and run it. Your settings, keys, memory and tasks are kept.

---

## Things to try

- "What's the weather this weekend, and should I bring a jacket to practice on Saturday?"
- "Research the causes of the fall of the Roman Empire and give me a cited brief."
- "What's due this week on D2L?" (after signing in to your school's D2L)
- "Quiz me on World War I, one question at a time."
- "I need ideas for a name for my YouTube channel." (It brainstorms with a real technique.)
- "Remind me at 7 pm to pack my bag."
- "Open Spotify and play some lo-fi." / "Open Steam."
- "Tidy up my Downloads folder." (It shows the plan and asks before it moves anything.)
- "Draft an email to my coach saying I'll be late." (It asks before sending.)

More in [Using Ultron](docs/USING-ULTRON.md#things-to-try).

---

## Privacy in short

- **On your PC:** settings, encrypted keys, tasks, the conversation, and your memory vault. Speech recognition runs locally too.
- **Leaves your PC:** what you ask goes to the AI provider you chose (nothing, with a local model); app requests go through Composio to the apps you connected; web research visits websites.
- **Ultron has no server and collects nothing.**

Full details: [Privacy and safety](docs/PRIVACY-AND-SAFETY.md).

---

## Build from source (developers)

```powershell
git clone https://github.com/Shae1234567/ultron-assistant.git
cd ultron-assistant
npm install          # also downloads Playwright's Chromium
npm run dev          # the app, with hot reload
npm test             # the test suite (vitest)
npm run package      # installer in release\
```

Requirements, safe test profiles, the project layout and how to add tools: [Building from source](docs/BUILDING.md).

---

## Problems?

See **[Troubleshooting](docs/TROUBLESHOOTING.md)**. Still stuck? [Open an issue](https://github.com/Shae1234567/ultron-assistant/issues) with your Ultron version, which AI you use, and what happened. Never post your keys.

---

## Credits

Built with:
- [Electron](https://www.electronjs.org), [React](https://react.dev) and [Vite](https://vitejs.dev);
- [Playwright](https://playwright.dev) and [Mozilla Readability](https://github.com/mozilla/readability);
- [QuickJS](https://github.com/justjake/quickjs-emscripten), [mathjs](https://mathjs.org), the [CortexJS Compute Engine](https://cortexjs.io/compute-engine/) and [MiniSearch](https://github.com/lucaong/minisearch);
- [Transformers.js](https://github.com/xenova/transformers.js) with OpenAI's Whisper for on-device speech recognition;
- [Composio](https://composio.dev);
- the [Anthropic SDK](https://github.com/anthropics/anthropic-sdk-typescript) and [Google Gen AI SDK](https://github.com/googleapis/js-genai).

The optional add-ons are MIT-licensed projects by their authors, linked in [Add-ons](docs/ADD-ONS.md).

## License

[MIT](LICENSE). Use it, change it, share it.
