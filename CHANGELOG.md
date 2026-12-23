# Changelog

## [Unreleased]

### 中文

- 离线 HTML 的 AI 来信礼物补上默认线稿，浅色和深色模式都看得清。写作规范同步判断先行、记忆空间分层、签语式展签，以及自由复盘选材去重与统一口吻。
- 同步 `0.11.5 · Mneme Pro` 文案基线说明：协作复盘优先呈核心判断（非流水动作），记忆空间不复述 `summary`/`beats`，自画像展签更贴近签语且下方专业分析给出判断/机制/建议/边界，自由复盘去重并统一松弛口吻。
- 同步纯静态离线 HTML 渲染器与 SVG 校验器（维持 `0.11.5 · Mneme Pro` 不升版）：`review-html-renderer.mjs` 支持展示经严格消毒的「AI 的信」极简线条小礼物 SVG（零脚本、跳过 `<iframe>` 交互游戏）；`validateCustomSvgQuality` 支持可选紧凑尺寸与禁用 `<text>` 并在消毒前规范化纯黑/纯白为 `currentColor`。
- 同步 **Melete 2026.12.23 · Mneme Pro** 五步报告规范与纯静态离线 HTML 渲染器：新增「01 记忆空间」抽屉档案（含钉住/隐藏/注脚与公开导出隔离）、「03 AI 的信」（默认完整复盘自由发言，支持 `scope: "public"` 切换与弹窗原话旁注）及「04 自画像」双层结构（最多 8 枚博物馆展签与医生诊断提醒标记 + 客观分析档案）。
- 多页分享长图统一收紧为 **最多 9 张**（适配朋友圈九宫格），超出时优先保留封面、公共三域与尾页并收敛自由复盘页数。
- 静态 HTML 安全校验仅放行严格格式的内联 PNG 数据地址（用于嵌入雕塑静态预览图），继续拦截一切外部链接与 SVG 脚本向量。

### English

- Offline HTML gives Letter from AI gifts default outlines for light and dark modes. The writing guide now leads with judgments, gives Memory Space sections distinct roles, pairs fortune-slip placards with practical analysis, and gives Free Review one angle per card and a consistent voice.
- Synced `0.11.5 · Mneme Pro` editorial guidance notes: Collaboration leads with core judgments, Memory Space avoids repeating `summary`/`beats`, Self-portrait placards read like fortune slips with judgment/mechanism/suggestion/boundary below, and Free Review deduplicates angles.
- Synced the offline HTML renderer and SVG validator (staying on `0.11.5 · Mneme Pro`): `review-html-renderer.mjs` renders sanitized minimalist SVG gifts for Letter from AI (zero-script, omits interactive `<iframe>`), and `validateCustomSvgQuality` supports compact dimensions, optional `allowText: false`, and monochrome black/white normalization to `currentColor` prior to sanitization.
- Synced the **Melete 2026.12.23 · Mneme Pro** five-step report spec and zero-script offline HTML renderer: added Step 01 Memory Space drawers (with pin/hide/note support and public-export filtering), Step 03 Letter from AI (open free speech over the full review by default, with `scope: "public"` option and popover margin notes), and Step 04 dual-layer Self-portrait (up to 8 museum placards with health-cue reminders plus analytical dossier).
- Capped multi-page share decks at **9 images total** (ready for a 3×3 social grid), trimming overflow Free Review pages first while keeping cover, core collaboration chapters, and closing page.
- Updated static HTML validation to allow strictly verified inline PNG data URIs while continuing to block all external links and non-PNG vectors.

## 0.11.0 — 2026.12.21 · Prisma Max

### 中文

- 自由复盘在材料充足时，稳健模式通常生成 6–9 张卡，旗舰模式生成 8–12 张。
- 新增独立「自画像」与「便笺」席位（不占普通卡片配额）：支持 2 个随机创作方向（近期降权）、白名单纯静态 SVG 小像、可选手动转交留言、诚实模型落款（区分共同参与者与仅负责复盘、支持隐藏来源导出）及末尾单瞬间便笺。
- 修复自画像落款居中错位、引用双引号重复与同款署名重复问题；修复 manifest.json 中旧的 skill_version 字段并同步 README 版本标题。
- 多页分享长图与分享 HTML 底部落款不再重复显示「Melete · Melete ·」前缀；离线交互 HTML 的「你的用法 / AI 的表现 / 社会互动」三域标题与说明现完整适配九种语言。

### English

- With enough material, Free Review aims for 6–9 cards in Balanced mode and 8–12 in Flagship mode.
- Added independent Self-Portrait and Memo seats (separate from the ordinary card quota): 2 drawn optional creative directions (with recent-form weighting), sanitized static SVG vignette, optional manual-only note for later, honest model colophon (collaborator vs reviewer-only, hideable on export), and a single-moment closing memo slip.
- Fixed colophon alignment, duplicate evidence quotation marks, and duplicate signoff labels; synced stale skill_version in manifest.json and README edition headers.
- Multi-page share PNGs and share HTML no longer repeat the "Melete ·" prefix in the footer signature, and offline interactive HTML now localizes H/A/S domain titles and subtitles across all 9 languages.

## 0.10.0 — 2026.12.21 · Prisma Max

### 中文
- 新增 6 件万花筒官方器物：`promiseLedger`（对账簿）、`decisionMatrix`（权衡矩阵）、`evidenceIndex`（证据索引，中性显示出处数）、`circadianDial`（节律罗盘，仅用真实 24 小时统计）、`palimpsest`（重写本，自动计算版本差异）与 `marginNotes`（批注稿纸）。
- 修复深色与浅色模式下的可读性问题：离线 HTML 深色模式现正确切换编辑纸感器物底色；修复思维导图、流程图、光谱尺等在浅色模式下的硬编码深色底色与文字对比度。
- 所有器物卡片改为完全不透明表面，在文明背景下文字清晰可读；悬停时增加轻微跟随鼠标的光效（尊重系统减少动效偏好）。

### English
- Added 6 official kaleidoscope artifacts: `promiseLedger`, `decisionMatrix`, `evidenceIndex` (neutral source counts without punitive labels), `circadianDial` (single-ring real 24h counts only), `palimpsest` (automatic version diff), and `marginNotes`.
- Fixed light/dark mode contrast across existing artifacts: offline HTML dark mode now switches editorial card surfaces properly; removed hardcoded dark fills/text in mindmap, flow, and spectrum cards for crisp light-mode readability.
- Made all artifact cards fully opaque over civilization backgrounds and added a subtle mouse-following hover sheen (disabled when reduced motion is preferred).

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
