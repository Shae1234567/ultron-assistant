# Using Ultron

A tour of the screen, how to talk to Ultron, what the team does, and the everyday features. If you haven't installed it yet, start with [Getting started](GETTING-STARTED.md).

> Throughout these docs the assistant is called **Ultron**. If you renamed it in [Settings → Personalize](PERSONALIZE.md), the screen, the replies and the wake word use your name instead. The app itself (Start menu, tray, installer) is always called Ultron.

**Contents**

1. [The screen at a glance](#the-screen-at-a-glance)
2. [Typing to Ultron](#typing-to-ultron)
3. [Voice](#voice)
4. [The team](#the-team)
5. [Approvals: Ultron asks before it acts](#approvals-ultron-asks-before-it-acts)
6. [The Intelligence feed (left)](#the-intelligence-feed-left)
7. [The Systems panel (right): Team, Tasks, Files, System](#the-systems-panel-right-team-tasks-files-system)
8. [Memory](#memory)
9. [The clipboard helper](#the-clipboard-helper)
10. [The command palette (Ctrl+K)](#the-command-palette-ctrlk)
11. [The tray: closing vs. quitting](#the-tray-closing-vs-quitting)
12. [Keyboard shortcuts](#keyboard-shortcuts)
13. [Things to try](#things-to-try)
14. [Tips for better answers](#tips-for-better-answers)

---

## The screen at a glance

![Ultron's main screen](images/main-screen.png)

| Where | What it is |
|---|---|
| **Top bar** | The name, version, clock, which AI is answering (**LINK**, **MODEL**), status lights for each module (**BRAIN, VOICE, MEMORY, APPS, D2L**), and the **APPS**, **MEMORY** and **SETTINGS** buttons. A lit module is working; a dim one is off or not set up. |
| **Left: Intelligence** | Headlines that matter to you. See [the Intelligence feed](#the-intelligence-feed-left). |
| **Centre: the orb** | Ultron's "face". It shows what Ultron is doing: its name when idle, then **LISTENING**, **PROCESSING** or **RESPONDING**. It turns red and says **OFFLINE** if no AI is reachable. Around it: the date and time, which AI is active, the weather, and your next task. |
| **Centre: Voice interface** | Buttons for talking, and a live sound wave of your microphone and Ultron's voice. See [Voice](#voice). |
| **Right: Systems** | Four tabs: **Team**, **Tasks**, **Files** and **System**. See [the Systems panel](#the-systems-panel-right-team-tasks-files-system). |
| **Bottom: Transcript** | The whole conversation, and the box you type in. **CLEAR** empties the transcript on screen (Ultron's long-term memory is not affected). |

The window can be moved by dragging the top bar, and resized from its edges. It remembers its size and position.

---

## Typing to Ultron

1. Click the box at the bottom (**"Type a command for Ultron..."**).
2. Type and press **Enter** (or click **SEND**).
3. The answer appears in the Transcript and is read out loud.

While the team is working, the box says **"The team is working - Stop to interrupt"**. Press **Esc** (or **Abort** in the Voice interface) to cancel the current request. Anything the team already finished stays done; nothing new is started.

You can type normally, the way you'd text a person. Ultron remembers the conversation, so follow-ups like "make it shorter" or "now do the same for Friday" work.

---

## Voice

Ultron can listen in three ways. All of them are optional.

### Push-to-talk (hold Space)

1. The first time, click **LOAD VOICE MODEL** in the Voice interface. Ultron downloads its speech-recognition model (Whisper) once; after that, recognition runs **on your PC, offline**.
2. **Hold the Space bar**, speak, and let go. (Space only works this way when you're not typing in a box.) You can also hold the **HOLD TO TALK** button with the mouse.
3. What you said appears in the Transcript, and Ultron answers.

Press **Esc** to stop Ultron talking or cancel what it's doing.

If nothing happens, Windows may be blocking the microphone: open Windows **Settings → Privacy & security → Microphone** and make sure **Microphone access** and **Let desktop apps access your microphone** are on.

### Wake word ("Ultron")

Turn it on in **Settings → Voice → Enable "Ultron" wake word**. Then say **"Ultron"** (or your custom name, see [Personalize](PERSONALIZE.md)) and Ultron brings its window forward and greets you; then hold Space to give your request.

- It keeps listening in 3-second windows and transcribes them on your PC with Whisper, so it uses some CPU all the time while it's on. Nothing is sent anywhere until you actually ask something.
- It's remembered: if it was on when you quit, it's on again next time.
- A custom name works as the wake word only if Whisper hears it correctly. Short, common-sounding names ("Nova", "Jarvis", "Max") work better than made-up spellings.

### Live Voice (a real-time conversation)

**LIVE VOICE** starts a back-and-forth spoken conversation through Google's Gemini Live, like a phone call. It needs a **Gemini key** (see [AI providers](AI-PROVIDERS.md#gemini)). Click it again to end the conversation. Live Voice is for chatting and quick questions; for real jobs (files, apps, research), use normal typing or push-to-talk so the team can work.

### Ultron's own voice

Ultron reads answers out loud with a Windows voice. Change the voice, pitch and speed in **Settings → Voice**, and press **Test voice** to hear it. To get more voices, install them in Windows: **Settings → Time & language → Speech → Manage voices → Add voices**, then restart Ultron and pick one.

To make Ultron quieter, lower the Windows volume or pick a softer voice. Spoken reminders can be turned off separately (**Settings → Voice → Spoken reminders**).

---

## The team

Ultron isn't one AI: it's a lead plus seven specialists, each with its own tools.

| Agent | Title | What it does |
|---|---|---|
| **Ultron** (or your custom name) | Lead | Talks to you, decides whether a request needs the team, and writes the final answer. |
| **Athena** | Strategist | Plans how the team splits a job, reasons through hard problems, computes numbers in a code sandbox, and reviews the finished work. |
| **Argus** | Researcher | Browses the live web in its own browser: searches, opens pages, scrolls, reads. Sends out "helpers" to cover more ground. |
| **Hephaestus** | Operator | Works on your PC: finds, reads, writes, moves and organizes files; opens apps and games; runs commands (always asking first). |
| **Hermes** | Connector | Works in your connected apps (Gmail, Calendar, Docs, Notion...), your own Discord bot, and D2L. |
| **Chronos** | Timekeeper | Your tasks and reminders; builds study and training plans with real times. |
| **Mnemosyne** | Memory | Recalls what Ultron knows about you before work starts and records what was learned. |
| **Daedalus** | Web Builder | Does things *on* websites that have no connected app: fills forms, builds pages in online editors. |

### Auto vs. Full team

The **Team** tab has a switch, and so does **Settings → Team**:

- **AUTO** (default, recommended): Ultron answers small talk and quick questions itself and sends real jobs to the team. Athena assigns only the specialists the job needs, and they work in parallel.
- **FULL TEAM**: every specialist works on every request. More thorough, but even "hi" takes much longer and uses much more of your AI quota.

### Watching the team work

The **Team** tab shows a card for each agent (**STANDBY**, **WORKING**, **NEEDS YOU**, **DONE**, **FAILED**) with what it's doing right now, and an **ACTIVITY** log below with every step, tool and check. When an agent browses, a live picture of its browser appears; click it to enlarge.

For big jobs, specialists build **helpers** (up to 8 per request), each with its own browser tab. They show up as small chips under their agent's card.

After a team run, the log shows what it cost: model calls, tokens and seconds. Limits per request are in [Settings → Team](SETTINGS.md#team).

---

## Approvals: Ultron asks before it acts

When an agent wants to do something that matters, an **"Authorization required"** card appears in the middle of the screen, showing exactly what will happen (the email text, the file path, the command...). Nothing happens until you answer.

| Button | What it does |
|---|---|
| **Approve** | Does this one action. |
| **Approve all like this** | Approves this action **and any more of the same kind for the rest of this request** (for example, moving 30 files while tidying a folder). It resets for the next request. |
| **Deny** (or **Esc**) | Says no. The agent stops that step and tells you what's left for you. |

If you don't answer within **3 minutes**, it counts as **Deny**. If several approvals are waiting, the card shows "+N more waiting".

What asks first:

- **Files:** creating or changing files outside Ultron's own vault, moving, renaming, copying, organizing, deleting (deletes go to the Recycle Bin), opening programs or scripts.
- **Commands:** every PowerShell command, shown in full before it runs.
- **Apps:** sending email, creating or changing documents, events, pages, posts, Discord changes.
- **Websites:** posting, sending, sharing, submitting, deleting.
- **Your screen:** letting Ultron look at a screenshot of your screen.
- **Locking the PC.**

Some things are **never done**, whatever you approve: typing your passwords, buying or paying, creating accounts, and solving CAPTCHAs or "are you human" checks. See [Privacy and safety](PRIVACY-AND-SAFETY.md).

---

## The Intelligence feed (left)

Headlines picked and summarized for **you**: Ultron looks at your city and interests and adds a short **"WHY THIS MATTERS TO YOU"** to each story.

- **Without a key** it shows **Hacker News** (tech news, free, no limit).
- **With a free GNews key** it shows real world news by category. Get one at [gnews.io/register](https://gnews.io/register), then paste it with the **+** button at the top of the feed, or in **Settings → Intelligence feed**.

GNews's free tier allows **100 requests a day**. Each category you pick costs one request per refresh, and the meter at the top of the feed (**REQ/DAY**) shows how many you've used. Pick categories and the refresh interval in **Settings → Intelligence feed**: the setting shows the projected daily use and turns red if you'd run out. **REFRESH** fetches now.

The **nation** category is United States national news. The categories you pick are the only thing sent to GNews.

---

## The Systems panel (right): Team, Tasks, Files, System

### Team

Described in [The team](#the-team) above.

### Tasks

Ultron's own task list, with reminders.

- **Add a task** by typing in the **New task** box and pressing **Add**, or just tell Ultron: "remind me to study for the science test tomorrow at 6".
- When a reminder is due, you get a Windows notification and (if spoken reminders are on) Ultron says it out loud. **+1H** snoozes it for an hour.
- Important tasks show a **HIGH** tag (say "add a high-priority task..."). **DEL** deletes one task; **CLEAR** removes the finished ones.
- Tasks overdue are shown in red.
- **D2L:** if you've signed in to your school's D2L, a button copies upcoming due dates into your tasks, with a reminder the evening before (see [Apps → D2L](APPS-AND-INTEGRATIONS.md#d2l-brightspace-school)).

Reminders only fire while Ultron is running (open or in the tray). Turn on [Start with Windows](SETTINGS.md#startup--backup) so they always work.

### Files

The folders Ultron knows well.

- Your **user folder** (Documents, Desktop, Downloads, Pictures...) is always in reach for the team, even if it isn't listed here.
- **+ Add folder** adds another folder (for example a second drive, or a school folder on OneDrive). Ultron indexes it so it can search it quickly. You can even pick a whole drive.
- **Search indexed files...** finds files by name.
- The small buttons next to files and folders **Edit** a text file, **Rename** it, or make a **New file here**.
- **x** next to a folder removes it from the list (the folder itself is not touched).

Even in added folders, Ultron never changes Windows, Program Files or ProgramData, never opens credential files (`.env`, keys, password databases), and asks before every change. When it overwrites a file, it first keeps a copy of the old version in `%LOCALAPPDATA%\Ultron Backups` (kept 30 days).

### System

Meters for the **BRAIN**, open **TASKS**, AI requests today (**API/DAY**), **CPU** and **RAM**, plus a live audio spectrum and the status of every part of Ultron (brain, memory, apps, news, D2L, uptime). Shortcuts to **Settings**, **Apps** and **Brain setup**.

---

## Memory

Ultron keeps a long-term memory in a folder of Markdown notes on your PC, the **vault** (`%USERPROFILE%\Ultron Vault` by default). After every message it writes a journal entry and updates topic notes with anything worth remembering: your preferences, your projects, people you mention, and research it did.

Open the **MEMORY** panel (top bar) to:

- **Search memory**: for example "tryouts", "math teacher", "what I said about the history project".
- Read the **Operator profile**: what Ultron always keeps in mind about you. You can edit it and press **Save profile**.
- See **Recently written** notes and what it **Just learned (this session)**.
- **Open in Obsidian** or **Show folder** to see the notes themselves. [Obsidian](https://obsidian.md) is a free notes app that reads this kind of vault nicely, but any text editor works.
- **Move vault...** to keep it somewhere else (for example a synced folder), and **Re-index** if you changed notes by hand.

The stats at the top count **JOURNAL DAYS**, **TOPIC NOTES**, **RESEARCH** briefs, **TEAM RUNS** and the **LAST WRITE**.

Each remembered fact records where it came from (which conversation or which source). Things Ultron isn't sure of go under "Unconfirmed". It never records that something happened (sent, deleted, booked) unless the team's report confirms it did.

**Correcting it:** say "that's wrong, my coach is called Sam" or "forget that I play badminton", or edit the notes yourself. Secrets (keys, passwords, tokens) are filtered out before anything is written.

The optional [Hindsight add-on](ADD-ONS.md#memory-hindsight) adds a second, learning memory on top of the vault.

---

## The clipboard helper

Whenever you copy a piece of text (Ctrl+C) in any app, a small panel pops up in Ultron with four quick actions: **Translate**, **Summarise**, **Explain** and **Fix** (grammar and spelling). Click one and the result appears in the panel, ready to copy. Close it if you don't need it. The copied text stays on your PC; it only goes to your AI when you click an action.

---

## The command palette (Ctrl+K)

Press **Ctrl+K** anywhere in Ultron to open a search box with every command: open Settings, Memory, Apps or Brain setup; switch the right-hand tab; import D2L deadlines into tasks; open the vault in Obsidian; switch team mode; toggle Live Voice. Type a few letters, use the arrow keys, and press **Enter**. **Esc** closes it.

---

## The tray: closing vs. quitting

- Clicking **✕** (or **Close**) only **hides** Ultron to the system tray, the small icons next to the clock. It keeps running so reminders still fire.
- **Right-click the Ultron tray icon** for: **Show Ultron**, **Start with Windows** (on/off), and **Quit Ultron**.
- To fully close it (for example before updating), use **Quit Ultron**.

If you don't see the icon, click the small **^** arrow next to the clock: Windows hides extra tray icons there.

---

## Keyboard shortcuts

| Keys | What it does |
|---|---|
| **Hold Space** | Push-to-talk (when you're not typing in a box) |
| **Esc** | Stop talking / cancel the current request; deny an approval card; close a panel |
| **Enter** | Send what you typed |
| **Ctrl+K** | Command palette |

---

## Things to try

**Everyday**
- "What's the weather this weekend, and do I need a jacket on Saturday?"
- "Remind me at 7 pm to pack my soccer bag."
- "What's 15% of 240?" (computed exactly, not guessed)
- "Open Spotify and play some lo-fi." / "What song is this?" / "Skip it."
- "Open Steam." / "Open Minecraft." / "Open ChatGPT."

**School**
- "What's due this week on D2L?"
- "Quiz me on the causes of World War I, one question at a time."
- "Make me a study plan for my science test on Friday, with times." (Chronos adds the reminders.)
- "Explain photosynthesis like I'm 12, then give me 3 practice questions."

**Research**
- "Research the fall of the Roman Empire and give me a cited brief."
- "What's going viral on YouTube and Reddit this week?"
- "Compare the three cheapest ways to get from Toronto to Montreal."

**Your PC**
- "How much space is left on my PC, and what's taking it?"
- "Tidy up my Downloads folder." (It shows the plan first, then asks.)
- "Find the essay I wrote about volcanoes."

**Your apps** (after connecting them)
- "What's on my calendar tomorrow?"
- "Draft an email to my coach saying I'll be 10 minutes late." (It asks before sending.)
- "Make a Google Doc with my notes from today's chat."
- "Add a memes channel to my Discord server."

**Creative**
- "I need 10 name ideas for my YouTube channel about history." (It brainstorms with a real lateral-thinking technique if the add-on is installed.)

---

## Tips for better answers

- **Say what you want back:** "in 3 bullet points", "one sentence", "a table", "with sources".
- **Give it the details it can't know:** the date of the test, the name of the doc, which server.
- **Ask for checks** when it matters: "double-check the maths", "show me your sources".
- **Correct it.** If something is wrong, say so; it updates its memory.
- **Use AUTO team mode** and **Balanced** thinking if replies feel slow (see [Settings](SETTINGS.md)).
- **Pick a stronger AI** for hard work: see [AI providers](AI-PROVIDERS.md#which-one-should-i-pick).
