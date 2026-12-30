# Melete Skill

**Melete 2026.12.31 · Mneme Pro · 0.11.18**

简体中文 · [English](README.md) · [Español](README.es.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

回看你和 AI 怎么一起做事。 在对话里复盘，也可在授权后纳入支持的其他工具的本机记录。

离线 HTML 报告和方法库支持九种语言。

离线 HTML 可在协作复盘与自由复盘之外展示记忆空间、AI 的信和自画像展签。每组分享长图最多九页。

**在你的 AI Agent 对话中，说**

```text
帮我用 GitHub 上的 melete-skill 复盘。
```

**选择适合你的 Melete**

[Melete Skill](https://github.com/yancanny/melete-skill) · [Melete for DSH](https://github.com/yancanny/dsh-plugin-melete) · [Melete for Magpie](https://github.com/yancanny/magpie-plugin-melete) · [Melete for Antigravity](https://github.com/yancanny/agy-plugin-melete) · [Melete Desktop](https://github.com/yancanny/chatgpt-plugin-melete)

各版共用「四域镜」，回看你的用法、AI 的表现、社会互动和自我观察。

### 虚构示例

![虚构示例 · Melete](https://raw.githubusercontent.com/yancanny/melete-skill/main/docs/demo/zh.png)

- **为了少开会，我和 AI 开了一场更长的会。**
- **我跑了一夜 A/B，早上发现它把两组设成了一样。**
- **把你的做法写成 Skill** · **学完之后，让 AI 出题考你**

## Melete 是什么

Melete 是一个 Agent Skill。装进你常用的 AI 工具以后，对它说一声"复盘"，它会回看你这段时间和 AI 的对话，写出一份"你的 Melete"，附上具体对话出处和可能的解读。

## 能用来做什么

- **年度复盘**：回看这一年你和 AI 一起做了什么、怎么分工、哪些在变化。也可以选 7 天、30 天、90 天、近 1 年、全部，或任意一段时间。
- **几面镜子**：挑出三到五个值得一看的观察，每个都附上出处，并给出至少两种可能的读法。
- **AI 也在镜子里**：至少一面镜子照 AI——它有没有一味顺着你、有没有答得太笃定、有没有替你做了决定。
- **一个问题，和「试试这么做」**：留一个问题给你想。如果你说过想改变什么，再给一条「试试这么做」，下次复盘时看看有没有变化。
- **写给你自己的信**：从你亲手写下的话里，看见你在乎什么、你的心绪和身体状况。AI 也会说出它对你的猜测，涉及健康时甚至会猜可能的病名——AI 的判断并不准确，请以医生的诊断为准。默认收着，想看时才打开。
- **文字和图片一起交付**：支持本地渲染时，首轮复盘附上多页 PNG，随后询问是否需要详细交互 HTML。文件在本机生成，分享去向由你决定。

## Melete 的其他版本与区别

各版本看的是同一套四面镜子（你的用法、AI 的表现、社会互动、自我观察）。主要区别在**装在哪、能看谁的记录**：

| 版本 | 怎么用 | 能看哪些记录 | 界面与特色 | 最适合谁 |
|---|---|---|---|---|
| [Melete Skill](https://github.com/yancanny/melete-skill) | 放进任意支持技能的 AI 工具，或上传给网页版 AI，说一声「复盘」即可 | 多种常见 AI 工具记录（DSH、Claude Code、Codex、WorkBuddy）、上传的导出文件，纯对话也能用 | 没有独立界面，直接在聊天里写报告；支持用本地脚本生成长图或网页 | 用多种 AI 工具，或想在聊天框里零门槛试一试的人 |
| [Melete for DSH](https://github.com/yancanny/dsh-plugin-melete) | 在 DSH 插件页启用后，点左侧栏「复盘」 | 仅 DSH 本机记录 | **完整体验基准**：共用 8 种古代文明主题、时间胶囊、众声瀑布流、方法库、9 种语言、长图与离线交互 HTML 统一导出，**还会额外统计你用过哪些工具和插件** | 主力用 DSH，想要最完整视觉体验和工具使用回顾的人 |
| [Melete for Antigravity](https://github.com/yancanny/agy-plugin-melete) | 在 Antigravity 里输入 `/melete`（装本机小助手后侧栏也有固定按钮） | 仅 Antigravity 本机记录 | 与 DSH 相同的完整共用界面和 8 种文明主题；**默认优先用电脑本地模型（完全不联网）**，只有手动开启云端后才把脱敏摘要交给云模型，并限制 AI 不能动你的文件 | 主力用 Antigravity，既想要完整界面又看重「默认不联网 / 可控上云」的人 |
| [Melete 桌面预览版](https://github.com/yancanny/chatgpt-plugin-melete) | 在 Codex 安装后输入「打开 Melete」 | 仅限当前对话中指定的材料 | 使用宿主当前模型，公开导出仅含前三域。Work 和 Codex 桌面面板仍待实机验证 | 希望复盘一段指定对话的人 |
| [Melete for Magpie](https://github.com/yancanny/magpie-plugin-melete) | 在 Magpie 安装后，打开侧栏「Melete 复盘」 | DSH 与 Codex（**支持勾选两个一起合看**） | 与 DSH 相同的完整共用界面、8 种文明主题与 9 种语言；**两家 AI 各自看各自记录、互相保密**，汇总时自动核对每句话出自哪家 | 同时用 DSH 和 Codex、想放在一起合并对比复盘的人 |

## 怎么用

把整个文件夹放进你的 AI 工具的 Skill 目录：

| 工具 | 位置 |
|---|---|
| Claude Code | `~/.claude/skills/melete/` |
| Codex | `~/.codex/skills/melete/` |
| WorkBuddy | `~/.workbuddy/skills/melete/` |
| 其他支持 SKILL.md 的工具 | 放进它的 Skill 目录 |

然后对 AI 说：

> 复盘一下我今年是怎么用 AI 的。

在纯网页对话里（ChatGPT、DeepSeek 等）：上传 `references/lens/export/lens-for-chat.md`，再说"按这份图谱的回顾的做法，复盘我们之前的对话"。这时 AI 只能看到它记得的部分，复盘开头会写明。

**环境要求**：复盘本身不需要任何依赖。生成长图需要 Node.js 22 以上，以及电脑上已经装好的 Chrome、Edge 或 Chromium；没有的话会退回到 HTML。

在能执行命令的工具里，用 `node scripts/melete-digest.mjs --detect` 查看可用的本机记录。摘要默认读取当前工具的记录，可用 `--source` 指定其他来源，用 `--hide-projects` 隐藏已识别的项目名。

## 数据与模型

支持文件操作的工具默认将复盘保存在 `~/.melete/skill/reviews/`。对话由当前工具及其选用的模型处理。自我观察单独收起，分享文件只包含其余三域。

## 写在前面的话

实不相瞒，目前的 Melete 几乎凭我自己拍脑袋折腾出来，免不了带着极强烈的个人盲目和偏执。往后我难保不对它下狠手、搞几次彻底的"破坏性大修"，但我还没混账到把梯子全抽了，该垫的软着陆和旧兼容其实做了一部分。真理不在我兜里，我特别想听听五湖四海有趣的人怎么骂它、改它，大家一起敲敲打打，这东西才不至于沦为一具自娱自乐的标本。

每份复盘都会记下当时用的图谱版本，尽量让旧的复盘以后还能打开。

欢迎在 Issues 里骂它、改它、提想法。

## 结构

```
SKILL.md                入口：流程与决策
references/
  principles.md         复盘操作细则
  lens/                 照见图谱：怎么看
  report-template.md    复盘写作与报告结构
  range.md              回看范围
  triggers.md           什么时候该用 Melete
  share-spec.md         分享放什么、不放什么
  gotchas.md            踩过的坑
assets/share.html       分享模板
scripts/                生成长图、检查分享、读取 DSH 记录
```

## 许可

- 代码（`scripts/`、`assets/`）：自 v0.6.0 起许可证从 Apache-2.0 切换为 **MITNC-1.1**（自定义源码可用许可，SPDX：`LicenseRef-MITNC-1.1`，见 `LICENSE`）；此前按 Apache-2.0 发布的旧版与副本仍保留原授权。
- 照见图谱与文字规范（`references/`、`SKILL.md`）：CC BY 4.0。
- "Melete"名称由作者保留：使用名称须注明来源，且不得用于查看他人数据的功能。详见 `NOTICE`。
