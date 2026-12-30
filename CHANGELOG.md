# Changelog

## 0.12.0 — 2026.12.31

### 中文

- **共享静态器物样式与新长图渲染器**：从 `review-html-renderer.mjs` 抽离共用 `scripts/kp-static-css.mjs`，补齐多页分享长图此前缺失的 113 个 `kp-* / fr-*` 类名（并补上 `kp-wx-card`），全局消除长图与静态器物卡片上的左侧粗边月牙边，统一为四边等宽 `1px` 细描边。
- **渐进同构页序与排版修复**：新增 `scripts/share-deck-renderer.mjs`，`render-share.mjs` 瘦身为薄 CLI。支持按插件端顺序（封面 → 记忆空间 → 你的用法 → AI 的表现 → 社会互动 → AI 的信 → 自画像 → 自由复盘 → 你的新世界）渐进呈现，缺失项自动跳过；每域默认精选前 3 张防止拉成超长图；修复封面重复日期、山脊图 X 轴对齐、深色模式 `--bg` 对比度、自由复盘续页副标题重复、`shareMoment` 双开引号与 `anchorTime` 对象渲染。
- **默认导出边界与文档瘦身**：与插件端一致，分享长图默认不包含域四「自我观察」（仅显式传 `--include-self` 时输出），离线交互 HTML 继续将其默认合在火漆信封里；维持 `--theme auto` 跟随系统深浅色。精简 `SKILL.md`（25.6 KB → ~8.7 KB），统一 `report-template.md`、`share-spec.md`、`procedure.md`、`principles.md` 与 `gotchas.md` 口径，并加固 `review-contract.mjs` 字段校验与 CSS 零缺失回归测试。

### English

- **Shared static artifact CSS & new deck renderer**: Extracted `scripts/kp-static-css.mjs` from `review-html-renderer.mjs` so offline HTML and share decks stay in sync, restoring all 113 previously missing `kp-* / fr-*` classes (plus `kp-wx-card`) and removing thick left crescent borders in favor of uniform `1px` borders.
- **Progressive isomorphic deck order & visual fixes**: Added `scripts/share-deck-renderer.mjs` and slimmed `render-share.mjs` into a thin CLI. Decks follow the plugin order (Cover → Memory Space → How You Use AI → How AI Performed → Social Interaction → Letter from AI → Self Portrait → Free Review → Your New World), skipping absent sections gracefully and capping each domain page at 3 highlight cards. Fixed duplicate cover dates, monthly ridge axis alignment, dark-mode `--bg` contrast, repeated Free Review continuation subtitles, doubled quotes on `shareMoment`, and object-valued `anchorTime`.
- **Self-observation default & Skill doc slimming**: Aligned with the plugin, share decks now exclude self-observation by default (pass `--include-self` to include it), while offline interactive HTML keeps it sealed inside the wax envelope by default; `--theme auto` continues to follow system appearance. Slimmed `SKILL.md` (~25.6 KB → ~8.7 KB), unified `report-template.md`, `share-spec.md`, `procedure.md`, `principles.md`, and `gotchas.md`, and added `freeReview` field checks plus zero-missing CSS coverage tests.

## 0.11.18 — 2026.12.31

### 中文

- 同步 `free-review.mjs` 与 `review-html-renderer.mjs` 平实文案：更新九语小标题（`整体印象` / `执笔 AI 自述` / `留给以后的话`）及静态渲染方法库匹配文案，移除旧「镜子旁边的路」表达。

### English

- Synced plain-language updates in `free-review.mjs` and `review-html-renderer.mjs`: refreshed 9-language Free Review labels (`Overall impression`, `Writer AI note`, `Notes for later`) and updated static HTML catalog-matching copy.

## 0.11.17 — 2026.12.30

### 中文

- 同步自由复盘与静态渲染减负：移除 `memEdits` 编辑层、停用卡片（`modeMeter / dotMatrix / pills`）、旧 `blocks` 兼容层及 `renderFreeBlockHtml`，统一使用万花筒 `cards` 结构与契约校验；同步更新 `references/report-template.md`。
- 更新 README 示例图链接为 GitHub raw URL，并重新渲染 8 种语言的新版虚构示例截图（展示三域定调卡片、几何底纹与无框 `＋ / －` / 引号样式）。

### English

- Synced Free Review and static renderer slimming: removed `memEdits`, retired card types (`modeMeter / dotMatrix / pills`), the old `blocks` compat layer, and `renderFreeBlockHtml`, standardizing on kaleidoscope `cards` and updated contract tests; cleaned `references/report-template.md`.
- Switched README demo screenshots to GitHub raw URLs and refreshed all 8 language fictional demo PNGs showcasing domain profile cards, geometric linework, and borderless `＋ / －` and quote markers.

## 0.11.16 — 2026.12.29

### 中文

