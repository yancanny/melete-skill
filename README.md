# Melete Skill

**Melete 2026.12.31 · Mneme Pro · 0.12.0**

[简体中文](README.zh-CN.md) · English · [Español](README.es.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

Reflect on how you work with AI. Review in chat. On supported tools, you can also authorize local records from other AI tools.

The offline HTML report and method library are available in nine languages.

The offline HTML report can include Memory Space, a Letter from AI, and Self-portrait placards alongside Collaboration and Free Review. A set of share images is limited to nine pages.

**In your AI agent chat, say**

```text
Help me use melete-skill from GitHub to review how I work with AI.
```

**Choose your Melete**

[Melete Skill](https://github.com/yancanny/melete-skill) · [Melete for DSH](https://github.com/yancanny/dsh-plugin-melete) · [Melete for Magpie](https://github.com/yancanny/magpie-plugin-melete) · [Melete for Antigravity](https://github.com/yancanny/agy-plugin-melete) · [Melete Desktop](https://github.com/yancanny/chatgpt-plugin-melete)

All editions share the four-mirror framework: how you use AI, how AI performed, social interaction, and self-observation.

### Fictional example

![Fictional example · Melete](https://raw.githubusercontent.com/yancanny/melete-skill/main/docs/demo/en.png)

- **I tried to cut a meeting and ended up rehearsing five conversations with AI.**
- **I ran an A/B test overnight. The agent had set up both groups the same way.**
- **Turn your workflow into a Skill** · **Ask AI to quiz you after studying**

## What it can do

- Review a calendar year, the last 7, 30 or 90 days, the last 12 months, all available history, or a custom period. Coverage depends on the agent and what it can access.
- Show several observations with sources and at least two possible readings. Review the AI's responses as well as your own choices.
- Offer a question and, if you have described an intention, a “Try this” next step to revisit later.
- Offer a private letter based on your own words. It may include AI guesses about feelings or health; such guesses can be wrong and are not a medical diagnosis. The letter is kept enclosed by default; you choose whether a shared export includes it. The envelope is a reading posture, not encryption.
- Get the written review and local PNGs together on supported hosts, then choose whether to add a detailed interactive HTML version.

## Compare Melete versions

All versions share the same four-mirror framework (how you use AI, how AI performed, social interaction, and self-observation). They mainly differ in **where they run and which histories they read**:

| Version | How to use it | What history it reads | Interface & highlights | Best for |
|---|---|---|---|---|
| [Melete Skill](https://github.com/yancanny/melete-skill) | Drop it into any AI tool that supports Skills (or upload the guide to web chat) and ask for a review | Records from multiple AI tools (DSH, Claude Code, Codex, WorkBuddy), uploaded export files, or current chat memory | No separate UI — delivers the review in chat with local PNGs where supported, then offers interactive HTML | People who use several AI tools or want to try Melete right inside chat |
| [Melete for DSH](https://github.com/yancanny/dsh-plugin-melete) | Enable it in DSH Plugins and open **Debrief** in the sidebar | DSH local history only | **Full-featured reference**: shared 8-civilization UI, Time Capsule, Voices stream, method library, 9 languages, unified PNG & interactive HTML export, plus **tool & plugin usage stats** | Daily DSH users who want the richest visual experience and tool-usage insights |
| [Melete for Antigravity](https://github.com/yancanny/agy-plugin-melete) | Type `/melete` in Antigravity (or add the optional local helper for a fixed sidebar button) | Antigravity local history only | Same shared 8-civilization UI as DSH; **runs an on-device model offline by default**, and only sends redacted summaries to a cloud model (with file tools locked) if you explicitly turn cloud mode on | Antigravity users who want the full UI while keeping strict control over offline vs. cloud processing |
| [Melete Desktop preview](https://github.com/yancanny/chatgpt-plugin-melete) | Install in Codex and ask to open Melete | Selected material in this conversation | Uses the host model and exports only the first three domains. Desktop panels in Work and Codex await verification | Reviewing one selected exchange |
| [Melete for Magpie](https://github.com/yancanny/magpie-plugin-melete) | Install in Magpie and open **Melete Debrief** in the sidebar | DSH and Codex (**can select both for a joint review**) | Same shared 8-civilization UI and 9 languages; **each AI reads only its own history in isolation**, and source badges are re-verified when combined | People who use both DSH and Codex and want a combined cross-agent review |

## Install and use

Copy this repository's contents into the Skill directory of your tool, for example `~/.claude/skills/melete/` for Claude Code or `~/.codex/skills/melete/` for Codex. Other tools that support `SKILL.md` may use their own Skill directory; WorkBuddy compatibility has not yet been verified. Then ask, for example: “Review how I worked with AI this year.”

In a web chat without a Skill installer, upload `references/lens/export/lens-for-chat.md` and ask for a review using it. The review is limited to the conversations and memory the AI can actually access and should say so.

The review itself has no software dependencies. Creating a long image needs Node.js 22 or later and an installed Chrome, Edge or Chromium; otherwise HTML is available.

In tools that can run commands, use `node scripts/melete-digest.mjs --detect` to check which local histories are available. The summary defaults to the current tool. Use `--source` to choose another source and `--hide-projects` to hide recognized project names.

## Data and model processing

In tools with file access, debriefs are saved under `~/.melete/skill/reviews/`. Conversation processing depends on the tool and model you use. Self-observation is excluded from share images by default (pass `--include-self` to include it) and sealed inside the envelope in offline HTML.

## Layout and license

`SKILL.md` is the entry point; `references/` holds the Lens and report guidance; `scripts/` contains optional local tools and `assets/share.html` the sharing template.

Code and assets: starting from v0.6.0, the license switched from Apache-2.0 to **MITNC-1.1** (custom source-available license, `LicenseRef-MITNC-1.1`, see [LICENSE](LICENSE); prior Apache-2.0 releases and copies retain their original Apache-2.0 authorization). The Lens and written specification remain under CC BY 4.0. The Melete name is reserved by the author; attribution and limits on viewing other people's data are described in [NOTICE](NOTICE).
