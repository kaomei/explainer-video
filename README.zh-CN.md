<div align="center">

[**🇺🇸 English**](README.md) · [**🇨🇳 简体中文**](README.zh-CN.md) · [**🌐 在线 60fps 实时画廊**](https://kaomei.github.io/explainer-video/) · [**📖 全部风格索引**](styles/INDEX.md)

<a href="https://kaomei.github.io/explainer-video/">
  <img src="assets/readme/cover-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Explainer Video Studio — 32 套纯代码高定动画讲解视频风格" />
  <img src="assets/readme/cover-zh-light.webp#gh-light-mode-only" width="100%" alt="Explainer Video Studio — 32 套纯代码高定动画讲解视频风格" />
</a>

<br/>

[![License: MIT](https://img.shields.io/badge/协议-MIT%20(100%25%20免费可商用)-10b981?style=flat-square)](LICENSE)
[![Styles](https://img.shields.io/badge/纯代码高定风格-32-38bdf8?style=flat-square)](#8-大视觉站台--32-套纯代码动效全览)
[![Aspect](https://img.shields.io/badge/原生双画幅-16%3A9%20横屏%20%26%209%3A16%20竖屏-818cf8?style=flat-square)](ARCHITECTURE.md)
[![Works With](https://img.shields.io/badge/完美支持-Google%20Antigravity%20%C2%B7%20Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Cursor-f43f5e?style=flat-square)](#30-秒极速上手)

**给 AI 一句话或一篇稿子，直接拿回广播级 1080p 纯代码动画讲解视频。**<br/>
**不用学 After Effects · 拒绝 $50/月 SaaS 订阅税 · 0 生图抽卡费 · 100% MIT 免费商用**

[**▶ 打开在线 60fps 交互画廊**](https://kaomei.github.io/explainer-video/) · [**30 秒上手**](#30-秒极速上手) · [**Antigravity 原生导演台**](#-google-antigravity-原生一等公民体验) · [**导演运镜手册**](DIRECTOR.md) · [**架构原理**](ARCHITECTURE.md)

</div>

---

## 这是什么？

**`explainer-video`**（`github.com/kaomei/explainer-video`）是一套 **100% MIT 协议开源的纯代码动画讲解视频（Motion Graphics Explainer）技能包与原生插件**，专为 **Google Antigravity**、**Claude Code**、**OpenAI Codex** 与 **Cursor** 打造。

告别昂贵且文字乱码的 AI 视频抽卡模型，也告别枯燥的“PPT 翻页式”代码幻灯片——本项目每帧画面全部由确定性前端代码（`HTML5 + HiDPI Canvas + SVG + Three.js`）绘制，内置 **免费神经网络配音与词级字幕对齐**、**14 种纯代码程序化拟音音效（Foley SFX）**、**-14 LUFS 自动闪避广播级混音**，并在出片前强制经过 **双画幅自动视觉质检（`readcheck`）**，彻底杜绝文字出界与重叠。

| 维度 | 传统 AI 视频 SaaS / 其他同类仓库 | `kaomei/explainer-video` |
| :--- | :--- | :--- |
| **开源商用授权** | 按月付费订阅，或文档采用 `CC BY-NC` 禁止商用 | **100% 纯正 MIT 协议** —— YouTube 流量变现、B 站/视频号、接甲方商单完全免费合规 |
| **单条制作成本** | 烧生图/生视频 API 抽卡费，单支几美元起 | **$0 视觉 API 成本** —— 100% 本地纯代码确定性矢量渲染，4K 级锐利不乱码 |
| **智能体生态** | 锁死单一终端工具 | **Google Antigravity 一等公民（含侧边栏可视化导演台）** + 无缝兼容 Claude Code / Codex / Cursor |
| **画幅适配** | 仅支持横屏或仅支持竖屏 Reels | **32 套风格全部原生自适应 `16:9` 横屏长视频 + `9:16` 竖屏短视频** |
| **画面质检闭环** | 盲渲交付，经常出现文字挤出屏幕或重叠 | **内置 `readcheck.mjs` 自动质检** —— 逐帧检测真实矩阵投影包围盒、重叠率与动态帧差 |

---

## 🪐 Google Antigravity 原生一等公民体验

本项目遵循开放 Agent Skills 标准，同时专门针对 **Google Antigravity** 打造了纯命令行工具无法实现的交互体验：

1. **侧边栏交互式导演台（`Explainer Studio MCP App`）**：安装插件后，在 Antigravity 侧边栏 `+` 菜单打开 **Explainer Studio**（或让 Agent 调用 `open_explainer_studio`），即可实时预览 32 套风格动态色板、切换 `16:9 / 9:16`、输入选题并一键把定制导演指令发回当前对话。
2. **本地 60fps 审片播放器（`player.js`）**：运行 `npm run serve` 在浏览器实时拖拽时间轴审片，按 `Space` 启停、一键实时切换横竖屏、按 `S` 开启安全区辅助线，满意后再一键合成高清 MP4。

---

## ⚡ 30 秒极速上手

### 环境要求
- **Node.js 20+** 与 **FFmpeg 7+**（macOS 执行 `brew install node ffmpeg`）
- **Python 3.9+** 及音频/图像标准科学库（`pip install numpy scipy Pillow edge-tts`）
- 本机已安装 **Google Chrome**（通过轻量 `playwright-core` 直接调用，无需重复下载几百 MB 浏览器包）

### 1. 克隆安装（仅 2 个轻量 npm 依赖，4 秒装完）

```bash
git clone https://github.com/kaomei/explainer-video.git
cd explainer-video
npm install
```

### 2. 挂载到你的 AI 编程工具

#### 方式 A · Google Antigravity（推荐 —— 完整激活 Skill + 侧边栏 Studio + 导演子智能体）

```bash
agy plugin install .
```

#### 方式 B · Claude Code / OpenAI Codex / Cursor

```bash
# Claude Code
ln -s "$PWD/skills/explainer-video" ~/.claude/skills/explainer-video

# OpenAI Codex
ln -s "$PWD/skills/explainer-video" ~/.codex/skills/explainer-video
```

### 3. 发一句话直接出成片

```text
用 explainer-video 的 vox-halftone（暖纸荧光笔拆解）风格，做一支 30 秒 16:9 英文讲解视频，拆解“为什么 29 美元的特价机票反而最赚钱”，带英文配音、对齐字幕和 -14 LUFS 音效。
```

```text
用 koe-monochrome（极简黑白几何哲学）风格，做一支 9:16 竖屏短视频，讲清楚“为什么普通人越忙越穷，而代码与媒体具有零边际成本杠杆”。
```

---

## 🎨 8 大视觉站台 × 32 套纯代码动效全览

> 下方所有动图均由本仓库代码 **100% 实机确定性渲染**（零素材拼凑、零生图模型）。点击任意风格名称查看导演规范 `STYLE.md`，或前往 [**在线 60fps 交互画廊**](https://kaomei.github.io/explainer-video/) 实时拖拽预览！

### <a id="01-editorial"></a>01 · 报刊拆解与深度调查（Editorial & Investigation）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#01-editorial"><img src="assets/readme/stations/01-editorial-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 01-editorial: 报刊拆解与深度调查" /></a>
  <a href="https://kaomei.github.io/explainer-video/#01-editorial"><img src="assets/readme/stations/01-editorial-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 01-editorial: 报刊拆解与深度调查" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/vox-halftone/STYLE.md"><img src="assets/readme/cards/vox-halftone.webp" width="100%" alt="暖纸荧光笔拆解 — 29美元特价机票的真实利润表" /></a><br/>
      <b>01 · <a href="styles/vox-halftone/STYLE.md">暖纸荧光笔拆解</a></b> <code>vox-halftone</code><br/>
      <sub>暖米黄新闻纸纹、撕纸证据卡片、荧光笔划重点与弹簧数据图表，一秒拉满百万播放商业拆解质感。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/nyt-scrollstory/STYLE.md"><img src="assets/readme/cards/nyt-scrollstory.webp" width="100%" alt="数据新闻长卷叙事 — 房价何时彻底甩开了工资涨幅" /></a><br/>
      <b>02 · <a href="styles/nyt-scrollstory/STYLE.md">数据新闻长卷叙事</a></b> <code>nyt-scrollstory</code><br/>
      <sub>纽约时报式象牙白数据长卷、衬线大标题、极细分割线与红灰剪刀差面积图，赋予宏观议题顶级媒体的权威叙事感。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/redacted-dossier/STYLE.md"><img src="assets/readme/cards/redacted-dossier.webp" width="100%" alt="机密档案与红线推理 — 追踪42亿美元离岸空壳资金链" /></a><br/>
      <b>03 · <a href="styles/redacted-dossier/STYLE.md">机密档案与红线推理</a></b> <code>redacted-dossier</code><br/>
      <sub>暗黑调查桌面、牛皮纸机密卷宗、黑条涂抹滑开揭秘、红线图钉串联证据与解密印章重砸，悬疑推理拉满。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/headline-collage/STYLE.md"><img src="assets/readme/cards/headline-collage.webp" width="100%" alt="报刊头条放大镜蒙太奇 — 免费试用条款里的自动扣费陷阱" /></a><br/>
      <b>04 · <a href="styles/headline-collage/STYLE.md">报刊头条放大镜蒙太奇</a></b> <code>headline-collage</code><br/>
      <sub>撕边报刊头条剪报堆叠、光学放大镜滑过细则条款、红笔下划线与大号引语横幅，极具纪实冲击力。</sub>
    </td>
  </tr>
</table>

### <a id="02-minimal"></a>02 · 极简认知与哲学随笔（Minimalist Philosophy & Essays）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#02-minimal"><img src="assets/readme/stations/02-minimal-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 02-minimal: 极简认知与哲学随笔" /></a>
  <a href="https://kaomei.github.io/explainer-video/#02-minimal"><img src="assets/readme/stations/02-minimal-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 02-minimal: 极简认知与哲学随笔" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/koe-monochrome/STYLE.md"><img src="assets/readme/cards/koe-monochrome.webp" width="100%" alt="极简黑白几何哲学 — 精神熵增与单点破局的几何学" /></a><br/>
      <b>05 · <a href="styles/koe-monochrome/STYLE.md">极简黑白几何哲学</a></b> <code>koe-monochrome</code><br/>
      <sub>纯黑曜石底色、1.8px发光极细几何线、同心轨道指针与递归决策树，一秒进入百万粉认知哲学长视频心流。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/visualize-value/STYLE.md"><img src="assets/readme/cards/visualize-value.webp" width="100%" alt="黑白商业杠杆图解 — 出卖时间与复利杠杆的本质区别" /></a><br/>
      <b>06 · <a href="styles/visualize-value/STYLE.md">黑白商业杠杆图解</a></b> <code>visualize-value</code><br/>
      <sub>极致纯黑与高反差纯白几何隐喻：线性阶梯对决指数曲线、阿基米德支点撬动巨石与韦恩图交集，一图胜千言。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/swiss-kinetic/STYLE.md"><img src="assets/readme/cards/swiss-kinetic.webp" width="100%" alt="瑞士国际主义网格字卡 — 瑞士国际主义网格的三条铁律" /></a><br/>
      <b>07 · <a href="styles/swiss-kinetic/STYLE.md">瑞士国际主义网格字卡</a></b> <code>swiss-kinetic</code><br/>
      <sub>可见建筑级网格系统、不对称超大序号、国际主义橙色几何色块滑轨与粗黑无衬线宣言，设计感炸裂。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/zen-ink-paper/STYLE.md"><img src="assets/readme/cards/zen-ink-paper.webp" width="100%" alt="羊皮纸呼吸感几何 — 长期主义的黄金分割与呼吸律动" /></a><br/>
      <b>08 · <a href="styles/zen-ink-paper/STYLE.md">羊皮纸呼吸感几何</a></b> <code>zen-ink-paper</code><br/>
      <sub>温润棉浆羊皮纸、墨色圆规几何、斐波那契黄金螺旋、呼吸感谐波摆点与双细线印章字框，静水流深。</sub>
    </td>
  </tr>
</table>

### <a id="03-finance"></a>03 · 华尔街财经与商业复盘（Finance, Markets & Wealth）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#03-finance"><img src="assets/readme/stations/03-finance-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 03-finance: 华尔街财经与商业复盘" /></a>
  <a href="https://kaomei.github.io/explainer-video/#03-finance"><img src="assets/readme/stations/03-finance-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 03-finance: 华尔街财经与商业复盘" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bloomberg-terminal/STYLE.md"><img src="assets/readme/cards/bloomberg-terminal.webp" width="100%" alt="彭博量化终端大屏 — 机构级突破行情的量化解剖" /></a><br/>
      <b>09 · <a href="styles/bloomberg-terminal/STYLE.md">彭博量化终端大屏</a></b> <code>bloomberg-terminal</code><br/>
      <sub>华尔街机构级深黑矩阵、琥珀黄指令栏、实时K线均线金叉、主力资金盘口深度与夏普Alpha遥测面板。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/neon-wealth/STYLE.md"><img src="assets/readme/cards/neon-wealth.webp" width="100%" alt="暗金霓虹财富仪表盘 — 248万美元财富飞轮的复利路径" /></a><br/>
      <b>10 · <a href="styles/neon-wealth/STYLE.md">暗金霓虹财富仪表盘</a></b> <code>neon-wealth</code><br/>
      <sub>黑曜石磨砂玻璃卡片、翡翠绿与鎏金呼吸光晕、滚动净资产计数器与贝塞尔现金流粒子。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/empire-timeline/STYLE.md"><img src="assets/readme/cards/empire-timeline.webp" width="100%" alt="商业帝国兴衰编年史 — 从3200亿市值霸主到帝国崩塌" /></a><br/>
      <b>11 · <a href="styles/empire-timeline/STYLE.md">商业帝国兴衰编年史</a></b> <code>empire-timeline</code><br/>
      <sub>纪录片级深岩灰叙事、鎏金年代标尺、3200亿美元市值巅峰崩塌山峰图与三大战略转折复盘卡片。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/versus-arena/STYLE.md"><img src="assets/readme/cards/versus-arena.webp" width="100%" alt="商业巨头 PK 竞技场 — 自建开源栈 vs 闭源商业API终极横评" /></a><br/>
      <b>12 · <a href="styles/versus-arena/STYLE.md">商业巨头 PK 竞技场</a></b> <code>versus-arena</code><br/>
      <sub>电光蓝对决烈焰橙分屏竞技场、双雄撞击出场、四维拔河指标条与加权总分冠军揭晓。</sub>
    </td>
  </tr>
</table>

### <a id="04-tech"></a>04 · AI 架构与硬核技术拆解（AI, Code & Architecture）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#04-tech"><img src="assets/readme/stations/04-tech-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 04-tech: AI 架构与硬核技术拆解" /></a>
  <a href="https://kaomei.github.io/explainer-video/#04-tech"><img src="assets/readme/stations/04-tech-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 04-tech: AI 架构与硬核技术拆解" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bento-apple/STYLE.md"><img src="assets/readme/cards/bento-apple.webp" width="100%" alt="发布会级 Bento 科技网格 — 新一代端侧推理引擎架构拆解" /></a><br/>
      <b>13 · <a href="styles/bento-apple/STYLE.md">发布会级 Bento 科技网格</a></b> <code>bento-apple</code><br/>
      <sub>钛金属发布会级Bento圆角网格、高光微边框、弹簧错峰出场与丝滑运镜特写。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/neural-blueprint/STYLE.md"><img src="assets/readme/cards/neural-blueprint.webp" width="100%" alt="大模型与智能体数据流 — 179毫秒多智能体并行闭环全流程" /></a><br/>
      <b>14 · <a href="styles/neural-blueprint/STYLE.md">大模型与智能体数据流</a></b> <code>neural-blueprint</code><br/>
      <sub>深蓝工程蓝图网格、发光Token数据流连线、三路并行Subagent工具节点与毫秒级延迟徽章。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/code-walkthrough/STYLE.md"><img src="assets/readme/cards/code-walkthrough.webp" width="100%" alt="高颜值代码演进与状态可视化 — 7行异步工作池如何消灭P99长尾延迟" /></a><br/>
      <b>15 · <a href="styles/code-walkthrough/STYLE.md">高颜值代码演进与状态可视化</a></b> <code>code-walkthrough</code><br/>
      <sub>macOS暗色代码窗口、语法高亮逐行浮现、执行光标联动右侧状态槽与O(1)延迟暴降总结。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/math-cosmos/STYLE.md"><img src="assets/readme/cards/math-cosmos.webp" width="100%" alt="3B1B 级数学几何直觉 — 用几何直觉看懂线性变换与傅里叶级数" /></a><br/>
      <b>16 · <a href="styles/math-cosmos/STYLE.md">3B1B 级数学几何直觉</a></b> <code>math-cosmos</code><br/>
      <sub>致敬3B1B的深邃数学黑板、线性变换网格平滑扭转、基向量追踪与傅里叶本轮谐波合成。</sub>
    </td>
  </tr>
</table>

### <a id="05-maps"></a>05 · 3D 地图航线与历史沙盘（Maps, History & Geopolitics）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#05-maps"><img src="assets/readme/stations/05-maps-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 05-maps: 3D 地图航线与历史沙盘" /></a>
  <a href="https://kaomei.github.io/explainer-video/#05-maps"><img src="assets/readme/stations/05-maps-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 05-maps: 3D 地图航线与历史沙盘" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/geopolitics-map/STYLE.md"><img src="assets/readme/cards/geopolitics-map.webp" width="100%" alt="地缘航线与战略海峡沙盘 — 一条海峡如何改写全球航运账单" /></a><br/>
      <b>17 · <a href="styles/geopolitics-map/STYLE.md">地缘航线与战略海峡沙盘</a></b> <code>geopolitics-map</code><br/>
      <sub>深海战略海图、跨洲际航线点亮、海峡咽喉推镜特写与航运成本冲击面板，重现顶级地缘纪录片质感。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/3d-globe-network/STYLE.md"><img src="assets/readme/cards/3d-globe-network.webp" width="100%" alt="3D 地球卫星与海底光缆网 — 99% 的全球互联网数据都在海底狂奔" /></a><br/>
      <b>18 · <a href="styles/3d-globe-network/STYLE.md">3D 地球卫星与海底光缆网</a></b> <code>3d-globe-network</code><br/>
      <sub>真实 Three.js 3D 线框地球、斐波那契城市光点、跨洋海底光缆与近地轨道脉冲弧，硬核网络基础设施大片质感。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/tactical-radar/STYLE.md"><img src="assets/readme/cards/tactical-radar.webp" width="100%" alt="雷达扫描与态势简报板 — 幽灵油轮如何在雷达屏上隐身换装" /></a><br/>
      <b>19 · <a href="styles/tactical-radar/STYLE.md">雷达扫描与态势简报板</a></b> <code>tactical-radar</code><br/>
      <sub>暗绿磷光极坐标雷达盘、实时旋转扫描束、目标航迹矢量标牌与海空态势遥测面板，硬核情报简报质感。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/historical-chronicle/STYLE.md"><img src="assets/readme/cards/historical-chronicle.webp" width="100%" alt="羊皮古卷丝路编年史 — 1498 年：海洋帆船如何改写千年丝路" /></a><br/>
      <b>20 · <a href="styles/historical-chronicle/STYLE.md">羊皮古卷丝路编年史</a></b> <code>historical-chronicle</code><br/>
      <sub>暖褐羊皮古卷肌理、复古墨线海陆舆图、旋转星盘罗盘玫瑰与跨世纪丝绸香料航路演进，极具人文历史厚重感。</sub>
    </td>
  </tr>
</table>

### <a id="06-science"></a>06 · 科学宇宙与工程剖面（Science, Space & Teardowns）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#06-science"><img src="assets/readme/stations/06-science-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 06-science: 科学宇宙与工程剖面" /></a>
  <a href="https://kaomei.github.io/explainer-video/#06-science"><img src="assets/readme/stations/06-science-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 06-science: 科学宇宙与工程剖面" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/kurzgesagt-cosmos/STYLE.md"><img src="assets/readme/cards/kurzgesagt-cosmos.webp" width="100%" alt="扁平炫彩宇宙尺度科普 — 为什么橙矮星才是宇宙生命的完美家园" /></a><br/>
      <b>21 · <a href="styles/kurzgesagt-cosmos/STYLE.md">扁平炫彩宇宙尺度科普</a></b> <code>kurzgesagt-cosmos</code><br/>
      <sub>深邃宇宙靛蓝底色、高饱和扁平几何星球、圆角云带与宜居带尺度圆环，致敬世界顶级科普动画美学。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/engineering-blueprint/STYLE.md"><img src="assets/readme/cards/engineering-blueprint.webp" width="100%" alt="普鲁士蓝工程制图剖面 — 齿轮传动涡扇发动机如何省下 18% 燃油" /></a><br/>
      <b>22 · <a href="styles/engineering-blueprint/STYLE.md">普鲁士蓝工程制图剖面</a></b> <code>engineering-blueprint</code><br/>
      <sub>普鲁士蓝工程制图纸、数学级精准啮合行星齿轮组、气动流场矢量与公差标注栏，硬核机械工业美学。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/exploded-3d/STYLE.md"><img src="assets/readme/cards/exploded-3d.webp" width="100%" alt="3D 硬件分层爆炸拆解 — 拆开一颗 1200W 算力芯片的四层内脏" /></a><br/>
      <b>23 · <a href="styles/exploded-3d/STYLE.md">3D 硬件分层爆炸拆解</a></b> <code>exploded-3d</code><br/>
      <sub>真实 Three.js 硬件分层爆炸视图、均热板/HBM硅晶粒/中介层丝滑纵向拆解与引线规格标注，发布会级产品透视质感。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/bio-cell-pulse/STYLE.md"><img src="assets/readme/cards/bio-cell-pulse.webp" width="100%" alt="微观分子与双螺旋节律 — 单碱基编辑如何精准改写一个生命字母" /></a><br/>
      <b>24 · <a href="styles/bio-cell-pulse/STYLE.md">微观分子与双螺旋节律</a></b> <code>bio-cell-pulse</code><br/>
      <sub>深海生物荧光青绿景深、3D 投影双螺旋碱基对点亮、CRISPR 靶向编辑光环与显微镜十字标尺，生命科学大片质感。</sub>
    </td>
  </tr>
</table>

### <a id="07-product"></a>07 · 产品发布与界面穿梭（SaaS, Product & UI Motion）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#07-product"><img src="assets/readme/stations/07-product-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 07-product: 产品发布与界面穿梭" /></a>
  <a href="https://kaomei.github.io/explainer-video/#07-product"><img src="assets/readme/stations/07-product-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 07-product: 产品发布与界面穿梭" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/saas-camera-tour/STYLE.md"><img src="assets/readme/cards/saas-camera-tour.webp" width="100%" alt="光标跟随产品实机穿梭 — 一键部署 AI 自动化增长工作流" /></a><br/>
      <b>25 · <a href="styles/saas-camera-tour/STYLE.md">光标跟随产品实机穿梭</a></b> <code>saas-camera-tour</code><br/>
      <sub>Linear/Stripe 级暗紫灰高质感界面、矢量光标丝滑点击涟漪、镜头推近数据卡片与自动化状态胶囊。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/cli-hacker-demo/STYLE.md"><img src="assets/readme/cards/cli-hacker-demo.webp" width="100%" alt="极客终端极速跑分秀 — 一行命令 0.8 秒冷启动极速构建" /></a><br/>
      <b>26 · <a href="styles/cli-hacker-demo/STYLE.md">极客终端极速跑分秀</a></b> <code>cli-hacker-demo</code><br/>
      <sub>硬核黑客终端开机质感：逐字敲击命令、并行 Worker 满格进度条与 0.8s 零税率跑分碾压对比。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/chat-story-thread/STYLE.md"><img src="assets/readme/cards/chat-story-thread.webp" width="100%" alt="智能体对话流推演剧场 — 一句话把 Q3 财报变成 60 秒科普片" /></a><br/>
      <b>27 · <a href="styles/chat-story-thread/STYLE.md">智能体对话流推演剧场</a></b> <code>chat-story-thread</code><br/>
      <sub>暗色毛玻璃对话剧场：用户指令气泡弹入、Agent 工具链推理展开与内联成品视频卡片。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/funnel-conversion/STYLE.md"><img src="assets/readme/cards/funnel-conversion.webp" width="100%" alt="增长漏斗与转化率拆解 — 堵住激活漏斗缺口：转化率暴涨 2.8 倍" /></a><br/>
      <b>28 · <a href="styles/funnel-conversion/STYLE.md">增长漏斗与转化率拆解</a></b> <code>funnel-conversion</code><br/>
      <sub>四阶流光粒子增长漏斗、流失卡点红转绿激活翻倍，直观呈现 ARR 复利跃升。</sub>
    </td>
  </tr>
</table>

### <a id="08-kinetic"></a>08 · 快节奏榜单与粒子模拟（High-Tempo Rankings & Simulations）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#08-kinetic"><img src="assets/readme/stations/08-kinetic-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 08-kinetic: 快节奏榜单与粒子模拟" /></a>
  <a href="https://kaomei.github.io/explainer-video/#08-kinetic"><img src="assets/readme/stations/08-kinetic-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 08-kinetic: 快节奏榜单与粒子模拟" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/tier-list-ranking/STYLE.md"><img src="assets/readme/cards/tier-list-ranking.webp" width="100%" alt="S/A/B/C 动态评级榜单 — 2026 视频生产力工具终极评级" /></a><br/>
      <b>29 · <a href="styles/tier-list-ranking/STYLE.md">S/A/B/C 动态评级榜单</a></b> <code>tier-list-ranking</code><br/>
      <sub>经典 YouTube 爆款 S/A/B/C 评级看板：候选卡片弹簧归位、S 级震屏暴击与高分皇冠认证。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/bar-chart-race/STYLE.md"><img src="assets/readme/cards/bar-chart-race.webp" width="100%" alt="年度动态排行榜超车竞速 — AI 原生工作流如何从垫底逆袭登顶 (2020–2026)" /></a><br/>
      <b>30 · <a href="styles/bar-chart-race/STYLE.md">年度动态排行榜超车竞速</a></b> <code>bar-chart-race</code><br/>
      <sub>丝滑插值的 2020–2026 年度排位竞速：横向彩条动态超车、数值实时跳动与巨型年份水印。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/crowd-simulation/STYLE.md"><img src="assets/readme/cards/crowd-simulation.webp" width="100%" alt="百人粒子概率分布实验 — 120 个同起点粒子的复利分化实验" /></a><br/>
      <b>31 · <a href="styles/crowd-simulation/STYLE.md">百人粒子概率分布实验</a></b> <code>crowd-simulation</code><br/>
      <sub>Primer/Kurzgesagt 风格百人粒子实验：120 个独立发光个体穿过概率分流器，直观验证二八复利定律。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/kinetic-manifesto/STYLE.md"><img src="assets/readme/cards/kinetic-manifesto.webp" width="100%" alt="高能重拍撞色大字宣言 — 别再手搓 PPT：用代码日更每一帧" /></a><br/>
      <b>32 · <a href="styles/kinetic-manifesto/STYLE.md">高能重拍撞色大字宣言</a></b> <code>kinetic-manifesto</code><br/>
      <sub>瑞士海报风撞色重拍大字：烈焰橙、暗夜荧光薄荷与暖白几何画框，卡点炸场零废话。</sub>
    </td>
  </tr>
</table>



---

## 🤝 姐妹万星旗舰项目

想做**有角色表演、幽默反转的火柴人叙事动画**？欢迎搭配使用同门近万星开源旗舰：

- 🎬 [**`kaomei/stickman-video-director`**](https://github.com/kaomei/stickman-video-director)（**10,000+ ⭐**）—— 一句话把剧本变成 20+ 种画风的火柴人故事视频（含配音、字幕与音效）。
- 💬 **创作者交流社区**：英文 Telegram 群 [**t.me/stickmanskill**](https://telegram.me/stickmanskill)（1,000+ 创作者） · 关注 X [**@CrazyKaomei**](https://x.com/CrazyKaomei) 获取最新开源弹药！

---

## 📄 开源协议

基于 [**MIT License**](LICENSE) 开源 —— 个人自媒体、YouTube 获利计划（YPP）、企业宣传片与商业接单均可 100% 免费自由使用。欢迎点亮右上角 **⭐ Star** 支持后续更多视觉风格更新！
