# Apps and integrations

How Ultron reaches your apps, your school's D2L, your own Discord server, websites, and Spotify, and how to set each one up. Everything here is optional: Ultron works without any of it.

Open the **APPS** button in the top bar for all of these.

**Contents**

1. [How it works, in one minute](#how-it-works-in-one-minute)
2. [Composio: your everyday apps](#composio-your-everyday-apps)
3. [Notes on specific apps](#notes-on-specific-apps)
4. [Spotify](#spotify)
5. [D2L Brightspace (school)](#d2l-brightspace-school)
6. [Discord: your own bot](#discord-your-own-bot)
7. [Websites: signing the agents in](#websites-signing-the-agents-in)
8. [Opening apps and games on your PC](#opening-apps-and-games-on-your-pc)
9. [Built in, no setup](#built-in-no-setup)
10. [Disconnecting and removing access](#disconnecting-and-removing-access)
11. [Problems](#problems)

---

## How it works, in one minute

| What | How Ultron reaches it | Setup |
|---|---|---|
| Gmail, Calendar, Docs, Drive, Notion, GitHub, Canva... | Through **[Composio](https://composio.dev)**, a service that connects AI assistants to apps with the apps' own official logins. | Free Composio account, then **Connect** each app. |
| D2L Brightspace | A D2L window where **you** sign in; Ultron keeps the signed-in session. | Type your school's D2L address, sign in. |
| Your Discord server | **Your own private bot**, which you create. | About 10 minutes in Discord's developer portal. |
| Any other website | The agents' own browser, where **you** sign in once. | **Sign in to websites**. |
| Spotify (Free or Premium) | Windows' media controls on this PC. | None. |
| Apps and games on your PC | Windows' Start menu and Steam's library. | None. |

**Hermes** is the agent that works in your connected apps and D2L; **Daedalus** works on websites. Anything that sends, posts, creates, changes or deletes **asks you first** with an approval card.

---

## Composio: your everyday apps

### 1. Sign in to Composio

1. Open **APPS** → **COMPOSIO - HOW ULTRON REACHES YOUR APPS**.
2. Press **Sign in with Composio**. Your web browser opens.
3. Sign in to Composio, or create a free account. If you're under 18, check the terms with a parent.
4. Approve access. The browser says you can close it, and Ultron shows that you're signed in: "Using your Composio account".

This is the recommended way; it needs no key. If you already use Composio with another assistant (Claude, Cursor...), the apps you connected there work in Ultron too.

> **Using a key instead:** you can paste a Composio key in the same section (or in **Settings → Apps & school**) and press **Save & test**. A Composio Connect key starts with `ck_` (from [dashboard.composio.dev](https://dashboard.composio.dev)); a developer project key starts with `ak_` (from [platform.composio.dev](https://platform.composio.dev)). A Connect key stops working the moment it's regenerated, which is why signing in is more reliable.

### 2. Connect your apps

Under **GOOGLE** and **APPS**, each app has a status chip (**CONNECTED** or **NOT CONNECTED**) and a **CONNECT** button.

1. Press **CONNECT** next to an app. Your browser opens that app's own sign-in page (for example Google's).
2. Sign in and allow access.
3. Back in Ultron, the app shows **CONNECTED**. (If a connection broke, the button says **RECONNECT**.) If it doesn't update, close and reopen the Apps panel.

Connect only what you want Ultron to use. You can disconnect any app later.

### Apps you can connect

| App | Things to ask |
|---|---|
| **Google - all apps** | One connection for every Google app below, instead of connecting each. |
| **Gmail** | "How many unread emails do I have?", "Summarize my emails from today", "Draft a reply to Coach saying I'll be late" (sending asks first). |
| **Google Calendar** | "What's on tomorrow?", "Add soccer practice Thursday 6 to 7:30 pm". |
| **Google Drive** | "Find my history project", "What did I upload this week?" |
| **Google Docs** | "Make a Google Doc with a study plan for Friday", "Add my notes to the doc called Science Lab". |
| **Google Sheets** | "Make a sheet tracking my workouts", "Add today's score to my stats sheet". |
| **Google Slides** | "Make a 5-slide presentation about volcanoes." |
| **Google Tasks** | "Add 'return library book' to my Google Tasks." |
| **Google Meet** | "Make a Meet link for 4 pm." |
| **Google Photos** | Albums and photos Ultron created; Google limits what apps can see in Photos. |
| **Google Classroom** | Your classes, assignments and announcements (if your school uses Classroom). |
| **Google Maps** | Places and directions. |
| **YouTube** | Your channel, playlists and videos. |
| **Notion** | "Add a page to my Notion with these notes." |
| **GitHub** | "Create a repo called my-website", "What issues are open on my project?" |
| **Canva**, **Figma** | Designs and files. |
| **Instagram** | Your posts and insights. Needs a Creator or Business account (see below). |
| **Spotify** | Needs Premium and your own developer app (see [Spotify](#spotify)). |
| **Discord** | Your Discord profile and the list of servers you're in. To manage a server, use [your own bot](#discord-your-own-bot). |
| **Discord Bot** | Composio's shared bot. **Not recommended:** see the warning under [Discord](#discord-your-own-bot). |

---

## Notes on specific apps

- **School Google accounts:** your school may block third-party apps. If connecting fails with a message about your administrator, use a personal Google account or ask the school.
- **Instagram** only works with a **Creator** or **Business** account (Instagram's rule for apps). Switching is free: Instagram → **Settings → Account type and tools → Switch to professional account**. You can switch back later.
- **Apps marked "needs setup"** (like Spotify) have no ready-made Composio login. The Apps panel says why and has an **OPEN SETUP** button with the steps.
- **Google Docs links:** Ultron only gives you links to documents it really created or found, never made-up ones.

---

## Spotify

There are two ways, and you don't need either account type to use the first.

### Spotify on this PC (built in, works with Spotify Free)

Ultron controls the **Spotify app on your PC** through Windows' media controls. No setup and no Spotify login in Ultron.

| Ask | What happens |
|---|---|
| "What's playing?" | The current song and artist. |
| "Play" / "pause" / "next" / "previous" | Controls Spotify (and opens it if it's closed). |
| "Play some lo-fi", "Open Travis Scott in Spotify" | Spotify opens that search, artist or playlist, and you press play on the exact song. Only Spotify's paid developer access can start a specific song by itself. |
| "Turn it up" | Changes the Windows volume. |

The Spotify desktop app must be installed (from [spotify.com/download](https://www.spotify.com/download) or the Microsoft Store).

### Spotify through Composio (Premium only)

Full control (start exact songs, edit playlists) needs Spotify's Web API, which since February 2026 requires **Spotify Premium** and **your own Spotify developer app**. Spotify's developer terms require an adult, so do it with a parent if you're under 18. The **OPEN SETUP** button in the Apps panel walks you through it. Most people never need this; the built-in control above covers everyday listening.

---

## D2L Brightspace (school)

If your school uses D2L Brightspace, Ultron can tell you what's due, your grades and announcements, and turn due dates into reminders.

### Set it up

1. Open **APPS** → **D2L BRIGHTSPACE - SCHOOL**.
2. In the box, type the address **you open D2L at**. For example `myschool.brightspace.com` or `learn.myschool.ca`.
   - You can paste the whole address from your browser's address bar, even a long one from inside a course. Ultron keeps just the school's part.
   - You don't need to type `https://`.
3. Press **Sign in to D2L**. A normal D2L window opens.
4. **Sign in yourself**, with your school account, as usual, including any 2-step check (code, app approval...). The button says **Waiting for sign-in...** until you're in.
5. When you're signed in, the window closes and the section shows you as signed in, with **Open D2L** and **Sign out** buttons.

Ultron **never sees your password**. It keeps only the signed-in session (like a browser remembering you), stored on your PC. You stay signed in after closing Ultron, until D2L signs you out (usually after some days or weeks, depending on your school).

### Use it

- "What's due this week?" / "What's overdue?"
- "What are my grades in math?"
- "Any new announcements?"
- "Put my D2L deadlines in my tasks." (Chronos adds them with a reminder the evening before. The **Tasks** tab has a button for this too.)

### If something's wrong

| You see | What to do |
|---|---|
| "D2L is not set up yet" | Type your school's D2L address in the box first, then press Sign in. |
| "... doesn't look like a web address" | Type the address you see in your browser's top bar when you're on D2L. A school name alone ("Riverside High") isn't enough. |
| "There is no website at ..." | There's a typo in the address. Copy it from your browser's top bar to be sure. |
| "No internet connection" | Check your Wi-Fi, then try again. |
| "... isn't answering right now" | The school's D2L is down or slow. Try again in a minute. |
| "Not signed in yet" | Finish signing in in the D2L window, or press **Sign in to D2L** again. |
| Still stuck after signing in | Finish every sign-in step in the D2L window (some schools show a "stay signed in?" page). If it still doesn't work, press **Sign out**, then **Sign in to D2L** again. |
| "Not signed in" later | D2L ended the session. Sign in again. |

---

## Discord: your own bot

Ultron can run a Discord server **you own**: create channels and categories, make and assign roles, read and post messages, set up a server from scratch. It does this through **your own private bot**, so nobody else can use it.

### Why your own bot

Composio's "Discord Bot" is **one shared bot** used by everyone on Composio. If you add it to your server, anyone using Composio could reach your server through it. Your own bot belongs only to you.

If Ultron detects Composio's shared bot in one of your servers, the Apps panel warns you. To remove it: in Discord, right-click **Composio** in the member list → **Kick**, then press **DISCONNECT** on "Discord Bot" in the Apps panel.

### Set it up (about 10 minutes)

> Discord's developer terms need a parent or guardian to agree for anyone under 18. Do this with a parent.

1. Open the **[Discord Developer Portal](https://discord.com/developers/applications)** and sign in with your Discord account.
2. Press **New Application**, name it (for example *Ultron*), accept the terms, and press **Create**.
3. **Installation** page (left menu): set **Install Link** to **None**. Save.
4. **Bot** page:
   - Turn **Public Bot** **off**, so only you can add it to servers.
   - Under **Privileged Gateway Intents**, turn **on** **Server Members Intent** and **Message Content Intent**.
   - Press **Save Changes**.
   - Press **Reset Token**, confirm, and **Copy** the token. (You only see it once. If you lose it, reset it again.)
5. In Ultron: **APPS** → **DISCORD - YOUR OWN BOT**. Paste the token and press **Save & test**. It checks the token and shows the bot's name.
6. Press **Add bot to a server**. Your browser opens Discord: pick your server and press **Authorize**.
7. **Important for roles:** in Discord, open **Server Settings → Roles** and drag the bot's role near the **top**. A bot can only manage roles below its own.

The token is stored **encrypted on your PC** and never shown again. **Treat it like a password**: anyone with it controls the bot. If it ever leaks, press **Reset Token** in the portal and paste the new one.

### Use it

- "Add a memes channel to my server."
- "Make a Mods role that can kick people, and give it to Sam."
- "Set up my server for a Minecraft community: categories, channels, rules, and a welcome post."
- "What's been said in #general today?"
- "Delete the last 10 messages in #spam." (asks first)

Every change asks you first. The bot is invited **without Administrator** rights, on purpose.

**What it can't do:** reply automatically when someone posts, or greet new members as they join. Ultron acts when **you** ask it to; it isn't running a live bot in the background.

**Buttons:** **Check again** re-tests the bot; **Remove token** (then **Yes, remove it**) deletes the token from Ultron. The bot stays in your server until you kick it.

---

## Websites: signing the agents in

The agents (mainly **Daedalus**, the web builder) work in **their own browser**, separate from yours. To let them work on a site that needs an account (Google, Canva, Notion, GitHub, a school site...):

1. **APPS** → **WEBSITES - FOR THE AGENTS' OWN BROWSER** → **Sign in to websites**.
2. A browser window opens. Go to each site and **sign in yourself**, typing your own password.
3. Close the window when done. The chip shows how many sites are remembered.

They stay signed in, even after a restart. **Forget all website logins** (then **Yes, sign the agents out everywhere**) signs them out of every site.

Rules the agents follow on websites, built into the code:
- They **never type passwords**: if a site asks them to log in, they stop and tell you.
- Posting, sending, sharing, submitting and deleting **ask you first**.
- They **never buy, pay, or create accounts**.
- They **never try to get past CAPTCHAs** or "are you human" checks: they use another site or tell you.

---

## Opening apps and games on your PC

No setup needed. Ultron finds anything in your Start menu, Microsoft Store apps, and your installed **Steam** games:

- "Open Chrome." / "Open Discord." / "Open Steam." / "Open Spotify." / "Open Word."
- "Open ChatGPT." (the ChatGPT app if installed, otherwise chatgpt.com)
- "Open Minecraft." / "Launch Rocket League." (Steam games start through Steam)
- "Open YouTube." / "Open Gmail." (web apps open in your browser)

If the name doesn't match, Ultron suggests the closest installed apps. Opening an app never asks; anything done **inside** your files still asks first (see [Using Ultron → Approvals](USING-ULTRON.md#approvals-ultron-asks-before-it-acts)).

---

## Built in, no setup

- **Weather:** from [Open-Meteo](https://open-meteo.com), free, no account. Uses the city in Settings → You.
- **Web search and research:** Google search through Gemini (when you use Gemini), plus several search engines and the agents' browser.
- **Memory:** Ultron's own Markdown vault, readable in [Obsidian](https://obsidian.md). See [Memory](USING-ULTRON.md#memory).
- **Maths and code:** a locked sandbox that computes exact answers.

---

## Disconnecting and removing access

| To remove | Do this |
|---|---|
| One app | Apps panel → **DISCONNECT** next to it. To fully revoke, also remove it in that app's own security settings (for Google: [myaccount.google.com/permissions](https://myaccount.google.com/permissions)). |
| Composio entirely | Apps panel → **Sign out**. Your connections are managed at [dashboard.composio.dev](https://dashboard.composio.dev). |
| D2L | Apps panel → D2L → **Sign out**. |
| Your Discord bot | Apps panel → **Remove token**, kick the bot from your server, and optionally delete the application in the Developer Portal. |
| Website logins | Apps panel → **Forget all website logins**. |

---

## Problems

| Problem | Fix |
|---|---|
| **Sign in with Composio** opens nothing | Your default browser may be blocked from opening. Copy the link from the message in the Apps panel, or use a Composio key instead. |
| An app connects but Ultron says it isn't connected | Close and reopen the Apps panel, or ask "which apps are connected?". If it still fails, press **DISCONNECT**, then **CONNECT** again. |
| "The operator should connect X in the Apps panel" | You asked for an app that isn't connected yet. Connect it, then ask again. |
| Google says "This app is blocked" | Your Google account (often a school account) doesn't allow third-party apps. Use a personal account. |
| Instagram can't connect | Switch to a Creator or Business account first. |
| Discord: "Missing permissions" | Drag the bot's role higher in Server Settings → Roles, or check the bot has the permission in that channel. |
| Discord: "invalid token" | The token was reset or mistyped. Reset it in the portal and paste the new one. |
| Spotify: "Spotify is not open" | Start Spotify (or say "open Spotify") and play something once, so Windows sees it. |

More in [Troubleshooting](TROUBLESHOOTING.md).
