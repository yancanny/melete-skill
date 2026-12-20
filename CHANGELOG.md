# Changelog

## 0.9.0 — 2026.12.21 · Prisma Max

### 中文
- **内核与离线渲染器新增 9 件官方万花筒器物**：`ingredients`、`cutout`、`applause`、`credits`、`domino`、`volvelle`、`echo`、`erasurePoem` 与按气象传真图设计的 `weatherMap`，配备纸本/墨本深浅双色单强调色样式、九语固定标签与零 JS 离线 HTML 导出。
- **自创 SVG 输出前质量体检**：新增 `validateCustomSvgQuality`，拦截过小/空图并自动将纯黑/纯白归一化为 `currentColor`，避免深浅模式下图形隐身。
- **清单同步至 `v0.9.0`**，与四端插件保持同一 `Prisma Max` 数据基线。

### English
- **Added 9 new official Kaleidoscope artifacts to core & static HTML renderer**: `ingredients`, `cutout`, `applause`, `credits`, `domino`, `volvelle`, `echo`, `erasurePoem`, and the meteorological fax-style `weatherMap`, complete with Light/Dark editorial styling, 9-language chrome labels, and zero-JS offline HTML export.
- **Pre-output SVG quality check**: Added `validateCustomSvgQuality` to reject tiny/empty SVGs and normalize extreme pure black/white fills to `currentColor` so diagrams stay legible in both Light and Dark themes.
- **Manifest bumped to `v0.9.0`**, staying aligned with all four plugins on the `Prisma Max` baseline.

## 0.8.0 — 2026.12.20 · Prisma Max

> **破坏性变更 / Breaking Change**：由于本轮进行了结构瘦身、以 Prisma Pro 数据格式为起始基线，对外期号由 `Prisma Pro` 升级为 **`Melete 2026.12.20 · Prisma Max`**。

### 中文
- **版本升级说明（Pro → Max）**：内核与清单升级至 `v0.8.0` / `Melete 2026.12.20 · Prisma Max`，与四端插件统一以 Prisma Pro 格式为起始基线。
- **长图分享三层分工与去重**：`render-share.mjs` 同步三层分工（标题 → 发现/代价 → 原话现场），有原话切片时省去重复的 `eventTitle`，并剥离「用户回复 / 你回复」等冗余前缀。
- **原话标签口语化**：更新为直白人话（当时你是这么说的 / 当时 AI 是这么做的 / 当时你是这么对外的 / 你当时这么写 / 当时原话）。

### English
- **Edition upgrade (Pro → Max)**: Updated core skill and manifest to `v0.8.0` / `Melete 2026.12.20 · Prisma Max`, establishing Prisma Pro as the baseline format across all five repos.
- **Share card 3-layer separation**: Updated `render-share.mjs` to omit redundant `eventTitle` when a verbatim moment snippet is present (keeping **Title → Takeaway → Verbatim moment**) and strip redundant "User replied" prefixes.
- **Plain-language moment tags**: Updated moment tags to everyday phrasing ("What you said", "What AI did", "What went out", "What you wrote", "From the chat").

## 0.7.1 — 2026.12.20 · Prisma Pro

### 中文
- 标题合同与报告模板同步精修：移除单一「……者」名词结尾与长示例锚定，改为 4–16 字起伏节奏；明确四域口气分化（H 偶发直白代价点破、A 去术语查账 + `polarity`、S 克制编辑、I 拆封后直白可靠伙伴）与方案 B 右栏标签；`glossary` 默认留空。
- 自由复盘渲染与静态导出升级：新增自动居中排布的 `flow` 关系流转图解卡（带边标签避让底板），精选控量为 4–6 张，静态 HTML `.kp-grid > .kp-card` 补齐 `box-sizing: border-box`。
- README 精简：各语言 README 统一表述为支持九种语言，不再单独点名韩语。

### English
- Refined title contract and report template: removed mandatory noun-label endings and the long anchor example in favor of varied 4–16 CJK-char (or equivalent) pacing; added four-domain voices (H occasional candid cost notes, A plain-language auditing with `polarity`, S restrained editor, I caring-blunt sealed partner), Scheme B side-rail labels, and default-empty `glossary`.
- Upgraded Free reflection renderer and static export: added auto-laid-out `flow` diagrams with centered rows and edge-label pills, narrowed card counts to 4–6, and added `box-sizing: border-box` to `.kp-grid > .kp-card` in offline HTML.
- README cleanup: simplified language notes to simply state nine languages across READMEs without singling out Korean.