- 同步 `scripts/render-share.mjs`、`scripts/review-html-renderer.mjs`、`references/share-spec.md` 与 `references/report-template.md`：支持三域定义卡片（`domainProfiles`）及本地 8 家族几何底纹 SVG（随八大文明配色与明暗切换），无文明名/印记框/调试行。
- 共享故事卡统一为无框淡点（`＋ / －`）与无框衬线开引号 `“`，修复封面副标重叠与英文 `shareMoment` 词界截断；离线 HTML `01 记忆空间` 升级为 Bento 脉络与成品/阶段展示，`04 自画像` 展签改为等尺寸无边框双色（浅 `#f6f0e3` / 深 `#252a33`）。
- 同步 `scripts/dsh-digest-core.js` 按时间分桶采样与一次性测试回执降权，修复 `SKILL.md` 中一处断行的表格格式。

### English

- Synced `scripts/render-share.mjs`, `scripts/review-html-renderer.mjs`, `references/share-spec.md`, and `references/report-template.md` with optional three-domain definition cards (`domainProfiles`) and the offline 8-family geometric pattern SVG engine (zero civilization labels, stamp boxes, or debug lines).
- Unified story cards around borderless `＋ / －` gain/cost markers and unboxed serif opening quotes; fixed cover epigraph overlap and English `shareMoment` word-boundary truncation. Upgraded offline HTML `01 Memory Space` to editorial Bento layout with works and stages, and made `04 Self Portrait` plaques equal-size borderless dual-mode tiles (`#f6f0e3` / `#252a33`).
- Synced `scripts/dsh-digest-core.js` with proportional time-bucket sampling and probe-noise downweighting, and repaired a broken Markdown table row in `SKILL.md`.

## 0.11.15 — 2026.12.28

### 中文

- 分享长图渲染器（`scripts/render-share.mjs`）与 `references/share-spec.md` 对齐插件 `430px` 竖屏设计比例：柔和浅/深色纸夜配色、零月牙边、12 月山脊图 SVG、无圆环侧影徽标与 `2.5×` 高清 PNG 导出。
- 同步最新 `scripts/free-review.mjs` 与 `scripts/review-html-renderer.mjs`：自由复盘支持带依据的状态/情绪/健康猜测与免责声明（含淡色「非医疗诊断」角标）；离线 HTML 移除 12 月泳道并恢复直读竖向时间线，清除信笺纸月牙边。

### English

- Aligned the Skill share renderer (`scripts/render-share.mjs`) and `references/share-spec.md` with the plugin `430px` portrait layout: soft light/dark palettes, zero crescent borders, 12-month ridge SVG, ringless portrait emblem, and `2.5×` Retina PNG export.
- Synced updated `scripts/free-review.mjs` and `scripts/review-html-renderer.mjs`: Free Review supports evidence-backed mood/state/health guesses with disclaimers (plus subtle "Not medical advice" badges), and offline HTML restores the directly readable vertical timeline without the 12-month swimlane or letter crescent border.

## 0.11.14 — 2026.12.28

### 中文

- `SKILL.md` 新增「输出语言跟随用户（含小众语言）」规则：默认使用用户当前对话/应答的语言输出报告（包括内置 9 语之外的小众语言），分享图与 HTML 可通过 `lang` 与 `labels` 本地化标题。
- 同步 DSH 最新 `scripts/free-review.mjs` 与 `scripts/review-html-renderer.mjs`（记忆空间 12 个月时间泳道与水平可点节点轨道，外观与插件一致）。
- 将 `assets/share.html` 内残留的旧日月圆环图标替换为新的无圆环人像徽标。

### English

- Added user-language output rule to `SKILL.md`: always judge and write in the language the user replies with (including minority languages outside the 9 built-in locales); share decks/HTML localize headings via `lang` and `labels`.
- Synced `scripts/free-review.mjs` and `scripts/review-html-renderer.mjs` from DSH (including the 12-month Memory Space swimlane and horizontal milestone track for consistent plugin/Skill appearance).
- Replaced the legacy sun-and-crescent emblem in `assets/share.html` with the new ringless portrait logo.

## 0.11.13 — 2026.12.27

### 中文

- 移除徽标人像外圈双圆环，重设 `viewBox="104 158 1000 1000"` 并协调题头、封面、分享长图页脚与离线 HTML 各处尺寸；同步更新 `icon-180.png`。
- 作者自研代码许可证从 MITNC-1.0 升级为 MITNC-1.1（`LicenseRef-MITNC-1.1`），照见图谱与规范保持 CC BY 4.0。

### English

- Removed the outer double rings from the portrait emblem, re-framed to `viewBox="104 158 1000 1000"`, balanced sizes across hero, cover, share footer, and offline HTML headers, and regenerated `icon-180.png`.
- Upgraded author-owned code license from MITNC-1.0 to MITNC-1.1 (`LicenseRef-MITNC-1.1`). Lens and written specs remain CC BY 4.0.

## 0.11.12 — 2026.12.25

### 中文

- `scripts/free-review.mjs` 补齐 `normalizeExtraStats`，`SKILL.md` 补充自由复盘 15 张上限与 `extraStats`（「延伸统计」）说明，保持单一来源一致。

### English

