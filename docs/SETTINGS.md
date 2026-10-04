# Settings

Every setting, what it does, and what to pick. Open **SETTINGS** in the top bar (or press **Ctrl+K** and type "settings").

**How saving works:** change as many things as you like, then press **Save** at the bottom. A green line says **"Settings saved."** (or red, saying what went wrong, for example a rejected key). **Close** without saving throws the changes away. Keys you paste are only stored when you press Save.

Settings live in `%APPDATA%\Ultron\settings.json`; keys are stored separately, encrypted by Windows (see [Privacy and safety](PRIVACY-AND-SAFETY.md)). The meta label **LOCAL ONLY** at the top means none of this is uploaded anywhere.

**Sections**

1. [Brain](#brain)
2. [Team](#team)
3. [Apps & school](#apps--school)
4. [Personalize](#personalize)
5. [You](#you)
6. [Voice](#voice)
7. [Intelligence feed](#intelligence-feed)
8. [Startup & backup](#startup--backup)
9. [Recommended settings](#recommended-settings)

![Settings: choosing the AI](images/settings-ai.png)

---

## Brain

Which AI answers. The full guide, with step-by-step key instructions for each provider, is **[AI providers](AI-PROVIDERS.md)**.

| Setting | What it does | Default |
|---|---|---|
| **Which AI** (AUTOMATIC, GEMINI, CLAUDE, OPENAI-COMPATIBLE, LOCAL ONLY) | The AI that thinks for Ultron. AUTOMATIC uses the first one you've set up (Gemini, then Claude, then OpenAI-compatible), with the local model as the backup if Ollama is installed. | Automatic |
| **Key boxes** | Paste a key; it's checked and saved when you press Save. A chip shows **KEY SAVED** or **NO KEY**. Paste a new key to replace one. | |
| **Model** boxes | Which model of that provider to use. Empty = Ultron picks a good one automatically. | Automatic |
| **Base URL** (OpenAI-compatible only) | The service's address, for OpenRouter, Groq, DeepSeek or LM Studio. | `https://api.openai.com/v1` |
| **Local model setup & downloads** (link) | Opens Brain setup: shows whether Ollama is running and downloads local models. | |
| **Run the first-time setup again** (link) | Re-opens the welcome setup. | |

### Thinking

| Choice | What it does |
|---|---|
| **DEEP - SMARTEST** (default) | Hard steps get the AI's full reasoning, and on Gemini its strongest Pro model when your key has access. Slower on hard questions, much sharper. |
| **BALANCED** | The same full reasoning, on the everyday model. A good middle ground. |
| **FAST** | Lighter reasoning for quicker replies. |

Small talk stays quick in every mode. Details: [AI providers → The Thinking setting](AI-PROVIDERS.md#the-thinking-setting).

### Local model

Only matters if you use Ollama ([guide](AI-PROVIDERS.md#local-model-ollama)).

- **The model list** shows the models you've downloaded. "(not downloaded)" means the chosen one isn't on your PC yet: download it in Brain setup.
- **CONTEXT 4K / 8K / 16K**: how much text the local model can hold at once. **8K** (default) is the sweet spot on a graphics card with 6 GB. 16K holds longer tasks but is slower and needs more memory.

---

## Team

### Team mode

| Choice | What it does |
|---|---|
| **AUTO** (default, recommended) | Ultron answers small talk itself and sends every real task to the team, where Athena assigns as many specialists as the job needs and they work in parallel. |
| **FULL TEAM ON EVERYTHING** | Every specialist contributes to every request. Thorough, but a quick question takes much longer and uses far more of your AI quota. |

For big jobs, specialists build their own helpers (up to 8 per request), each with its own browser.

### Research depth (when you don't say)

How hard "research..." requests work, unless you ask for something specific ("quick look", "deep dive").

| Choice | Sources read | Follow-ups |
|---|---|---|
| **QUICK** | about 4 | none |
| **STANDARD** (default) | about 7 | once, on conflicts and gaps |
| **DEEP** | about 10 | harder |

Every research brief checks that its citations really appear in its sources.

### Limits for one request

Three numbers that stop a single request from running away:

| Limit | Default | Allowed range |
|---|---|---|
| **model calls** | 60 | 10 to 400 |
| **thousand tokens** | 600 (600,000 tokens) | 50 to 5,000 |
| **minutes** | 10 | 2 to 60 |

When any limit is reached, the team stops starting new work and tells you what it finished and what's left. After every team run, the activity log shows what it used. On Gemini's free tier, these limits keep one big task from using up your whole day's quota. Raise them for big research or building jobs; lower them if you pay per use and want to keep costs down.

### Workflow version

| Choice | What it does |
|---|---|
| **V3 - SOLVER** | V2, plus: a hard problem (multi-step maths, a trick question, a logic puzzle) is solved by several independent programs, and Ultron answers with the result they agree on. Slower (2 to 3 times), and in testing it was not more accurate than V2 overall. |
| **V2 - VERIFIED** (default, recommended) | Checks its work: maths comes from a code sandbox, worked steps are re-checked, research uses several perspectives with dated sources and a citation check, plan steps have "done when" checks, and memory records where each fact came from. |
| **V1 - BASIC** | The original, simpler workflow. Fastest, but it checks less. |

### Agent browsers

| Choice | What it does |
|---|---|
| **HIDDEN - WATCH THEM LIVE IN THE TEAM TAB** (default) | The agents browse in a hidden browser; you watch them as live pictures in the Team tab (click one to enlarge). |
| **SHOWN - REAL BROWSER WINDOWS ON SCREEN** | You also see the real browser windows. Interesting to watch, but they pop up over your work. |

The change applies when no agent is in the middle of browsing.

---

## Apps & school

- **Composio API key:** only if you connect apps with a key instead of signing in. The recommended way is **Apps → Sign in with Composio** (no key needed). See [Apps and integrations](APPS-AND-INTEGRATIONS.md#composio-your-everyday-apps).

D2L, Discord, website logins and add-ons are set up in the **Apps** panel, not here.

---

## Personalize

The assistant's **name**, its **personality** (how it talks) and the HUD's **colours**. All explained in **[Personalize](PERSONALIZE.md)**.

| Setting | Default |
|---|---|
| Assistant name | Ultron |
| Personality | ULTRON (DEFAULT) |
| Colours | ULTRON CYAN |

---

## You

What Ultron knows about you up front. It learns the rest as you talk (see [Memory](USING-ULTRON.md#memory)).

| Setting | What it's for |
|---|---|
| **Name** | What Ultron calls you. |
| **Location** | A city and country, like `Toronto, Canada`, for the weather and to judge which news affects you. No street address needed. |
| **Interest tags** | Type a tag and press Enter (or **Add**). Used to pick news and examples. Click a tag to remove it. |
| **About you (quick notes)** | A few lines Ultron always keeps in mind, like "Grade 9, soccer on Tuesdays and Thursdays". The full profile lives in the Memory panel. |
| **Age: UNDER 18 / 18 OR OVER** | *Under 18* (the default) turns on two protections: Ultron stays a tool, not a companion or therapist, and it teaches and explains schoolwork instead of writing it for you to hand in. |

---

## Voice

| Setting | What it does |
|---|---|
| **Ultron's voice** | The Windows voice it speaks with. *Auto* picks the deepest English male voice installed. To add voices: Windows **Settings → Time & language → Speech → Manage voices → Add voices**, then restart Ultron. |
| **Pitch** | Lower = deeper. |
| **Rate** | Lower = slower. |
| **Test voice** / **Reset** | Hear the current voice; put pitch and rate back to the defaults. |
| **Spoken reminders** | ON: reminders are said out loud as well as shown as notifications. OFF: notifications only. |
| **Wake word** | Listens for its name ("Ultron", or your custom name) and comes forward when you say it. Uses local speech recognition continuously, so it costs some CPU while on. See [Voice](USING-ULTRON.md#voice). If it says **UNAVAILABLE**, check the microphone permission. |

---

## Intelligence feed

| Setting | What it does |
|---|---|
| **GNews API key** | A free key from [gnews.io/register](https://gnews.io/register) for real news (100 requests per day). Without it, the feed shows Hacker News. |
| **News categories** | world, nation, business, technology, science, sports, health. Each one you pick costs one request per refresh. |
| **Auto-refresh** | How often the feed updates (15 to 180 minutes). The line underneath shows the projected daily use; it turns red if you'd go over the free limit. |

Example: 2 categories every 60 minutes = 2 × 24 = 48 requests a day, well within 100.

---

## Startup & backup

| Setting | What it does |
|---|---|
| **Start with Windows** | Ultron starts quietly in the tray when you sign in to Windows, so reminders fire even before you open it. Only works in the installed app. You can also toggle it from the tray icon's menu. |
| **Export settings + profile** | Saves your settings, folder list and memory profile to a file you choose. **Never includes API keys.** |
| **Import backup** | Restores such a file (on a new PC, or after reinstalling). You then paste your keys again. |

The memory vault (`%USERPROFILE%\Ultron Vault`) is plain files: copy the whole folder to back up everything Ultron remembers. On a new PC, put it back in the same place, or point Ultron at it with **Memory → Move vault...**.

---

## Recommended settings

| If you want... | Set |
|---|---|
| **The best answers** | Brain: Gemini or Claude · Thinking: **Deep** · Team: **Auto** · Workflow: **V2** |
| **Faster replies** | Thinking: **Balanced** or **Fast** · Team: **Auto** · Research depth: **Quick** |
| **To save your free Gemini quota** | Team: **Auto** (never Full) · lower the per-request limits · Research depth: **Quick** or **Standard** |
| **Full privacy** | Brain: **LOCAL ONLY** (Ollama) · no apps connected · no add-ons. Web research still visits websites. |
| **A quiet Ultron** | Spoken reminders: **OFF** · Wake word: **off** · lower Windows volume for Ultron in the volume mixer |