## 0.7.0 — 2026.12.20 · Prisma Pro

### 中文
- 自由复盘升级为 **Prisma Pro 互动万花筒**：采用「直白搭档」口吻，置顶「品味、喜好和怎么拍板」底色主卡，每次复盘在画册分层 / 齐底 Bento / 真瀑布流中随机 3 选 1 落盘固定；支持思维导图、状态仪表、审美瞬间前后对照、3D 翻转反差牌、松紧光谱尺、关键落点点阵、分工天平、避雷清单、可展开时间轴、原话邮票、短评，以及白名单静态 SVG 定制图解卡（无脚本、无外链，异常自动退化）。
- 扉页瘦身并改为 10 种单重心非对仗结构（书名式、本人短原话、只留一问、单个意象等），详细总评收紧为 2–3 句并默认折叠在「查看详细总评 ↓」。
- 输入去肥留肉并采用单一版本：仅使用公共三域（H/A/S）事件与精选脱敏短原话，绝不包含「自我观察」；关闭「自我观察」导出时仍保留自由复盘并诚实提示可能含公开短原话。
- 「启用 AI 自由复盘」从首页高级折叠区移至**设置页**，旁附 `i` 隐私风险提示；离线详细 HTML 与分享 PNG 自动将互动卡渲染为静态展开态信息图（最多 4 张，按完整卡片排页）。旧报告 `blocks` 继续无损兼容。

### English
- Upgraded Free reflection into **Prisma Pro interactive kaleidoscope**: candid partner voice, pinned baseline card (taste, preferences, how you decide), blind-box 3-way layout persisted per review (Editorial / Bento / Masonry), plus interactive mindmap, state meters, before/after layout mock, 3D flip card, spectrum ruler, dot matrix, split bar, checklist pills, expandable timeline, quote stamp, notes, and sanitized static-SVG custom diagrams (no scripts, no external URLs, graceful fallback).
- Slimmed the review cover to 10 single-focus non-antithetical structures (book title, user quote, open question, single image, etc.), with the concise 2–3 sentence overview tucked inside a collapsible toggle.
- Switched to a single-version, quote-rich public input: uses only redacted events and curated short quotes from the three public domains (H/A/S), never Self-Observation. Public exports still keep Free reflection with a transparent reminder that short public quotes may appear.
- Moved **Enable AI free reflection** from Home → More → Advanced into **Settings** with an `i` privacy note; offline HTML and share PNGs render interactive cards as static expanded infographics (up to 4 full-card pages). Legacy `blocks` reviews remain fully compatible.

## 0.6.0 — 2026.12.20

### 中文
- 新增「自由复盘」（默认包含）：由你选用的 AI 在同一次复盘请求中基于本次可用材料独立创作自由正文，并可附带一张有依据的固定展示模块（无依据则省略，去掉该卡后正文仍独立成立；仅写卡片不算交付）。支持组合式安全块渲染，遇到未知版式自动退化为基础正文且不执行任何代码。
- 调整分享图与封面规范：有封面时自由复盘从第 2 张开始（无封面从第 1 张开始），全部排完后再按原顺序接常规报告；能放下就用全篇自由正文，超出 4 张优先采用复盘阶段准备好的 `shareBlocks` 或按块级 `priority` 选取完整段落并保持阅读顺序，单块超长按句子/子句/空白边界拆分，不缩字、不硬截句、不丢尾页；仅含标题或混入 `blocks` 的固定卡不算有效正文。规范要求同一次复盘另备基于公开域卡片分析的 `publicFreeReview`。封面主标题改为「我和 AI 的……」并兼容中文「最近 30 天」，缺时区旧报告确定性按 UTC 解释。
- 在整组分享图的最后一张底部只放一次按语言本地化的 `melete-skill` 引导页脚（年度用所选复盘年，非年度用首次生成时当地年份，不翻译 `melete-skill`）；离线 HTML 在末尾附同款页脚并将 `melete-skill` 链到 GitHub 仓库（不重复出现），标注「由你选用的 AI 生成」。
- 代码（`scripts/`、`assets/`）许可证从 Apache-2.0 切换为 **MITNC-1.0**（自定义源码可用许可，SPDX：`LicenseRef-MITNC-1.0`，取自 `the-shop/mitnc@c60939f`）；照见图谱与文字规范（`SKILL.md`、`references/`）保持 CC BY 4.0，此前按 Apache-2.0 发布的旧版与副本仍保留原授权。