- Added `normalizeExtraStats` to `scripts/free-review.mjs` and documented the 15-card Free Review ceiling and `extraStats` in `SKILL.md`.

## 0.11.11 — 2026.12.25

### 中文

- 更新 `references/share-spec.md`：补充自由复盘 15 张上限防填表原则、分享长图单页顺延至 5 张，以及「延伸统计」（`extraStats`）开放 JSON 规范与封面 1 行 `AI 估算` 摘要规则。

### English

- Updated `references/share-spec.md` with the 15-card Free Review ceiling guardrail, 5-card vertical share-page extension, open `extraStats` JSON schema, and 1-line cover `AI Estimate` summary rule.

## 0.11.10 — 2026.12.25

### 中文

- 更新 `references/share-spec.md`：补充统一 9 张长图顺序（含完整 AI 的信与礼物、自画像展签墙及 4 张档案卡上限）、动态尾页年份，以及「你的新世界」英中并列形态标签与标准书面语写作规范。

### English

- Updated `references/share-spec.md` with the unified 9-card long-image order (full AI letter and gifts, portrait placard wall with up to 4 dossier cards), dynamic footer year, and bilingual kind labels plus plain editorial wording for Your New World.

## 0.11.9 — 2026.12.24 · Mneme Pro

### 中文

- 修复离线 HTML 导出中便笺卡片（`.kp-mn-text`）圆角叠加左边粗线导致的边角月牙瑕疵，改为左侧直角对齐。

### English

- Fixed the left-border crescent-corner artifact on memo cards (`.kp-mn-text`) in offline HTML export by squaring the accented left edge.

## 0.11.8 — 2026.12.24 · Mneme Pro

### 中文

- 协调离线 HTML 顶栏的 Melete 徽章尺寸（由 `38px` 调整为 `46px`），与右侧两行品牌字组高度光学对齐。

### English

- Adjusted the Melete emblem in the offline HTML header from `38px` to `46px` for optical alignment with the two-line brand lockup.

## 0.11.7 — 2026.12.24 · Mneme Pro

### 中文

- 将 Melete 徽章（`assets/melete-logo.svg`）升级为纯矢量精修母版（严格同心双环、平滑手工贝塞尔曲线，透明底 `currentColor` 自适应深浅色），并同步更新离线 HTML 顶栏，消除旧描边锯齿，内联图标精简约 20 KB。

### English

- Refined the Melete emblem (`assets/melete-logo.svg`) with a clean hand-drawn vector master (strictly concentric double rings, smooth Bézier curves, transparent `currentColor` for light/dark adaptation), updating the offline HTML header while removing jagged edges and trimming ~20 KB from inline SVG assets.

## 0.11.6 — 2026.12.24 · Mneme Pro

### 中文

- 同步 Melete 新徽章（参照 CC0 雕塑《仕女与鹤、松鼠》头部沉思侧影，`assets/melete-logo.svg`）到离线 HTML 顶栏，深浅色自适应。
- 离线 HTML 移除大圆角卡片上的单边粗「月牙边」（含记忆空间主线、碎片、导语与便笺），统一为等宽细描边，修复窄屏顶栏溢出。
- 自由复盘卡片统一底盘并改用 4 个低饱和辅助色做克制点缀，写作规范补充「语言像真人写的。」。

### English

- Added the new Melete emblem (`assets/melete-logo.svg`, a monochrome contemplative profile inspired by the CC0 sculpture *Female Figure with Crane and Squirrel*) to the offline HTML header with automatic light/dark adaptation.
- Removed thick single-side rounded "crescent" borders across offline HTML cards (including Memory Space threads, scraps, lead card, and memo) in favor of uniform 1px borders, and fixed narrow-screen header overflow.
- Free Review cards share a unified base surface with a restrained 4-hue accent cycle, and the template adds a minimal "write like a real person" cue.

## 0.11.5 — 2026.12.23 · Mneme Pro

### 中文

- 离线 HTML 可在协作复盘与自由复盘之外展示记忆空间、AI 的信和自画像展签。来信里的线稿礼物随浅深主题清晰显示，分享长图每组最多九页。
- 协作分析先给核心判断，记忆空间的导语、主线和事件各有侧重，自画像用短签语搭配说明判断、机制、建议和边界的档案，自由复盘每张卡给一个新切口，整页保持统一口吻。
- 规范沿用公开导出的隐私选择。离线 HTML 保持纯静态，可内嵌通过校验的 PNG。九语 README 同步 Mneme Pro 期号及导出说明。

### English

- Offline HTML can include Memory Space, a Letter from AI, and Self-portrait placards alongside Collaboration and Free Review. Outline gifts stay visible in light and dark themes, and each share-image set has up to nine pages.
- Collaboration leads with a clear judgment. Memory Space gives the lead, main thread, and individual events distinct roles. Self-portrait pairs short fortune-slip placards with judgments, mechanisms, suggestions, and limits. Free Review offers one angle per card in a consistent voice.
- Public export follows the selected privacy scope. Offline HTML stays static and can embed validated PNGs. The nine READMEs now describe the Mneme Pro edition and its export options.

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
