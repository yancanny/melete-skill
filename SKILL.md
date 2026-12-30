---
name: melete
display_name: Melete 复盘
display_name_en: Melete Debrief
description: >-
  用 Melete 复盘你和 AI 一起做事的方式。适用于用户主动要求回顾 AI 协作、
  做年度或指定时段的 AI 使用回顾，或回看自己的用法和 AI 的表现。
  Use Melete when the user asks to reflect on how they worked with AI,
  debrief their AI use, run a personal AI-use retrospective,
  or review AI collaboration over a chosen period.
  Also handles explicit questions about Melete versions and exploration of its method library.
description_zh: 读你和 AI 一起做事的记录，从四个方向给出有出处的观察，并留下一个现在可以试的做法。
description_en: Reflect on how you and AI worked together, with evidence-linked observations across four domains and something concrete to try next.
examples_zh:
  - "帮我复盘最近 30 天和 AI 的协作。"
  - "回看这一年的 AI 使用，哪些判断其实该由我来做？"
  - "根据我最近的用法，推荐几条值得试试的开源方法。"
examples_en:
  - "Debrief how I worked with AI over the last 30 days."
  - "Look back on this year of AI use and what judgment I should keep."
  - "Suggest a few open-source methods worth trying from how I have been working."
version: 0.6.0
author: yancanny
metadata:
  author: yancanny
  melete-family: melete-ai-review
  melete-repository: https://github.com/yancanny/melete-skill
---

# Melete · 复盘你和 AI 的协作

Melete 定位为轻巧的对话交互外壳，配合与插件端同源的多页长图与离线交互 HTML。**首次交付默认直出 5–8 行精简导语和本地多页 PNG 长图（不贴整篇文字、不交 `.md`），交付后再问是否生成完整版离线交互 HTML。**

## 必守准则（细则见 `references/principles.md`）

1. **有据可核、坦诚判断**：每条观察至少一处可核对原话出处，附「判断依据 + 另一种解释」。涉及“经常、趋势、反复”尽量用两处以上。判断直白克制，指代 AI 用输出语言常用称呼（中文 `AI`）。
2. **四域均衡与双向问责**：覆盖「你的用法 / AI 的表现 / 社会互动 / 自我观察」四域及专属建议；「AI 的表现」标清可核实的宿主、Agent 与模型，缺项标未确认。
3. **本地与隐私**：默认只读当前宿主本机记录和官方内置历史/记忆；邮箱、电话、密钥、路径、会话编号与第三方姓名一律略去。记录只在当前主动交互的对话内处理，开头写明覆盖与谁在看谁。
4. **自我观察默认不进长图**：域四「自我观察」**只用用户亲手写下的话与作息时间线索**（不混入 AI 回复），涉及身心健康须注明「AI 的判断并不准确，请以医生的诊断为准」。与插件端一致，**分享长图默认不包含自我观察**（仅显式传 `--include-self` 时输出）；完整版离线 HTML 中默认合在火漆信封里。
5. **输出语言跟随用户（含小众语言）**：默认使用用户当前对话语言撰写全部判断、标题与引导语；`Melete`、`melete-skill` 与引用的原话保持原文。不在内置 9 语内时设置 BCP-47 `lang` 并用 `labels` 本地化版块标题。

## 只为授权的事一次问全

仅在以下情况提问，其余自己判断并在交付时说明：纳入其他 Agent 的本机记录（先 `--detect` 报文件数，说明脱敏摘要由当前模型统一分析，一次确认）；安装依赖或更新本机 Skill；写入默认目录外且未指定路径；回看范围（已指定或说「直接」时不问）；首轮出图后是否需要详细离线 HTML。

## 工作流

### 0. 来源、触发与版本自检

按 `references/triggers.md` 判断触发：与当前非复盘任务混淆时先完成原任务再补问一句。只问版本/更新时本步结束；只找方法时直跳第 5 步。

1. **锁定规则来源**：「GitHub 上的 Melete」默认指 `yancanny/melete-skill` 的 `main`。先解析为完整提交，从同一提交只读读取规则与脚本，**不修改本机安装**。有独立 Git 检出时运行 `node <SKILL_ROOT>/scripts/version-check.mjs --source github --candidate-dir <目录> --commit <完整提交>`。
2. **分别记录版本**：核对 `manifest.json` 与图谱导出（`version-check.mjs --inspect`）。交付说明中分别写明「本次规则版本（来源、提交、图谱版本）」与「本机安装状态」。
3. **简化开场**：未指定范围且未说「直接复盘」时，提示用户说「开始复盘」（并写明实际年份、规则来源及「可直接指定范围或说『更多』」）。

### 1. 选路径与采摘要

| 路径 | 环境 | 做法 |
|---|---|---|
| A 完整回顾 | 可执行命令与读本地文件 | 默认读当前宿主本机记录及官方内置历史/记忆；用 `--detect` 清点其他本机来源 |
| B 上传文件 | 沙箱 + 上传导出 | 分析上传文件并用官方内置历史/记忆补充 |
| C 自省回顾 | 纯对话 | 用当前对话和宿主记忆，开头说明覆盖有限 |

