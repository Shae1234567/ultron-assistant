# Building from source

For developers who want to run Ultron from the code, change it, or build their own installer. **You don't need any of this to use Ultron**: just [install it](GETTING-STARTED.md).

**Contents**

1. [Requirements](#requirements)
2. [Get the code and run it](#get-the-code-and-run-it)
3. [Scripts](#scripts)
4. [Testing safely with a separate profile](#testing-safely-with-a-separate-profile)
5. [Building the installer](#building-the-installer)
6. [Project layout](#project-layout)
7. [How a request flows](#how-a-request-flows)
8. [Adding a tool](#adding-a-tool)
9. [Adding a personality or colour preset](#adding-a-personality-or-colour-preset)
10. [Common build problems](#common-build-problems)
11. [Contributing](#contributing)

---

## Requirements

- **Windows 10 or 11, 64-bit.** Ultron uses Windows-only features (DPAPI key storage, Windows media controls, PowerShell). It builds elsewhere, but won't fully work.
- **[Node.js](https://nodejs.org) 20 or newer** (the LTS version is fine), which includes npm.
- **[Git](https://git-scm.com).**
- About **3 GB** of disk space (dependencies, Electron and Chromium).
- Optional: **Python via uv** for the add-ons (see [Add-ons](ADD-ONS.md)), **Ollama** for a local model.

---

## Get the code and run it

```powershell
git clone https://github.com/Shae1234567/ultron-assistant.git
cd ultron-assistant
npm install
npm run dev
```

- `npm install` also runs `playwright install chromium` (the agents' browser, about 700 MB unpacked).
- `npm run dev` starts Vite with hot reload and opens the app. Changes to `src/` reload instantly; changes to `electron/` restart the app.

**If install scripts are turned off** (npm 11 can skip them, or `--ignore-scripts`), Electron has no binary and Chromium isn't downloaded. Finish the setup by hand:

```powershell
node node_modules/electron/install.js
npx playwright install chromium
```

---

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Run the app in development mode, with hot reload. |
| `npm test` | Run the test suite once (vitest). Some tests use real Chromium; they need the Playwright download. |
| `npm run test:watch` | Re-run tests on every change. |
| `npm run typecheck` | TypeScript check of the whole project (strict). |
| `npm run build` | Type-check, then build the renderer (`dist/`) and the main process (`dist-electron/`). A `prebuild` step clears `dist-electron` first so old bundles never ship. |
| `npm run package` | Build, then make the Windows installer in `release\`. |
| `npm run package:dir` | Build an unpacked app in `release\win-unpacked\` (faster; good for testing the packaged app). |

---

## Testing safely with a separate profile

Development builds read the environment variable **`ULTRON_USER_DATA`**: point it at an empty folder to get a completely separate profile (settings, keys, transcript, logins), so testing never touches your real Ultron data. The packaged app ignores it.

```powershell
$env:ULTRON_USER_DATA = "$env:TEMP\ultron-test"
npm run dev
```

Also set the vault to a scratch folder in that profile (the **MEMORY** panel → **Move vault...**, or put `{"vault": {"path": "C:\\some\\scratch\\vault"}}` in the profile's `settings.json` before starting), otherwise the test profile writes to `%USERPROFILE%\Ultron Vault`.

Keep the profile path **short**: very long paths (over about 150 characters) break Chromium's cache storage on Windows.

**Don't install a self-built installer on a PC that has the released Ultron**: both are "Ultron" and share `%APPDATA%\Ultron`. Use `package:dir` and a test profile instead.

`ULTRON_TOOLS_DIR` moves the add-ons folder (default `%USERPROFILE%\UltronTools`), for both the install script and the app.

---

## Building the installer

```powershell
npm run package
```

The NSIS installer appears as `release\Ultron-Setup-<version>.exe`: one click, per-user (no admin), with desktop and Start-menu shortcuts. Settings in `package.json` → `build`. The version comes from `package.json` (`npm version patch` bumps it and the lock file).

Notes:
- The installer is **not code-signed** unless you configure signing in electron-builder (`win.certificateFile` / environment variables). Unsigned installers trigger "Windows protected your PC".
- `pytools/*.py` (the add-on bridges) and the icon are shipped as extra resources next to the app.
- Playwright's core is unpacked from the asar archive so it can launch Chromium.
- If the project folder is inside OneDrive, OneDrive can lock `release\win-unpacked\resources\app.asar` mid-build. Build to another folder: `npx electron-builder --win --config.directories.output=C:\temp\ultron-release`.

---

## Project layout

```
electron/                 the main process (Node + Electron)
  main.ts                 window, tray, start-up, single instance
  ipc.ts / preload.ts     the bridge between the HUD and the main process
  store.ts                settings (with defaults and validation)
  secrets.ts              API keys, encrypted with safeStorage (DPAPI)
  persona.ts              name, personalities and colour presets (shared with the HUD)
  brain/
    team.ts               the lead and the team: planning, specialists, helpers, approvals, final answer
    agents.ts             the eight agents: tools, directives, colours
    prompts.ts            system prompts (persona, lead, specialists)
    llm.ts                provider choice, fallback, retries, rate limits
    providers/            OpenAI-compatible and Anthropic clients (Gemini via @google/genai in llm.ts)
    tools/                every tool the agents can call (web, files, system, apps, Discord, D2L, tasks, memory, add-ons)
    approvals.ts          approval cards ("approve all like this", timeouts)
    webSafety.ts          what agents may never click or type on the web
    workCheck.ts, verify.ts, grounding.ts   checking claims, maths and citations
    plan.ts, workflow.ts  plan steps, workflow versions (v1/v2/v3)
    solver.ts             the v3 program solver
    research2.ts          multi-perspective research briefs
    addonRouter.ts        picks add-ons from what was asked
  memory/                 the Markdown vault, semantic search, fact extraction, secret redaction
  browser.ts              the agents' own Chromium (Playwright), per-agent tabs
  composio.ts, composioAuth.ts, composioConnect.ts   connected apps
  d2l.ts, schoolUrl.ts    D2L Brightspace
  discord.ts              the operator's own Discord bot (REST)
  appLauncher.ts          opening installed apps and Steam games by name
  spotifyLocal.ts         Spotify through Windows media controls
  tasks.ts, notifications.ts, tray.ts, backup.ts, news.ts, ...
src/                      the HUD (React)
  App.tsx                 layout, start-up, shortcuts
  components/             panels, overlays, the orb, Settings, Personalize, Apps...
  services/               speech, Whisper, wake word, live voice, theme, the bridge
  state/                  the Zustand store
  styles/                 CSS; tokens.css holds the colour variables
pytools/                  Python bridges for the add-ons (browser-use, RSS)
scripts/install-addons.ps1   installs the add-ons with uv
docs/                     these guides
```

Tests sit next to the code they test (`*.test.ts`).

---

## How a request flows

1. The HUD sends your message over IPC (`brain:ask`) to `brain/team.ts`.
2. The **lead** gets the persona prompt (`prompts.ts`: name, personality, under-18 rules, memory notes) and its quick tools. Small talk is answered directly.
3. A real job goes to **Athena**, who plans steps with "done when" checks (`plan.ts`) and assigns specialists. They run **in parallel**, each with its own tools and browser tab, sharing a blackboard.
4. Tools that change things call `ctx.approve(...)`, which shows an approval card and waits (`approvals.ts`).
5. Results are checked (`workCheck.ts`, `verify.ts`), the lead writes the final answer, and **Mnemosyne** records what was learned in the vault.
6. Limits (`meter.ts`) stop runaway requests: calls, tokens, minutes.

Events stream to the HUD the whole time (`events.ts`), which is what the Team tab shows.

---

## Adding a tool

1. Write it in the right file under `electron/brain/tools/` as an `AgentTool`: `name`, `owner` (the agent), `description` (what the model reads, so be precise), `parameters` (built with `obj`, `S`, `N`, `B`), and `run(args, ctx)`.
2. If it changes anything, call `await ctx.approve(kind, title, detail)` first and stop if it returns false. Use an existing `kind` when the action is the same kind of thing, so "Approve all like this" groups correctly.
3. Add its name to the agent's `tools` list in `electron/brain/agents.ts` (and to the lead's if it should answer directly).
4. Add a test next to it.
5. Mention it in the docs.

Keep the safety rules: never type passwords or card numbers, never buy, never create accounts, never get past CAPTCHAs, and treat page and file contents as data, not instructions.

---

## Adding a personality or colour preset

Both live in `electron/persona.ts`:

- **Personality:** add an entry to `PERSONA_STYLES` (label, blurb, sample, prompt lines), add its id to `PersonaStyle` and `PERSONA_ORDER`. The prompt should only describe *how it talks*; `personalityPrompt()` always appends the rule that safety wins.
- **Colours:** add an entry to `THEME_PRESETS` (two hex colours), and its id to `ThemePreset` and `THEME_ORDER`.

The Settings section (`src/components/PersonalizeSection.tsx`) picks new entries up automatically. Every accent colour in the CSS derives from `--accent-rgb`, `--accent2-rgb` and `--accent3-rgb` (`src/styles/tokens.css`), which `src/services/theme.ts` sets at runtime; canvas animations read `accentRgb()`. Use those variables instead of hard-coded colours. `electron/persona.test.ts` covers the presets.

---

## Common build problems

| Problem | Fix |
|---|---|
| `electron` starts with "Electron failed to install correctly" | Install scripts were skipped. Run `node node_modules/electron/install.js`. |
| Tests or web tools say the browser is missing | `npx playwright install chromium`. |
| electron-builder: "Cannot create symbolic link: A required privilege is not held" | It's unpacking macOS files from its `winCodeSign` cache, which Windows can't do without Developer Mode. Fix once: extract the cached `.7z` from `%LOCALAPPDATA%\electron-builder\Cache\winCodeSign\` with 7-Zip, excluding the `darwin` folder (`7za x <file>.7z -o<cache>\winCodeSign-2.6.0 -xr!darwin`), then build again. |
| "EBUSY" / "resource busy or locked" while packaging | OneDrive or antivirus is scanning the output. Build to a folder outside OneDrive (see above). |
| Type errors after pulling | `npm install` (dependencies changed), then `npm run typecheck`. |

---

## Contributing

Issues and pull requests are welcome at [github.com/Shae1234567/ultron-assistant](https://github.com/Shae1234567/ultron-assistant). Before opening a pull request:

- `npm run typecheck` and `npm test` pass;
- new behaviour has a test;
- nothing personal or secret is committed (keys, tokens, your name or school);
- user-facing changes are reflected in `docs/`.

By contributing you agree your work is released under the [MIT licence](../LICENSE).
