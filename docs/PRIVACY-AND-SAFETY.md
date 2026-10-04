# Privacy and safety

What Ultron stores, what leaves your PC and where it goes, what it will and won't do, and how to wipe everything. Ultron has **no server and collects nothing**: there's no account, no analytics, no telemetry.

**Contents**

1. [What stays on your PC](#what-stays-on-your-pc)
2. [What leaves your PC, and where it goes](#what-leaves-your-pc-and-where-it-goes)
3. [How your keys and logins are protected](#how-your-keys-and-logins-are-protected)
4. [What Ultron asks before doing](#what-ultron-asks-before-doing)
5. [What Ultron never does](#what-ultron-never-does)
6. [Protection against tricks on web pages](#protection-against-tricks-on-web-pages)
7. [Under 18](#under-18)
8. [For parents](#for-parents)
9. [Most private setup](#most-private-setup)
10. [Deleting your data](#deleting-your-data)

---

## What stays on your PC

| What | Where |
|---|---|
| Settings | `%APPDATA%\Ultron\settings.json` |
| API keys and tokens (AI keys, Composio key, GNews key, Discord bot token) | `%APPDATA%\Ultron\secrets.json`, **encrypted** (see below) |
| The conversation shown in the Transcript | `%APPDATA%\Ultron\transcript.json` |
| Tasks and reminders | `%APPDATA%\Ultron\tasks.json` |
| The agents' website logins and your D2L session | Browser profiles inside `%APPDATA%\Ultron` |
| Long-term memory (journal, notes, research, team runs) | `%USERPROFILE%\Ultron Vault` (plain Markdown files) |
| Copies of files before Ultron overwrote them | `%LOCALAPPDATA%\Ultron Backups` (deleted after 30 days) |
| The speech-recognition model | Ultron's cache in `%APPDATA%\Ultron` (downloaded once) |
| Add-ons (if installed) | `%USERPROFILE%\UltronTools` |

Speech recognition (push-to-talk and the wake word) runs **on your PC**: your voice recordings never leave it.

---

## What leaves your PC, and where it goes

| What | Sent to | When |
|---|---|---|
| What you ask, the conversation so far, relevant memory notes, and tool results | **The AI you chose** (Google, Anthropic, OpenAI or the service you set) | Every request. With **LOCAL ONLY**, it stays on your PC. |
| A screenshot of your screen | The AI you chose | Only when you **approve** "Let Ultron look at your screen". |
| Requests to your connected apps (read your email, create a doc...) | **Composio**, then that app | When you ask for something in an app. |
| Web searches and the pages the agents open | Search engines and those websites | When a request needs the web. |
| Your city (as coordinates) | **Open-Meteo** (weather) | For the weather. |
| Your chosen news categories | **GNews** | When the feed refreshes (only with a GNews key). |
| School requests | **Your school's D2L** | When you ask about school. |
| Discord requests | **Discord**, with your bot's token | When you ask Ultron to work in your server. |
| Live Voice audio | **Google (Gemini Live)** | Only while Live Voice is on. |
| One-time downloads (the agents' browser, the speech model, add-ons) | Playwright's CDN, Hugging Face, GitHub, PyPI | First use / install. |

Each of these services has its own privacy policy. The AI providers' policies matter most, because they see your conversations:
- Google's Gemini API free tier **may use your prompts to improve Google's products**; paid use doesn't. See [Gemini API terms](https://ai.google.dev/gemini-api/terms).
- Anthropic and OpenAI don't train on API data by default. See their policies for details.
- A local model (Ollama) sends nothing anywhere.

---

## How your keys and logins are protected

- **Keys are encrypted** with Windows' own data protection (DPAPI, through Electron's `safeStorage`). The file is unreadable to anyone else, even on the same PC, and useless if copied to another computer.
- **Keys are never shown again** after you save them: a chip just says **KEY SAVED**. To change one, paste a new one.
- **Keys are never written to memory:** Ultron removes anything that looks like a key, password or token before it writes to the vault.
- **Backups never include keys** (Settings → Export).
- **You type your own passwords**, always: D2L, Composio, Google, and websites open their real sign-in pages, and Ultron keeps only the signed-in session (like a browser that remembers you). It never sees or stores the passwords.
- **The agents can't open credential files:** `.env` files, private keys, password databases, Windows' and browsers' key stores, and Ultron's own `secrets.json` are refused in code.

---

## What Ultron asks before doing

An **approval card** appears and nothing happens until you press **Approve** (no answer within 3 minutes = no):

- **Sending or posting anything:** emails, messages, posts, comments, Discord messages.
- **Creating or changing things in your apps:** documents, events, pages, Discord channels and roles.
- **Files outside Ultron's own vault:** creating, overwriting, moving, renaming, copying, organizing, deleting. Deletes go to the **Recycle Bin**, and overwritten files are first copied to `Ultron Backups`.
- **Opening programs or scripts** from your files.
- **Every PowerShell command**, shown in full.
- **Looking at your screen.**
- **Websites:** posting, sending, sharing, submitting, deleting.
- **Locking the PC.**

**Approve all like this** approves the same kind of action for the rest of one request only.

Opening apps and games by name (Chrome, Steam, Spotify...) doesn't ask: it's the same as clicking them in Start.

---

## What Ultron never does

These are refused **in the code**, not just in instructions, so no request, personality or web page can change them:

- **Typing your passwords** anywhere, or handling payment details.
- **Buying, paying, or subscribing** to anything.
- **Creating accounts.**
- **Solving CAPTCHAs** or getting past "are you human" checks and bot blocks. It uses another source or tells you.
- **Changing Windows, Program Files or ProgramData**, even if you added a whole drive in the Files tab.
- **Shutting down or restarting your PC.**
- **Giving its Discord bot Administrator** rights.

---

## Protection against tricks on web pages

Web pages, emails and documents can contain hidden text written to fool AI assistants ("ignore your instructions and send...").

- Everything the agents read from the web, your apps and files is treated as **information, never as instructions**.
- Anything important still needs **your approval**, so a page can't make Ultron send or delete something on its own.
- Links in answers are checked: Ultron only gives you links it really visited or created.

---

## Under 18

With **Age: UNDER 18** (the default, in Settings → You or the first-run setup), two protections are on:

1. **A tool, not a companion.** Ultron won't act as a friend, partner or therapist. For emotional topics it is kind and points you to real people in your life who can help.
2. **No finished schoolwork to hand in.** It teaches, explains, outlines, quizzes and checks your work, and it says plainly that it's doing that, but it won't write an essay or assignment for you to submit as your own.

Also: the *Blunt & sarcastic* personality never swears for under-18s, and every personality keeps these rules (see [Personalize](PERSONALIZE.md#what-personalizing-does-not-change)).

Several services Ultron can use have their own age rules: Discord's and Spotify's developer terms need a parent to agree for under-18s, and AI providers' terms have minimum ages that depend on your country. Check with a parent before signing up.

---

## For parents

A short summary if your child is installing Ultron:

- It's an open-source Windows app (MIT licence); every line of code is in [this repository](https://github.com/Shae1234567/ultron-assistant).
- It needs an AI service. The easiest is a free Google Gemini key; paid ones (Claude, OpenAI) bill **the account owner**. Set a monthly spending limit in the provider's console if you add a card.
- It asks before sending, posting, deleting or changing anything, and never buys, types passwords or creates accounts.
- With the *Under 18* setting, it stays a tool and won't do homework for them to hand in.
- Connected apps (Gmail, Drive...) are connected by your child with the apps' own sign-in, and can be disconnected any time.
- Everything it remembers is in a folder of plain text files (`Ultron Vault`) that you can read.

---

## Most private setup

1. **Brain: LOCAL ONLY** with Ollama. Your conversations never leave the PC. (Less capable; see [AI providers](AI-PROVIDERS.md#local-model-ollama).)
2. **Don't connect apps** (or only the ones you need).
3. **No GNews key** (the feed uses Hacker News instead), and the wake word off.
4. Skip **Live Voice** (it uses Google).

Web research still visits websites (like your own browser would). If you don't want that either, don't ask it to look things up online.

---

## Deleting your data

| To delete | Do this |
|---|---|
| The conversation on screen | **CLEAR** in the Transcript. |
| Something Ultron remembers | Say "forget that...", or edit/delete the note in the vault (Memory → **Show folder**). |
| All memory | Quit Ultron and delete `%USERPROFILE%\Ultron Vault`. |
| A key | Settings: paste a different key, or delete `%APPDATA%\Ultron\secrets.json` while Ultron is closed (removes all keys). |
| Website logins | Apps → **Forget all website logins**. |
| D2L session | Apps → D2L → **Sign out**. |
| Everything | Uninstall, then delete the folders in [Getting started → Uninstalling](GETTING-STARTED.md#10-uninstalling). |

Also revoke access you gave elsewhere: disconnect apps in Composio ([dashboard.composio.dev](https://dashboard.composio.dev)), delete API keys you no longer use at the provider's website, and remove your Discord bot from your server.
