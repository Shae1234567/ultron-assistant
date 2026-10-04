# Personalize: name, personality and colours

Make the assistant yours. Everything here is in **Settings → PERSONALIZE** (open **SETTINGS** in the top bar and scroll down to it). Change what you like, then press **Save** at the bottom of Settings.

![The Personalize section in Settings](images/settings-personalize.png)

**Contents**

1. [Assistant name](#assistant-name)
2. [Personality](#personality)
3. [Colours](#colours)
4. [What personalizing does not change](#what-personalizing-does-not-change)
5. [Going back to the default](#going-back-to-the-default)

---

## Assistant name

Type any name in **Assistant name**: "Jarvis", "Friday", "Nova", your own idea. It can be up to **20 characters**: letters (any language), numbers, spaces, dots, dashes and apostrophes. Anything else is removed, and a name with no letters goes back to "Ultron".

After you press **Save**, the new name is used:

- in the **top bar** and on the **orb** when it's idle;
- in the **Transcript** ("JARVIS" instead of "ULTRON") and in the message box ("Type a command for Jarvis...");
- on the **lead's card** in the Team tab;
- in **its replies**: it knows its name and introduces itself with it;
- as the **wake word**: say "Jarvis" instead of "Ultron" (if the wake word is on; see [Voice](USING-ULTRON.md#wake-word-ultron));
- as the title of its **Windows notifications** and in **Test voice**.

**Pick a name that's easy to say.** The wake word works by turning your speech into text on your PC (with Whisper) and looking for the name, so a name that Whisper writes differently every time ("Xyloth", "Qwexx") won't wake it reliably. Real words and common names work best. The default name "Ultron" also accepts Whisper's usual mishearings ("Altron", "Ultra on").

What keeps the name "Ultron": the app itself, meaning the Start menu entry, the desktop shortcut, the tray icon and menu, the installer, and the folders on your PC (`%APPDATA%\Ultron`, `Ultron Vault`). The specialists (Athena, Argus...) keep their names too.

---

## Personality

Choose **how it talks**. Click one of the buttons; the line under the buttons describes it and shows how it might answer "what's the weather like?". **Hear an example** reads that example out loud in its voice.

| Button | How it talks | Example (weather) |
|---|---|---|
| **ULTRON (DEFAULT)** | Confident, dry and a little wry, like a capable second-in-command. Has opinions; no fake enthusiasm or "great question!". | "Fourteen degrees and clearing by noon. Jacket now, sunglasses later." |
| **PERSONAL ASSISTANT** | Polite, efficient and organised, like a professional executive assistant. No slang; offers the next step. | "It's 14 degrees and clearing by noon. I'd suggest a light jacket. Anything else for this morning?" |
| **KIND & FRIENDLY** | Warm, upbeat and encouraging; patient with mistakes; cheers real progress. Still honest. | "It's a nice one - 14 degrees and sunny by noon! Maybe grab a light jacket for this morning." |
| **BLUNT & SARCASTIC** | Rude on purpose: brutally honest, mock-annoyed at easy questions, roasts you a little, and then actually helps, fully and correctly. | "Fourteen degrees. You have a window. Look out of it sometime. Wear a jacket." |
| **HYPE COACH** | High energy and motivating; short punchy sentences; treats every finished task like a win. | "Fourteen degrees and sun by noon - that's a GREAT day to get things done. Jacket on, let's go!" |
| **CALM MENTOR** | Patient and thoughtful; explains the why in simple words; never rushes or lectures. | "It's 14 degrees now and warming up as the clouds clear by noon, so a light layer you can take off is ideal." |
| **MY OWN** | You describe it in your own words. | Whatever you wrote. |

### Writing your own

Choose **MY OWN** and describe the personality in the box (up to **500 characters**). Write it the way you'd brief an actor. For example:

- "Talk like a pirate captain. Call me Captain. Keep answers short and funny."
- "Talk like a British butler: very formal, very polite, a tiny bit judgmental."
- "Explain everything like a sports commentator, with lots of energy."
- "Be like a strict but fair coach: push me to finish things, no excuses."
- "Answer in simple English, short sentences, because English is my second language."

Tips:
- Say **how it should talk**, not what it's allowed to do; permissions don't change (see below).
- Short and specific beats long and vague.
- If the box is left empty, it uses the default Ultron personality.
- You can change it any time, and it applies from the next message.

### About "Blunt & sarcastic"

It's rude **on purpose**, because you asked for it, but with limits built in:

- It teases the request or the situation, **never who you are**: nothing about looks, identity, family or real insecurities, and nothing aimed at other people. No slurs.
- **No swearing** if you set your age to *Under 18* (mild swearing at most otherwise).
- If you're upset, struggling, or ask about something serious (health, safety, someone being hurt), it **drops the act** and is straight and kind.
- The attitude never costs accuracy or effort: it still does the whole job.

---

## Colours

Pick the HUD's colours. The **main colour** paints the whole interface: the orb, rings, panels, borders, glow and highlights. The **second colour** is the other end of the gradient: the line under the top bar, the orb's core, the glow behind the screen and the name's glow.

Presets (each is a two-colour gradient):

| Preset | Main | Second |
|---|---|---|
| **ULTRON CYAN** (default) | cyan `#00d9ff` | light blue `#4fc3f7` |
| **CRIMSON** | red `#ff2a45` | orange `#ff8a5b` |
| **VIOLET** | purple `#a066ff` | pink `#ff6ec7` |
| **EMERALD** | green `#00ff9d` | cyan `#00d9ff` |
| **GOLD** | gold `#ffc857` | orange `#ff8a5b` |
| **ICE** | white-blue `#dfe8ff` | sky blue `#6ec3ff` |
| **SUNSET** | pink `#ff6ec7` | gold `#ffc857` |
| **MY OWN** | you pick | you pick |

**MY OWN** shows two colour pickers, **MAIN** and **SECOND**, with a preview of the gradient. Click a box to open Windows' colour picker. It starts from the colours currently on screen, so you can tweak a preset.

The colours change **as soon as you click**, so you can try them out. Press **Save** to keep them; press **Close** without saving and the saved colours come back.

![The HUD with the Crimson colours and the name "Jarvis"](images/theme-crimson.png)

Good to know:
- **Red and green always mean status** (red = a problem or off, green = OK), whatever your colours. With a red theme, status lights can look similar to the theme; the text next to them still says what they mean.
- Each **specialist keeps its own colour** in the Team tab (Athena purple, Argus gold...). The lead takes your main colour.
- Very dark main colours make the HUD hard to read; bright, saturated colours look best on the dark background.
- The colours are also remembered for the **start-up screen**, so it doesn't flash cyan before switching.

---

## What personalizing does not change

The name and personality only change **how it looks and talks**. They never change:

- **the facts:** it still computes numbers, checks sources and says when it doesn't know;
- **the approvals:** everything that asked before still asks;
- **the safety rules:** it never types passwords, buys things, creates accounts or solves CAPTCHAs;
- **the under-18 protections** (if your age is set to *Under 18*): it stays a tool rather than a companion or therapist, and it teaches schoolwork instead of writing it for you to hand in.

If a personality you wrote ever conflicts with these, the rules win.

---

## Going back to the default

- **Name:** clear the box (or type "Ultron") and press **Save**.
- **Personality:** click **ULTRON (DEFAULT)** and **Save**.
- **Colours:** click **ULTRON CYAN** and **Save**.

Your choices are stored in `%APPDATA%\Ultron\settings.json` and are included in **Settings → Startup & backup → Export settings + profile**.