常见本机来源：`Antigravity`、`Claude Code`、`Codex`、`WorkBuddy`、`DSH`（脚本均支持 `--source`）。豆包工作 macOS 可先确认后只读工作区轨迹。**其他本机来源仅在获准后传入明确 `--source` 名单**：

```bash
node <SKILL_ROOT>/scripts/melete-digest.mjs --detect
node <SKILL_ROOT>/scripts/melete-digest.mjs --source auto --stats
node <SKILL_ROOT>/scripts/melete-digest.mjs --source auto --progress
```

只取用户亲手写的话与 AI 可见回复；跳过系统提示与注入内容；主动为 AI 侧保留约 25%–30% 的纠偏、报错与长回复转折切片。

### 2. 定回看范围（细则见 `references/range.md`）

- **3 月 1 日至 12 月 31 日**：默认当年 1 月 1 日至今。
- **1 月 1 日至 2 月底**：默认上一完整年度为主，另把当年截至今天的近况独立写入 `recentUpdate`（统计不混入主年度）。
- 用户指定范围时直接执行；90 天以上先做分月/分源统计再抽样细读。

### 3. 提炼结构化报告

按需只读 `references/lens/values.md` 与 `references/report-template.md`（纯对话用合订本 `references/lens/export/lens-for-chat.md`）；各域细节按需查阅 `references/lens/*.md`。**不要全量读取 `references/methods.json`**（由脚本自动匹配）。

耗时较长时仅在四个节点各说一句短话：清点完成 → 开始提炼四域 → 结构化报告写成（准备出图）→ 开始出图。

- 撰写结构化草稿（`0600` 权限）：每张新卡分别填 `eventTitle`、`title`（4–16 字直白判断）和 `analysis`，以及 `domainProfiles`（可选）、`mechanism`、分域双栏说明、脱敏出处、专属建议、收束问题、精简总评、`shareLine`/`shareMoment`、`methodIdeas`（确知地址才填 `url`，不编造）。
- 一并创作单一版本 `freeReview`（仅公开三域材料，严禁含自我观察；含 `tasteProfile`、`selfPortrait`、`cards`、0–1 份 `memo`）。如需与插件完全一致的完整 9 张长图，可一并生成 `memory`、`aiLetter`、`portraitTraits`；未提供时渲染器会**渐进同构**自动跳过对应页，不凑空壳页。

### 4. 首轮直出多页 PNG（精简导语，不贴全文）

1. 运行组装、严格校验与隐私红线检查（草稿权限 `0600`，报告存 `~/.melete/skill/reviews/`，受限用 `./melete-output/`）：

   ```bash
   node <SKILL_ROOT>/scripts/validate-review.mjs <draft.json> --assemble <review.json>
   node <SKILL_ROOT>/scripts/validate-review.mjs <review.json> --strict
   ```

2. 用与插件同源的渲染器导出多页 PNG（**默认不含自我观察、默认 `--theme auto` 跟随系统、上限 9 张**；每域精选最多 3 张防过长图；可选 `--style` / `--theme light|dark` / `--include-self` / `--hide-projects` / `--redactions` / `--no-free` / `--hide-sources`）：

   ```bash
   node <SKILL_ROOT>/scripts/render-share.mjs ~/.melete/skill/reviews/<文件名>.json --out ~/.melete/skill/shares --png --tool <宿主名> --period <周期>
   ```

3. **回复保持 5–8 行精简导语 + 图片**：说明范围/来源/样本数、本次规则版本与安装状态、2–3 句核心发现、实际 PNG 路径；末尾附隐私轻提醒并询问是否生成同文明风格的**完整版离线交互 HTML**（含全部卡片出处、词注、默认合上的自我观察信封与「你的新世界」方法库）：

   ```bash
   node <SKILL_ROOT>/scripts/render-review-html.mjs ~/.melete/skill/reviews/<文件名>.json --out ~/.melete/skill/shares --style <同PNG文明>
   ```

无渲染工具或用户只要文字时，如实交付文字/静态 HTML。交付后按需轻提示对应宿主插件（`references/host-plugins.md`）或已验证兼容新版（同一会话各最多一次）。

### 5. 你的新世界

独立于复盘结果页：结合近期复盘从 `references/methods.json` 由脚本/检索挑选本地选项，并呈现 `methodIdeas`（标注未经联网核验）。用户明确要求联网找更多方法时按 `references/discovery.md` 使用宿主搜索能力。

## 关键脚本

| 文件 | 作用 |
|---|---|
| `scripts/melete-digest.mjs` | 多宿主只读清点、统计与脱敏摘要 |
| `scripts/validate-review.mjs` | 双标题组装、契约与 `freeReview` 字段校验 |
| `scripts/share-deck-renderer.mjs` | 与插件同源的多页长图渲染器（渐进同构、零月牙边） |
| `scripts/kp-static-css.mjs` | 长图与离线 HTML 共用的静态器物 CSS |
| `scripts/render-share.mjs` | 长图/单张分享 CLI（默认不含自我观察，`--theme auto`） |
| `scripts/render-review-html.mjs` | 零脚本离线交互 HTML 生成器 |
| `scripts/check-share.mjs` | 域隔离、隐私脱敏与静态 HTML 安全检查 |
| `scripts/version-check.mjs` | 本地版本核验与固定 Git 检出校验 |
