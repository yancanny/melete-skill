# Melete Skill

English | [简体中文](README.zh-CN.md) | [Español](README.es.md)

Look back at how you and AI work together.

Melete is an Agent Skill for reflecting on your conversations with AI. Ask your agent for a debrief and it can offer observations grounded in evidence, possible interpretations, a question to consider, and—when you have stated a goal—small experiments for a later review. The AI's own conduct is part of the review. Melete does not assign a score or decide what good use means for you.

## What it can do

- Review a calendar year, the last 7, 30 or 90 days, the last 12 months, all available history, or a custom period. Coverage depends on the agent and what it can access.
- Show several observations with sources and at least two possible readings. Review the AI's responses as well as your own choices.
- Offer a question and, if you have described an intention, one or two small experiments to revisit later.
- Offer a private letter based on your own words. It may include AI guesses about feelings or health; such guesses can be wrong and are not a medical diagnosis. The letter is kept closed by default and is never included in a share.
- Get the written review and local PNGs together on supported hosts, then choose whether to add a detailed interactive HTML version.

## Install and use

Copy this repository's contents into the Skill directory of your tool, for example `~/.claude/skills/melete/` for Claude Code or `~/.codex/skills/melete/` for Codex. Other tools that support `SKILL.md` may use their own Skill directory; WorkBuddy compatibility has not yet been verified. Then ask, for example: “Review how I worked with AI this year.”

In a web chat without a Skill installer, upload `references/lens/export/lens-for-chat.md` and ask for a review using it. The review is limited to the conversations and memory the AI can actually access and should say so.

The review itself has no software dependencies. Creating a long image needs Node.js 22 or later and an installed Chrome, Edge or Chromium; otherwise HTML is available.

In tools that can run commands, use `node scripts/melete-digest.mjs --detect` to check which local histories are available. The summary defaults to the current tool. Use `--source` to choose another source and `--hide-projects` to hide recognized project names.

## Data and model processing

In tools with file access, debriefs are saved under `~/.melete/skill/reviews/`. Conversation processing depends on the tool and model you use. The private letter stays out of exports.

## Compare Melete versions

All four versions use the same four-mirror review framework (how you use AI, how AI performed, social interaction, and private self-observation), with self-observation excluded from exports by default. They mainly differ in **where they run, which histories they read, and how rich the interface is**:

| Version | How to use it | What history it reads | Interface & highlights | Best for |
|---|---|---|---|---|
| [Melete Skill](https://github.com/yancanny/melete-skill) | Drop it into any AI tool that supports Skills (or upload the guide to web chat) and ask for a review | Records from multiple AI tools (DSH, Claude Code, Codex, WorkBuddy), uploaded export files, or current chat memory | No separate UI — delivers the review in chat with local PNGs where supported, then offers interactive HTML | People who use several AI tools or want to try Melete right inside chat |
| [Melete for DSH](https://github.com/yancanny/dsh-plugin-melete) | Enable it in DSH Plugins and open **Debrief** in the sidebar | DSH local history only | **Full-featured reference**: 8 ancient cultural themes, Voices stream, method library, 8 languages, editable postcards, plus **stats on the tools and plugins you used** | Daily DSH users who want the richest visual experience and tool-usage insights |
| [Melete for Antigravity](https://github.com/yancanny/agy-plugin-melete) | Type `/melete` in Antigravity (or add the optional local helper for a fixed sidebar button) | Antigravity local history only | Same full interface and 8 cultural themes as DSH; **runs an on-device model offline by default**, and only sends redacted summaries to a cloud model (with file tools locked) if you explicitly turn cloud mode on | Antigravity users who want the full UI while keeping strict control over offline vs. cloud processing |
| [Melete for Magpie](https://github.com/yancanny/magpie-plugin-melete) | Install in Magpie and open **Melete Debrief** in the sidebar | DSH and Codex (**can select both for a joint review**) | Lightweight single-column view built for narrow sidebars (no cultural themes, Voices, or method library; English & Simplified Chinese); **each AI reads only its own history in isolation**, and source badges are re-verified when combined | People who use both DSH and Codex and want a clean, combined review across both |

## Layout and license

`SKILL.md` is the entry point; `references/` holds the Lens and report guidance; `scripts/` contains optional local tools and `assets/share.html` the sharing template.

Code and assets: Apache-2.0. The Lens and written specification: CC BY 4.0. The Melete name is reserved by the author; attribution and limits on viewing other people's data are described in [NOTICE](NOTICE).
