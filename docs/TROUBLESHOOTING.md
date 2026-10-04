# Troubleshooting

Find your problem by what you see. Most fixes take a minute. If nothing here helps, see [Reporting a problem](#reporting-a-problem) at the end.

**Jump to**

- [Installing](#installing)
- [Starting Ultron](#starting-ultron)
- [The AI (brain)](#the-ai-brain)
- [Voice and sound](#voice-and-sound)
- [Web research and the agents' browser](#web-research-and-the-agents-browser)
- [Apps, D2L, Discord, Spotify](#apps-d2l-discord-spotify)
- [Files and the PC](#files-and-the-pc)
- [Tasks and reminders](#tasks-and-reminders)
- [Memory](#memory)
- [Personalize](#personalize)
- [Slow, or using a lot of CPU/memory](#slow-or-using-a-lot-of-cpumemory)
- [Starting over](#starting-over)
- [Reporting a problem](#reporting-a-problem)

---

## Installing

### "Windows protected your PC"

Normal for apps that aren't code-signed (a signing certificate costs hundreds of dollars a year). Click **More info** (the small underlined text), then **Run anyway**.

### The installer is blocked or deleted

- **Your browser blocked the download** ("not commonly downloaded", "could harm your device"): in Edge, open Downloads (**Ctrl+J**), point at the file, click **...** → **Keep** → **Show more** → **Keep anyway**. In Chrome, click the download's warning → **Download anyway** / **Keep**.
- **Your antivirus deleted or quarantined it:** new, unsigned installers are sometimes flagged by mistake. Only if you downloaded it from the [official Releases page](https://github.com/Shae1234567/ultron-assistant/releases/latest):
  - **Windows Security:** open **Windows Security → Virus & threat protection → Protection history**, click the entry for `Ultron-Setup`, then **Actions → Restore** (or **Allow on device**).
  - **Other antivirus:** look for "quarantine" or "history" in its window and restore the file.
  - If you're not sure, ask a parent or whoever looks after the PC. Never turn your antivirus off to install anything.
- **"This app has been blocked by Smart App Control"** (Windows 11): Smart App Control blocks every unsigned app, with no "Run anyway". Ultron can't run while it's on. Turning it off can't be undone without resetting Windows, so think carefully and ask whoever looks after the PC.
- **"This app can't run on your PC":** Ultron needs 64-bit Windows 10 or 11. It doesn't run on Windows on ARM in S mode, 32-bit Windows, macOS or Chromebooks.
- **School or work PC:** IT rules may block installing apps. Use your own PC.

### The installer runs but nothing appears

Ultron may already be running in the tray: look next to the clock (click **^** for hidden icons). If it's there, right-click → **Show Ultron**.

---

## Starting Ultron

| Problem | Fix |
|---|---|
| Clicking the shortcut does nothing | It's probably already running: tray icon → **Show Ultron**. Still nothing: open **Task Manager** (Ctrl+Shift+Esc), end every **Ultron** process, and start it again. |
| The start-up screen shows a warning (BRAIN) | Expected until you've chosen an AI. Finish the setup or see [The AI](#the-ai-brain). |
| The start-up screen shows a warning (Memory vault) | Ultron couldn't create its vault folder. Check you have free disk space, and that `%USERPROFILE%\Ultron Vault` isn't read-only. You can pick another folder in Memory → **Move vault...**. |
| The window is blank, black, or flickers | Restart the PC. Update your graphics driver (from Windows Update or your GPU maker's site). |
| The window is off-screen (after unplugging a monitor) | Tray icon → **Show Ultron**. If it's still off-screen, press **Win+↑** to maximize it. |
| The setup screen opens every time | Press **Finish** (or **Skip for now**) once; the choice is saved. |

---

## The AI (brain)

The full list for each provider is in **[AI providers → Problems with your AI](AI-PROVIDERS.md#problems-with-your-ai)**. The most common:

| You see | Fix |
|---|---|
| "No AI set up yet" | **Settings → Brain**: pick a provider, paste its key, press **Save**. |
| The key is rejected when you press Save | Copy it again from the provider's site (no spaces at the start or end), and check it's the right kind (Gemini keys start with `AIza`, Claude keys with `sk-ant-`, OpenAI keys with `sk-`). |
| Gemini: "limit reached" / "quota" / 429 | The free tier has limits per minute and per day. Per-minute: wait a minute. Per-day: it resets at midnight Pacific time. Or add another provider (Automatic switches to it), or Ollama as a backup. |
| Gemini: "overloaded" / 503 | Google's servers are busy. Ultron retries and tries other Gemini models by itself; wait a moment if it still fails. |
| "model not found" / "no longer available" | Clear the **Model** box in Settings → Brain (empty = automatic) and Save. |
| Claude: "credit balance is too low" | Add credit in the [Anthropic Console](https://console.anthropic.com/settings/billing). |
| OpenAI: "insufficient_quota" | The account has no credit or hit its limit. Check [billing](https://platform.openai.com/settings/organization/billing). |
| The orb is red and says OFFLINE | No AI is reachable: check your internet, then Settings → Brain. For the local model, make sure Ollama is running. |
| Answers are wrong or made up | Use a stronger AI (Gemini, Claude) rather than a small local model; keep Workflow on **V2**; ask it to "check" or "show sources". Report it if it's repeatable. |

---

## Voice and sound

| Problem | Fix |
|---|---|
| Holding Space does nothing | Click **LOAD VOICE MODEL** first (one-time download). Click somewhere empty in Ultron so you're not typing in a box, then hold Space. |
| "Microphone blocked" / no sound is picked up | Windows **Settings → Privacy & security → Microphone**: turn on **Microphone access** and **Let desktop apps access your microphone**. Check the right microphone is the default in **Settings → System → Sound → Input**. |
| The voice model won't download | It comes from Hugging Face. Some school or work networks block it; try at home. Check your internet and try again. |
| It hears the wrong words | Speak a bit slower and closer to the mic; reduce background noise. Recognition is English-only. |
| No spoken replies | Check the Windows volume and the volume mixer (right-click the speaker icon → **Volume mixer** → Ultron). Check Settings → Voice → **Test voice**. |
| The voice sounds robotic, or I want another voice | Install more voices: Windows **Settings → Time & language → Speech → Manage voices → Add voices**. Restart Ultron, then pick it in Settings → Voice. |
| The wake word doesn't react | It must be on (Settings → Voice), the voice model loaded, and the microphone allowed. Say the name clearly on its own, then wait 3 seconds. With a custom name, pick one that's easy to recognise (see [Personalize](PERSONALIZE.md#assistant-name)). |
| Live Voice doesn't start | It needs a Gemini key and a microphone. |

---

## Web research and the agents' browser

| Problem | Fix |
|---|---|
| Web tasks fail on the first day | On its first start, Ultron downloads the browser its agents use (about 700 MB unpacked). Wait until it's done (a few minutes on a normal connection) and try again. Restart Ultron if it stays broken. |
| "Browser not available" after a long time | The download may have been blocked or interrupted. Check your internet and disk space, then restart Ultron so it tries again. |
| A site shows "verify you are human" / a CAPTCHA | Ultron never gets past those, on purpose. It uses another source or tells you; you can open the page yourself. |
| An agent says it needs to log in | Sign the agents in: **Apps → Sign in to websites** (see [Apps](APPS-AND-INTEGRATIONS.md#websites-signing-the-agents-in)). |
| Research is slow | Settings → Team → Research depth **Quick**, or ask "quick look:". Deep research reads up to 10 sources on purpose. |
| Real browser windows keep popping up | Settings → Team → Agent browsers → **HIDDEN**. |

---

## Apps, D2L, Discord, Spotify

See the problem tables in **[Apps and integrations](APPS-AND-INTEGRATIONS.md#problems)**, the [D2L section](APPS-AND-INTEGRATIONS.md#if-somethings-wrong), and the [Spotify section](APPS-AND-INTEGRATIONS.md#spotify). Quick ones:

| Problem | Fix |
|---|---|
| "X isn't connected - connect it in the Apps panel" | Apps → **CONNECT** next to that app. |
| An app shows **RECONNECT** | Its login expired. Press **RECONNECT** and sign in again. |
| D2L "not signed in" | Apps → D2L → **Sign in to D2L** again. |
| Discord "missing permissions" | Drag the bot's role higher in Server Settings → Roles. |
| Spotify "not open" | Open Spotify and play something once. |
| "Open X" opens the wrong app or nothing | Use the name as it appears in your Start menu, or ask "list my apps containing X" to find it. |

---

## Files and the PC

| Problem | Fix |
|---|---|
| "outside the folders Ultron may touch" | Ultron reaches your user folder, its vault, and folders you add. Add the folder (or a whole drive) in the **Files** tab with **+ Add folder**. |
| "app data or credentials, which are off-limits" | On purpose: `AppData`, `.ssh`, key files and password databases are never opened. |
| "Windows, Program Files and ProgramData are read-only" | On purpose: changing those can break the PC. |
| It overwrote a file by mistake | You approved it, but there's a copy: `%LOCALAPPDATA%\Ultron Backups\<date>\<time> <file name>` (kept 30 days). |
| It deleted something by mistake | Deletes go to the **Recycle Bin**: open it and **Restore**. |
| A command failed | The approval card showed the exact command; the activity log shows its output. Ask Ultron to try another way. |

---

## Tasks and reminders

| Problem | Fix |
|---|---|
| A reminder didn't fire | Ultron must be running (open or in the tray) at that time. Turn on **Settings → Startup & backup → Start with Windows**. |
| The notification didn't show | Windows **Do not disturb** / **Focus** hides notifications: check the notification centre (Win+N), or turn it off. Also check **Settings → System → Notifications** allows Ultron. |
| Reminders are spoken out loud and I don't want that | Settings → Voice → **Spoken reminders: OFF**. |
| A task is at the wrong time | Ultron uses your PC's clock and time zone; check them in Windows Settings → Time & language. Then ask it to fix the task. |

---

## Memory

| Problem | Fix |
|---|---|
| It remembers something wrong | Tell it ("that's wrong, my coach is Sam"), or say "forget that...". Or edit the note in the vault. |
| It forgot something | Ask "remember that..." to save it explicitly. Check the Memory panel's profile. |
| Notes changed by hand aren't found | Memory → **Re-index**. |
| The vault is in OneDrive and shows sync conflicts | Quit Ultron before editing the vault on another device, or move the vault out of OneDrive (Memory → **Move vault...**). |

---

## Personalize

| Problem | Fix |
|---|---|
| The new name or colours disappeared | Press **Save** after changing them; **Close** without saving puts the old ones back. |
| The wake word still wants "Ultron" | Save the new name first. If it's an unusual name, speech recognition may not hear it; try a more common-sounding one. |
| The personality isn't how I wanted | With **MY OWN**, describe how it should *talk* in short, specific sentences (see [Writing your own](PERSONALIZE.md#writing-your-own)). It applies from the next message. |
| I want the original look back | Personalize: clear the name, **ULTRON (DEFAULT)**, **ULTRON CYAN**, Save. |

---

## Slow, or using a lot of CPU/memory

| Cause | Fix |
|---|---|
| Team mode **FULL** | Settings → Team → **AUTO**. Full runs every specialist on every message. |
| Thinking **Deep** | Settings → Brain → Thinking → **Balanced** or **Fast**. |
| The local model | Local models need a strong graphics card. Use a smaller one, a smaller context (4K), or a cloud AI. |
| The wake word | It transcribes every 3 seconds. Turn it off when you don't need it. |
| Hindsight memory | About 1 GB of RAM. Turn it off in Apps → Add-ons. |
| Many agent browsers | Big jobs run several browsers at once; they close when the job ends. |
| Gemini is busy | Some answers wait for Google's servers; Ultron retries by itself. |

---

## Starting over

Try these in order:

1. **Restart Ultron:** tray icon → **Quit Ultron**, then open it again.
2. **Re-run the setup:** Settings → Brain → **Run the first-time setup again**.
3. **Reset the settings only:** quit Ultron, then rename `%APPDATA%\Ultron\settings.json` to `settings.old.json`. Ultron starts with the default settings and the setup. Keys, memory and tasks are kept.
4. **Reinstall:** download the latest installer and run it. Your data is kept.
5. **A completely fresh start:** uninstall and delete the data folders (see [Getting started → Uninstalling](GETTING-STARTED.md#10-uninstalling)). Copy your `Ultron Vault` somewhere first if you want to keep the memory.

(To type `%APPDATA%\Ultron` and similar paths, paste them into File Explorer's address bar and press Enter.)

---

## Reporting a problem

Open an issue at **[github.com/Shae1234567/ultron-assistant/issues](https://github.com/Shae1234567/ultron-assistant/issues)** (you need a free GitHub account). Include:

- your **Ultron version** (top-left, "COMMAND CENTER v...") and Windows version;
- **which AI** you use (Settings → Brain);
- **what you did**, step by step, **what you expected**, and **what happened**;
- the **exact error text**, or a screenshot.

**Never post your API keys, bot tokens or passwords**, and blur personal details in screenshots.
