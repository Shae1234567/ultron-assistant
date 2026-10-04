# Getting started

This guide takes you from nothing to talking with Ultron, one step at a time. It takes about 10 minutes. If something on your screen doesn't match this guide, see [Troubleshooting](TROUBLESHOOTING.md).

**Contents**

1. [What you need](#1-what-you-need)
2. [Download the installer](#2-download-the-installer)
3. [Install it (and the "Windows protected your PC" message)](#3-install-it)
4. [The first start](#4-the-first-start)
5. [The setup screen](#5-the-setup-screen)
6. [Get a key for your AI](#6-get-a-key-for-your-ai)
7. [Your first conversation](#7-your-first-conversation)
8. [What to set up next](#8-what-to-set-up-next)
9. [Updating to a new version](#9-updating-to-a-new-version)
10. [Uninstalling](#10-uninstalling)

---

## 1. What you need

| | Needed? | Details |
|---|---|---|
| **Windows 10 or Windows 11, 64-bit** | Yes | Ultron is a Windows app. It does not run on macOS, Linux, Chromebooks or phones. |
| **About 1.5 GB of free disk space** | Yes | The app is about 375 MB. On its first start it also downloads a web browser for its agents, about 700 MB once unpacked. |
| **An internet connection** | Yes | For the AI (unless you use a local model), web research, apps and news. |
| **An AI to run on** | Yes | One of: a **free Gemini key** (easiest), a Claude key, a key for an OpenAI-compatible service, or a local model through Ollama. Section 6 shows how to get each. |
| **A microphone** | No | Only for talking to Ultron. You can always type instead. |
| **8 GB of RAM or more** | Recommended | 16 GB and a graphics card with at least 6 GB of memory if you want a local (offline) AI model. |
| **An adult's okay** | If you're under 18 | Some services (Discord developer apps, Spotify developer apps, paid AI accounts) need a parent or guardian to agree to their terms. |

You **don't** need Node.js, Python, Git or programming skills to use Ultron. Those are only for [building it from source](BUILDING.md) or for the optional [add-ons](ADD-ONS.md).

---

## 2. Download the installer

1. Go to **https://github.com/Shae1234567/ultron-assistant/releases/latest**.
2. Scroll down to the **Assets** section at the bottom of the release.
3. Click **`Ultron-Setup-<version>.exe`** (for example `Ultron-Setup-1.1.0.exe`). It's about 96 MB.
   - Don't download "Source code (zip)" or "Source code (tar.gz)". Those are the code files, not the app.
4. Your browser may ask whether to keep the file, because it's an `.exe` from the internet. Choose **Keep** (in Edge: **...** → **Keep**, then **Keep anyway**).

---

## 3. Install it

1. Open your **Downloads** folder and double-click **`Ultron-Setup-<version>.exe`**.
2. **"Windows protected your PC"** will probably appear on a blue screen. This is normal for apps that aren't code-signed, because a signing certificate costs hundreds of dollars a year. It doesn't mean a virus was found.
   - Click **More info** (small underlined text).
   - Click **Run anyway**.
3. The installer runs by itself. There are no questions to answer, and it doesn't need administrator rights. It installs only for your Windows user, in `C:\Users\<you>\AppData\Local\Programs\ultron`.
4. It adds a **desktop shortcut** and a **Start menu** entry called **Ultron**, then opens Ultron.

> Your antivirus might also scan or briefly hold the installer the first time. Let it finish. If it blocks the file outright, see [Troubleshooting → The installer is blocked](TROUBLESHOOTING.md#the-installer-is-blocked-or-deleted).

---

## 4. The first start

1. A **start-up screen** appears with a glowing hexagon and a checklist: **Memory vault, Settings, Brain, Voice (TTS)**. Each line turns to **OK** or shows a warning. This takes a few seconds.
   - **BRAIN** shows a warning until you've chosen an AI. That's expected on the first start.
2. In the background, Ultron starts downloading the browser its agents use (a few hundred MB). You don't need to do anything. Web tasks wait for it to finish.
3. The **"Welcome to Ultron"** setup screen opens.

---

## 5. The setup screen

![The first-run setup screen](images/first-run-setup.png)

The setup has three parts. Everything can be changed later in **Settings**.

### Part 1: About you

| Field | What to put | Why |
|---|---|---|
| **What should Ultron call you?** | Your first name or a nickname. | Ultron greets you and refers to you by this name. |
| **Your city** | For example `Toronto, Canada`. A city and country is enough; no street address. | Used for the weather and to judge which news affects you. |
| **Interests** (optional) | A few words separated by commas, like `soccer, history, coding`. | Helps Ultron pick relevant news and examples. |
| **Age** | **UNDER 18** or **18 OR OVER**. | Under 18 turns on two protections (see below). It starts on UNDER 18. |

**What "Under 18" changes:**
- Ultron stays a tool. It won't act as a companion, friend or therapist, and points you to real people for emotional topics.
- It won't write finished schoolwork for you to hand in. It teaches, outlines, quizzes and explains instead, and says plainly that it's doing that.

### Part 2: Your AI

Ultron needs an AI model to think with. Click one of the five buttons:

| Button | What it means |
|---|---|
| **AUTOMATIC** | Uses the first AI you've given a key for, in this order: Gemini, then Claude, then OpenAI-compatible. If Ollama is installed, the local model is the backup. |
| **GEMINI** | Google's Gemini. **Free key, the easiest start.** |
| **CLAUDE** | Anthropic's Claude. Paid per use. |
| **OPENAI-COMPATIBLE** | OpenAI, OpenRouter, Groq, DeepSeek, or LM Studio on your own PC. |
| **LOCAL ONLY** | A model running on your own PC through Ollama. Free and private, but needs a strong PC and is less capable. |

When you click one, its fields appear underneath (a key box, and sometimes a model box). **Section 6** explains how to get the key.

> **Not sure? Pick GEMINI.** It's free and takes two minutes.

### Part 3: Your apps (optional)

This only explains how apps work. You can connect apps now with **Finish and open the Apps panel**, or later. See [Apps and integrations](APPS-AND-INTEGRATIONS.md).

Under it, a note reminds you that you can rename the assistant, change how it talks and pick its colours later in **Settings → Personalize** (see [Personalize](PERSONALIZE.md)).

### Finishing

- **Finish** saves everything and checks your key with the AI service. If the key is wrong, a red message appears at the bottom and the setup stays open so you can fix it.
- **Skip for now** closes the setup with nothing chosen. You can set everything in **Settings** later, or run the setup again from **Settings → Brain → Run the first-time setup again**.

---

## 6. Get a key for your AI

A **key** (or "API key") is a long password-like code that lets Ultron use an AI service on your account. **Treat it like a password: never post it or send it to anyone.** Ultron stores it encrypted on your PC.

### Gemini (free, recommended)

1. Go to **https://aistudio.google.com/apikey**.
2. Sign in with a Google account.
   - If it asks you to accept the Gemini API terms, read them and accept. If you're under 18, check with a parent; Google's terms have age rules that depend on your country.
3. Click **Create API key** (if asked, pick or create a project; the default is fine).
4. Click **Copy**. The key starts with `AIza`.
5. In Ultron's setup: choose **GEMINI**, paste the key into **Gemini API key**, and press **Finish**.

The free tier has limits per minute and per day. When a limit is reached, Ultron tells you, and switches to another AI if you've set one up. [AI providers](AI-PROVIDERS.md#gemini) explains the limits and the paid option.

### Claude, OpenAI-compatible, or a local model

Each has its own step-by-step section in **[AI providers](AI-PROVIDERS.md)**:

- [Claude (Anthropic)](AI-PROVIDERS.md#claude-anthropic): paid. Needs an Anthropic Console account with credit.
- [OpenAI-compatible](AI-PROVIDERS.md#openai-compatible-services): OpenAI, OpenRouter, Groq, DeepSeek, or LM Studio.
- [Local model (Ollama)](AI-PROVIDERS.md#local-model-ollama): free and offline, with no key.

---

## 7. Your first conversation

![Ultron's main screen](images/main-screen.png)

1. Click the long box at the bottom that says **"Type a command for Ultron..."**.
2. Type something and press **Enter**. For example:
   - `What's the weather like today?`
   - `What is 15% of 240?`
   - `Remind me at 7 pm to pack my bag.`
3. Ultron's reply appears in the **Transcript** at the bottom, and it reads the reply out loud.
4. For bigger jobs, watch the **Team** tab on the right. It shows which agents are working and what they're doing.

**To talk instead of typing:** hold the **Space bar** (while you're not typing in a box), speak, and let go. The first time, Ultron downloads its speech-recognition model, which takes a minute. Details are in [Using Ultron → Voice](USING-ULTRON.md#voice).

**When Ultron wants to do something important** (send an email, delete a file, post a message), an **approval card** appears. Nothing happens until you press **Approve**. Press **Deny** or **Esc** to say no.

---

## 8. What to set up next

All of these are optional:

| What | Why | Guide |
|---|---|---|
| **Connect your apps** (Gmail, Calendar, Docs, Notion, GitHub...) | So Ultron can read your email, add calendar events, create documents and more. | [Apps and integrations](APPS-AND-INTEGRATIONS.md) |
| **Your school's D2L Brightspace** | "What's due this week?", grades, announcements. | [Apps → D2L](APPS-AND-INTEGRATIONS.md#d2l-brightspace-school) |
| **Your own Discord bot** | Let Ultron manage a Discord server you own. | [Apps → Discord](APPS-AND-INTEGRATIONS.md#discord-your-own-bot) |
| **News** | The Intelligence feed on the left shows headlines that matter to you. | [Using Ultron → Intelligence feed](USING-ULTRON.md#the-intelligence-feed-left) |
| **Voice and wake word** | Talk to Ultron, or say "Ultron" to wake it. | [Using Ultron → Voice](USING-ULTRON.md#voice) |
| **Start with Windows** | Reminders fire even before you open Ultron. | [Settings → Startup & backup](SETTINGS.md#startup--backup) |
| **Add-ons** | An autonomous browser agent, YouTube transcripts, a second memory, 170 expert guides. | [Add-ons](ADD-ONS.md) |
| **Make it yours** | Rename it (the name becomes the wake word), choose how it talks, pick its colours. | [Personalize](PERSONALIZE.md) |

---

## 9. Updating to a new version

1. Go to **https://github.com/Shae1234567/ultron-assistant/releases/latest** and download the newest `Ultron-Setup-<version>.exe`.
2. **Close Ultron completely.** Clicking ✕ only hides it to the system tray (the small icons next to the clock), so right-click the Ultron icon there and choose **Quit**.
3. Run the new installer. It replaces the old version.

**Your settings, keys, memory, tasks and conversation are kept.** They live in separate folders that the installer doesn't touch.

To see which version you have, look at the top-left corner of Ultron: **COMMAND CENTER v1.1** means version 1.1.x. The [Releases page](https://github.com/Shae1234567/ultron-assistant/releases) lists what changed in each version.

---

## 10. Uninstalling

1. Quit Ultron: right-click its tray icon → **Quit**.
2. Open Windows **Settings → Apps → Installed apps**, find **Ultron**, click **...** → **Uninstall**.

Uninstalling removes the app but **keeps your data**, in case you reinstall. To remove everything, also delete these folders after uninstalling. Type each path into the File Explorer address bar.

| Folder | What's in it |
|---|---|
| `%APPDATA%\Ultron` | Settings, encrypted keys, tasks, conversation, the agents' saved website logins |
| `%USERPROFILE%\Ultron Vault` | Ultron's memory: notes, journal, research. **Copy it somewhere first if you want to keep it.** |
| `%USERPROFILE%\UltronTools` | Only if you installed the [add-ons](ADD-ONS.md) |
| `%LOCALAPPDATA%\ms-playwright` | The agents' browser. Other programs that use Playwright may share this folder; leave it if you're unsure. |

Also disconnect any apps you connected, in your Composio account at [dashboard.composio.dev](https://dashboard.composio.dev), and delete any API keys you made that you don't need any more (at the AI provider's website).