### English
- Added **Free reflection** (included by default): generated in the same single request by the AI you chose from available scoped material, with free-form prose as the primary deliverable and an optional grounded profile card (omitted when unsupported; prose stands alone without the card; card-only is rejected). Composable safe blocks fall back to plain prose on unsupported layouts without executing code.
- Updated share-image order, pagination, and cover: Free reflection starts at page 2 with a cover (page 1 without a cover), completes before standard report pages in original order, and caps Free reflection + profile card at 4 pages; full text is preserved when it fits, otherwise AI-prepared `shareBlocks` or whole-block `priority` selection preserving reading order is used with sentence/clause/word splitting (no mid-sentence truncation, dropped tails, or font shrinking); heading-only or card-in-`blocks` payloads are rejected. Specs now ask for a `publicFreeReview` derived from public card analyses during the same review. Fixed CJK day-range parsing and deterministic UTC fallback for legacy reports missing a timezone.
- Added a single localized `melete-skill` footer at the bottom of the final share image only (using the selected review year for annual reviews, or the user's local creation year otherwise; never translating `melete-skill`), with a single GitHub link in offline HTML and localized "Generated by the AI you chose" attribution.
- Switched code (`scripts/`, `assets/`) license from Apache-2.0 to **MITNC-1.0** (custom source-available license, `LicenseRef-MITNC-1.0`, from `the-shop/mitnc@c60939f`). Lens and written specification (`SKILL.md`, `references/`) remain CC BY 4.0; prior Apache-2.0 releases and copies retain their original Apache-2.0 authorization.

## 0.5.11 — 2026.12.20

- 多页分享长图与分享 HTML 底部落款不再重复显示「Melete · Melete ·」前缀；离线交互 HTML 的「你的用法 / AI 的表现 / 社会互动」三域标题与说明现完整适配九种语言。
- Multi-page share PNGs and share HTML no longer repeat the "Melete ·" prefix in the footer signature, and offline interactive HTML now localizes H/A/S domain titles and subtitles across all 9 languages.

## 0.5.10 — 2026.12.20 · 明辨 Plus

- 离线 HTML 报告在小屏幕上会折行显示长标题和标签，跳转到章节后导航不再遮住标题。
- Offline HTML reports wrap long headings and tabs on small screens. Navigation no longer covers section headings after a jump.

## 0.5.9 — 2026.12.16 · 明辨 Plus

加班时看到 RonnyHe提到总结今年的AI使用，我瞬间慌了，需要加快我发布的速度。不能再继续打磨了。

> While working overtime, I saw RonnyHe mention summarizing this year's AI use. I panicked for a moment — I need to speed up my release. I cannot keep polishing it any longer.

- Review cards now carry two titles: `eventTitle` keeps the original event sentence, while `title` is a “[degree/quality] + [role/type]” judgment that may describe character, psychology, or a stable type, within the bounds of evidence. `body` is assembled by code as eventTitle, a blank line, then the analysis; both title and body are checked, a bad title pair gets one card-level repair, and the event title is never substituted for the judgment. Existing reviews are unchanged and still readable.
- Completed progress steps now show a green check, the active step shows a writing-pen cue. The setup area matches the range/model selectors; expanded More fills the right column when there is room and stretches to the same height. The cross-card previous/next pager is gone.
- A single verified quotation is now enough for an event-level card; frequency or trend claims still prefer multiple sources. Prompts ask to cover every direction with even one solid clue.
- DSH no longer repeats the host on AI-performance cards and reads a reply's model from its own message source, so the actual model (for example `codex/gpt-6-luna`) is shown instead of “model unconfirmed”. AGY gets the same identity display; Magpie keeps its multi-source summary.
- Method cards give How to try the visual priority, add a concrete example for judging the result, and drop time estimates. The library stays at 28 methods.
- Long-image sharing, Markdown, JSON, and detailed HTML use the same title pair and the same opening paragraph. A real review generated at 00:28 passed: all 10 cards had a separate eventTitle, 10/10 bodies began with it verbatim, and all titles were type judgments. Existing reviews were left alone.
- All four releases share the identity Melete 2026.12.16 · 明辨 Plus (plus/benefit: 益（Plus）); this repository is version 0.5.9. The publishing rule now requires complete Chinese and English CHANGELOG and Release Notes for every GitHub update, checked against GitHub before and after publication.

### 中文

加班时看到 RonnyHe提到总结今年的AI使用，我瞬间慌了，需要加快我发布的速度。不能再继续打磨了。

- 复盘卡采用双标题：`eventTitle` 保留原事件句，`title` 是「程度/品质 + 角色/类型」的类型判断，允许判断本质、心理、固定人格，但须有证据、程度和边界；`body` 由代码拼成事件标题、一个空行和分析正文。标题与正文都会校验，标题不合格只修该卡一次，不会用事件标题顶替；旧复盘不改写，仍可读。
- 等待页的完成阶段显示绿色勾，正在写的阶段显示笔形动画；主页设置区与时间、模型选择器同宽，展开「更多」时在空间足够的一列布局里填满右侧并自然等高；跨卡的上一张／下一张翻页已删除。
- 单次事件现在有一处可核对出处即可成卡，只有频率或趋势判断仍尽量用多处；提示词要求每个方向只要有一条可靠线索就写。
- DSH 的「AI 的表现」卡不再重复宿主行，模型改从每条消息自己的来源读取，因此能看到 codex/gpt-6-luna 等实际模型，不再误报「模型未确认」；AGY 同步身份显示修复，Magpie 的多来源摘要保留。
- 方法卡把「怎么上手」设为视觉重点，为「如何判断结果」加入具体例子，删掉「试一次的投入」；方法库保持 28 条。
- 分享长图、Markdown、JSON 和详细 HTML 统一使用同一对标题与同一正文开头。用 00:28 的真实生成复盘验收：10 张卡全部有独立 eventTitle，10/10 的 body 第一段逐字等于它，标题均为类型判断；旧复盘未改。
- 四端同步到 Melete 2026.12.16 · 明辨 Plus（Plus 的中文说明可写「益」）；本次本仓版本为 0.5.9。发布流程新增规定：每次更新 GitHub 必须同时写完整中文和 English 的 CHANGELOG 与 Release Notes，并在发布前后回读核对。

## 0.5.8 — 2026.12.16

- Method cards give How to try the visual priority, include a concrete example for judging the result, and no longer show time estimates.
- Skill rules accept one verified quotation for a single-event card and reserve multiple sources for frequency or trend claims.

- Review cards now show an evidence-bounded type judgment as the heading and retain the original event as the opening paragraph, with both fields checked before export.
- Rename the optional reflective task to “试试这么做 / Try this” and add a short method-ideas step from the reviewed experience, with source URLs only when known.
- Add WorkBuddy-compatible display fields and examples to the Skill manifest entry.

## 0.5.7 — 2026.12.15

- Review-card titles now state an evidence-bounded judgment instead of repeating the event, with the concrete event opening the body. Judgment labels, mechanism wording, and direction criteria are plainer; prompts ask for a neutral stance but an explicit call when the evidence warrants it, and name AI the way the output language normally does.

## 0.5.6 — 2026.12.15

- Long reviews now give four short progress checkpoints: after the local count, before four-domain reading, after the structured report is written, and before export.
- Code-mode users can add `--progress` to `melete-digest.mjs` to print local source counts and digest stages to the tool log; this adds no model call.

## 0.5.5 — 2026.12.10

- Add Korean to offline HTML reports and the 16-method library.
- Reuse unchanged DSH session summaries in a local cache, with sensitive strings removed before writing.

## 0.5.4

- Discover Melete in eight languages and use the same four-mirror framework across the four editions.
- On DSH and Antigravity, the standalone Skill can suggest the matching plugin after your review.
- Review a calendar year or a custom range. In January and February, review the previous year with a separate year-to-date note.
- Read local PNGs and a standalone HTML report on supported hosts. Keep the rule version, source, and coverage visible in the report.
