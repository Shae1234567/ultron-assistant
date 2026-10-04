# AI providers

Ultron doesn't come with its own AI. It uses an AI model from a provider you choose, with **your** key. This page explains each choice, how to set it up step by step, what it costs, and what to do when something goes wrong.

**Contents**
- [Which one should I pick?](#which-one-should-i-pick)
- [Where to set it](#where-to-set-it)
- [Gemini](#gemini)
- [Claude (Anthropic)](#claude-anthropic)
- [OpenAI-compatible services](#openai-compatible-services): [OpenAI](#openai) · [OpenRouter](#openrouter) · [Groq](#groq) · [DeepSeek](#deepseek) · [LM Studio](#lm-studio-on-your-own-pc) · [others](#any-other-openai-compatible-service)
- [Local model (Ollama)](#local-model-ollama)
- [Automatic mode and backups](#automatic-mode-and-backups)
- [The Thinking setting](#the-thinking-setting)
- [Costs and limits](#costs-and-limits)
- [What only works with Gemini](#what-only-works-with-gemini)
- [Problems with your AI](#problems-with-your-ai)

---

## Which one should I pick?

| Provider | Cost | Quality | Setup | Best for |
|---|---|---|---|---|
| **Gemini** | **Free tier** (daily limits), or paid | Very good | 2 minutes, Google account | **Almost everyone. Start here.** |
| **Claude** | Paid per use (a few cents per request) | Excellent, especially with tools | 5 minutes, needs a payment card | The best results, if someone can pay |
| **OpenAI** | Paid per use | Excellent | 5 minutes, needs a payment card | People who already use OpenAI |
| **OpenRouter** | Paid per use; some models free | Depends on the model | 5 minutes | Trying many different models with one key |
| **Groq** | Free tier, or paid | Good, and very fast | 3 minutes | Speed |
| **DeepSeek** | Very cheap | Good | 5 minutes, needs a top-up | Low cost |
| **LM Studio** | Free | Depends on your PC | 15 minutes, big download | Privacy, offline use |
| **Ollama** (local) | Free | Much less capable than cloud AIs | 15 minutes, 3+ GB download | Privacy, offline use, or a backup |

> **Ultron does a lot with tools** (searching, reading pages, running code, using apps). The bigger cloud models handle that far better than small local ones. If answers feel weak, the model is usually why.

---

## Where to set it

- **During first-time setup:** part **2 - Your AI**.
- **Any time later:** **Settings** (top-right button) → the **BRAIN** section at the top.

![The AI choice in Settings](images/settings-ai.png)

The **Which AI answers** buttons choose the provider: **AUTOMATIC, GEMINI, CLAUDE, OPENAI-COMPATIBLE, LOCAL ONLY**. Below them you'll find each provider's key box and model box. Press **Save** at the bottom of Settings after making changes. Ultron then checks each new key with the provider and shows **Working** or the problem in red.

The line under the buttons says what's answering right now, for example `Now: CLAUDE ONLINE - claude-sonnet-5-5`.

---

## Gemini

Google's Gemini models. **A free key is enough** to use Ultron fully.

### Get a key

1. Open **https://aistudio.google.com/apikey** and sign in with a Google account.
2. If asked, accept the terms. Under 18? Ask a parent; Google's age rules depend on your country.
3. Click **Create API key**. If it asks for a project, the suggested one is fine.
4. Click **Copy**. Gemini keys start with **`AIza`**.

### Put it in Ultron

1. **Settings → BRAIN → Which AI answers →** click **GEMINI** (or **AUTOMATIC**).
2. Paste the key into **Gemini API key**.
3. Press **Save**. In a few seconds it shows **Working - gemini-...** with the model it picked.

### The model

**Gemini model** is set to **Automatic - newest Flash** by default. Ultron finds the newest fast "Flash" model your key can use, and picks a new one if Google retires the old one. You can choose a specific model from the list, but Automatic is recommended.

With **Thinking: Deep**, the hardest steps use Google's stronger **Pro** model when your key's plan includes it, and fall back to Flash when it doesn't.

### The free tier's limits

- Google limits how many requests a free key can make **per minute** and **per day**. The numbers depend on the model and change over time; see [ai.google.dev/gemini-api/docs/rate-limits](https://ai.google.dev/gemini-api/docs/rate-limits).
- Daily limits reset at **midnight Pacific time**. That's 3 am in Toronto and 8 or 9 am in the UK, depending on daylight saving.
- When one model's daily limit is used up, Ultron moves to another Flash model, since each model has its own limit. When all are used up, it switches to your backup AI if you have one. The transcript says what happened, for example *"gemini-x-flash used up its free daily limit - switching to..."*.
- One team request can use **5 to 30 model calls**. Settings → Team → **AUTO** mode uses far fewer than **FULL TEAM ON EVERYTHING**.
- For much higher limits, set up billing for your project in Google AI Studio. This costs money, and an adult has to set it up.

---

## Claude (Anthropic)

Anthropic's Claude models. **Excellent at using tools** (which is most of what Ultron's agents do), but **paid per use**.

> Anthropic's terms require the account owner to be an adult. If you're under 18, a parent needs to own the account and the key.

### Get a key

1. Go to **https://console.anthropic.com** and create an account.
2. Open **Billing** and add credit. You buy credit in advance; the smallest top-up is a few dollars. Nothing is charged beyond what you add, unless you turn on auto-reload.
3. Open **API keys** (under Settings), then **Create key**, and give it a name like `Ultron`.
4. **Copy the key now.** It's shown only once and starts with **`sk-ant-`**.

### Put it in Ultron

1. **Settings → BRAIN →** click **CLAUDE** (or **AUTOMATIC**).
2. Paste the key into **Claude (Anthropic) API key**.
3. **Claude model:** leave the default or type one (the box suggests the current ones):

   | Model | What it's like | Price per million tokens (input / output)* |
   |---|---|---|
   | `claude-opus-5-5` | The smartest | about $4 / $20 |
   | `claude-sonnet-5-5` | Very smart, half the price | about $2 / $10 |
   | `claude-haiku-4-5` | The fastest and cheapest | about $1 / $5 |

   \*Prices as of September 2026. Check [anthropic.com/pricing](https://www.anthropic.com/pricing) for current ones.
4. Press **Save**, then **Check key** next to the model box. It lists the models your key can use, which also proves the key works.

**What it costs in practice:** a short question uses a few thousand tokens, which is a fraction of a cent to a few cents. A big research or team job can use 100,000+ tokens, which is tens of cents with Sonnet. After each team job, the Team tab's activity log shows a `cost:` line with the calls and tokens used. [Limits](#costs-and-limits) cap how much one request can use.

---

## OpenAI-compatible services

Many AI services use the same API format as OpenAI. Ultron supports all of them with one setting. You need three things:

1. **The service's address** (its "base URL"). It ends in `/v1`. Click a preset button to fill it in.
2. **A key** from that service. A server on your own PC doesn't need one.
3. **A model name.** The model **must support tool calling** (also called "function calling"), because Ultron's agents act through tools.

Steps in Ultron, for every service below:

1. **Settings → BRAIN →** click **OPENAI-COMPATIBLE**.
2. Under **OpenAI-compatible service**, click the preset: **OPENAI, OPENROUTER, GROQ, DEEPSEEK** or **LM STUDIO**. Or type another address.
3. Paste the key into **API key for that service**.
4. Press **Save** at the bottom.
5. Press **Load models**. Ultron asks the service which models your key can use, and the **Model** box then suggests them as you type. Pick one that supports tools.
6. Press **Save** again.

### OpenAI

1. Go to **https://platform.openai.com**, sign up, and add credit under **Billing**. An adult must own the account.
2. **API keys → Create new secret key**, then copy it. It starts with `sk-`.
3. In Ultron, choose preset **OPENAI** (`https://api.openai.com/v1`), paste the key, then **Load models** and pick a current chat model. OpenAI's model names change often, so choose from the list Ultron loads.

### OpenRouter

One key that reaches hundreds of models from many companies, and **some models are free** (their names end in `:free`, with strict rate limits).

1. Go to **https://openrouter.ai**, sign in, then **Keys → Create Key**. Keys start with `sk-or-`.
2. To use paid models, add credits.
3. Choose preset **OPENROUTER** (`https://openrouter.ai/api/v1`) and paste the key.
4. For the model, use an id from **https://openrouter.ai/models**. Filter for models that support **tools**, and copy the id exactly, including the `company/` part.

### Groq

Very fast responses, with a free tier.

1. Go to **https://console.groq.com**, sign in, then **API Keys → Create API Key**. Keys start with `gsk_`.
2. Choose preset **GROQ** (`https://api.groq.com/openai/v1`), paste the key, then **Load models** and pick one of the larger models that supports tool use.

### DeepSeek

Low prices.

1. Go to **https://platform.deepseek.com**, sign up, top up a small amount, then **API keys → Create new API key**.
2. Choose preset **DEEPSEEK** (`https://api.deepseek.com/v1`), paste the key, and use the model `deepseek-chat` (or pick from **Load models**).

### LM Studio (on your own PC)

A free desktop app that runs AI models on your PC and offers an OpenAI-compatible server. **No key and no internet needed for the AI**, but you need a capable PC.

1. Download LM Studio from **https://lmstudio.ai** and install it.
2. In LM Studio, download a model that supports **tool use**. Bigger models are smarter but need more memory; check that it fits your graphics card.
3. Open LM Studio's **Developer** (server) view, load the model, and **start the server**. It runs at `http://localhost:1234`.
4. In Ultron, choose preset **LM STUDIO** (`http://localhost:1234/v1`) and leave the key empty.
5. **Load models**, then pick the model you loaded, and **Save**.

LM Studio has to be running, with its server started, whenever you use Ultron.

### Any other OpenAI-compatible service

Type the service's base URL into the address box. Check the service's documentation for an "OpenAI-compatible API" address ending in `/v1`. Add its key, load models, and pick one with tool calling.

---

## Local model (Ollama)

**Ollama** runs AI models on your own PC: free, private, and it works offline. It's also a good **backup** when your cloud AI hits a limit.

**Be aware:** local models that fit on a normal PC are **much less capable** than cloud AIs, especially at multi-step tool use. They work for simple questions and tasks; for research, apps and complex jobs, a cloud AI is far better.

### What you need

- A graphics card (GPU) with **6 GB or more** of memory is recommended. It works on the processor alone, but slowly.
- About **4 GB** of disk for the default model.

### Set it up

1. Download Ollama from **https://ollama.com/download** and install it. It runs in the system tray.
2. In Ultron: **Settings → BRAIN →** click **Local model setup & downloads** (under the provider buttons).
3. In the **LOCAL MODEL (OLLAMA)** section:
   - next to **`qwen3.5:4b`** (3.4 GB, the default), press **DOWNLOAD** and wait for 100%;
   - optionally also download **`nomic-embed-text`** (274 MB). It makes memory search understand meaning, not just matching words.
4. To use only the local model, choose **LOCAL ONLY** in Settings → BRAIN. To use it as a backup, choose a cloud provider or **AUTOMATIC**; Ultron uses Ollama when the cloud AI fails.

Ultron starts Ollama by itself when it's installed but not running.

**Other models:** `qwen3.5:9b` (6.6 GB) is smarter but slower on a 6 GB graphics card. Any Ollama model can be picked under **Settings → BRAIN → Local model** once downloaded. The **CONTEXT** buttons (4K / 8K / 16K) set how much the model can keep in mind at once. 8K is right for most PCs; 16K holds longer tasks but is slower.

**Advanced:** Ollama also offers large "cloud" models that run on Ollama's servers (free tier with limits). Run `ollama signin` once in a terminal, then download a model whose name ends in `-cloud`.

---

## Automatic mode and backups

- **AUTOMATIC** uses the first provider that has a key, in this order: **Gemini → Claude → OpenAI-compatible**. If Ollama is installed, the local model is the backup.
- **A named provider** (GEMINI, CLAUDE, OPENAI-COMPATIBLE) is used first. If it fails (limit reached, service down, key problem), Ultron switches to the local model if Ollama is installed.
- **LOCAL ONLY** never uses the internet for the AI.
- When Ultron switches, it says so in the transcript, for example *"Claude failed (...) - the local model is taking over."*
- In AUTOMATIC mode, small background jobs (filing memories, summarising news) use the local model when one is installed, so they don't use up your cloud quota.

You can save keys for several providers. Only the chosen one (or the first, in AUTOMATIC) is used.

---

## The Thinking setting

**Settings → BRAIN → Thinking:**

| Mode | What it does |
|---|---|
| **DEEP - SMARTEST** (default) | Hard steps (planning, reviewing, maths, comparisons) get full reasoning. On Gemini, the stronger Pro model is used when your key includes it. Slower on hard questions, much sharper. |
| **BALANCED** | The same reasoning, always on the everyday model. |
| **FAST** | Lighter reasoning for quicker replies. |

Small talk is quick in every mode.

---

## Costs and limits

**Settings → TEAM → Limits for one request** stops a single request from running away:

| Limit | Default | What happens when it's reached |
|---|---|---|
| **model calls** | 60 | The team stops starting new work and tells you what it finished and what's left. |
| **thousand tokens** | 600 | Same. |
| **minutes** | 10 | Same. |

After every team job, the **Team** tab's activity log shows a line like `cost: 12 model calls · 48k tokens · 35 s`. Use it to see what your requests really cost.

Ways to spend less:
- **Settings → TEAM → AUTO** instead of **FULL TEAM ON EVERYTHING**. It's much cheaper and faster.
- **Thinking: BALANCED or FAST.**
- A cheaper model, for example Claude Sonnet or Haiku instead of Opus.
- **Research depth: QUICK** for everyday questions.

---

## What only works with Gemini

| Feature | With Gemini | Without Gemini |
|---|---|---|
| **Live Voice** (real-time spoken conversation) | Works | Not available. Use **Hold to talk** instead (see [Voice](USING-ULTRON.md#voice)). |
| **Google Search with sources** (the `google_search` tool) | Works | Ultron searches the web with its own browser instead. That's slower, but works. |

Everything else (the team, apps, memory, research, files, tasks, Discord, D2L) works with any provider.

---

## Problems with your AI

| What you see | What it means | What to do |
|---|---|---|
| **"No AI set up yet"** | No provider has a working key, and Ollama isn't installed or has no model. | Settings → BRAIN: pick a provider, paste the key, **Save**. |
| **Key shown in red: refused / 401 / 403** | The key is wrong, was deleted, or was copied with a missing character. | Make a new key at the provider, paste it again, **Save**. |
| **"used up its free daily limit"** (Gemini) | The free tier's daily limit is reached. | Wait for the reset (midnight Pacific), add a second provider, or install Ollama as a backup. |
| **"rate limit"** / **"busy - waiting"** | Too many requests in the last minute. | Ultron waits and retries by itself. Switching Team mode to AUTO helps. |
| **"no credit left"** / **"billing"** / **"quota"** | A paid account (Claude, OpenAI, DeepSeek...) is out of credit. | Add credit on the provider's website. |
| **"Model not available"** | The model name is wrong, or retired. | Use **Check key** / **Load models** and pick a model from the list. |
| **Answers ignore tools or say they can't do things** | The model doesn't support tool calling, or is too small. | Pick a bigger model that supports tools, or a cloud provider. |
| **"Could not reach ..."** | No internet, or (for LM Studio / Ollama) the program isn't running. | Check the connection, or start LM Studio's server or Ollama. |
| **"Ollama is not running"** | Ollama is installed but stopped. | Start **Ollama** from the Start menu. Ultron also tries this by itself. |
| **Local model is very slow** | It's running on the processor, or the model is too big for your graphics card. | Use `qwen3.5:4b`, set context to **8K**, or use a cloud provider. |

More fixes are in [Troubleshooting](TROUBLESHOOTING.md).
