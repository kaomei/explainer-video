<div align="center">

[**🇺🇸 English**](README.md) · [**🇨🇳 简体中文**](README.zh-CN.md) · [**🌐 在线 60fps 实时画廊**](https://kaomei.github.io/explainer-video/) · [**📖 全部风格索引**](styles/INDEX.md)

<a href="https://kaomei.github.io/explainer-video/">
  <img src="assets/readme/cover-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Explainer Video Studio — 50 套纯代码 3D 与高定动画视频风格" />
  <img src="assets/readme/cover-zh-light.webp#gh-light-mode-only" width="100%" alt="Explainer Video Studio — 50 套纯代码 3D 与高定动画视频风格" />
</a>

<br/>

[![License: MIT](https://img.shields.io/badge/协议-MIT%20(100%25%20免费可商用)-10b981?style=flat-square)](LICENSE)
[![Styles](https://img.shields.io/badge/纯代码高定风格-50%20(8%20大应用场景)-38bdf8?style=flat-square)](#8-大应用场景--50-套纯代码大片全览)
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
| **画幅适配** | 仅支持横屏或仅支持竖屏 Reels | **50 套风格全部原生自适应 `16:9` 横屏长视频 + `9:16` 竖屏短视频** |
| **画面质检闭环** | 盲渲交付，经常出现文字挤出屏幕或重叠 | **内置 `readcheck.mjs` 自动质检** —— 逐帧检测真实矩阵投影包围盒、重叠率与动态帧差 |

---

## 🪐 Google Antigravity 原生一等公民体验

本项目遵循开放 Agent Skills 标准，同时专门针对 **Google Antigravity** 打造了纯命令行工具无法实现的交互体验：

1. **侧边栏交互式导演台（`Explainer Studio MCP App`）**：安装插件后，在 Antigravity 侧边栏 `+` 菜单打开 **Explainer Studio**（或让 Agent 调用 `open_explainer_studio`），即可实时预览 50 套风格动态色板、切换 `16:9 / 9:16`、输入选题并一键把定制导演指令发回当前对话。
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

## 🎨 8 大应用场景 × 50 套纯代码大片全览

> 下方所有动图均由本仓库代码 **100% 实机确定性渲染**（零素材拼凑、零生图模型）。点击任意风格名称查看导演规范 `STYLE.md`，或前往 [**在线 60fps 交互画廊**](https://kaomei.github.io/explainer-video/) 实时拖拽预览！

### <a id="01-product-launch"></a>01 · 产品、App 与开源项目首发大片（Product, App & Open-Source Launches）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#01-product-launch"><img src="assets/readme/stations/01-product-launch-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 01-product-launch: 产品、App 与开源项目首发大片" /></a>
  <a href="https://kaomei.github.io/explainer-video/#01-product-launch"><img src="assets/readme/stations/01-product-launch-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 01-product-launch: 产品、App 与开源项目首发大片" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/macbook-3d-showcase/STYLE.md"><img src="assets/readme/cards/macbook-3d-showcase.webp" width="100%" alt="3D 钛金属笔记本实机发布大片 — 无需 AE：纯代码直出苹果级 3D 实机发布片" /></a><br/>
      <b>01 · <a href="styles/macbook-3d-showcase/STYLE.md">3D 钛金属笔记本实机发布大片</a></b> <code>macbook-3d-showcase</code><br/>
      <sub>Three.js 金属质感笔记本开盖特写、屏幕实时动态 UI 贴图、3D 悬浮卡片拆解与发布会级轮廓光运镜。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/saas-spatial-tour/STYLE.md"><img src="assets/readme/cards/saas-spatial-tour.webp" width="100%" alt="Linear 级 3D 空间毛玻璃 SaaS 导览大片 — 纯代码打造 Linear 级 3D 空间毛玻璃产品导览" /></a><br/>
      <b>02 · <a href="styles/saas-spatial-tour/STYLE.md">Linear 级 3D 空间毛玻璃 SaaS 导览大片</a></b> <code>saas-spatial-tour</code><br/>
      <sub>CSS3 1300px 空间透视毛玻璃工作台、流光光标点击冲击波、悬浮 ⌘K 命令面板、MRR 暴涨 +664% 与三联空间卡片收官。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/iphone-spatial-reel/STYLE.md"><img src="assets/readme/cards/iphone-spatial-reel.webp" width="100%" alt="3D 手机灵动岛与移动应用大片 — 告别平庸录屏：暖棚 3D 灵动岛实机大片" /></a><br/>
      <b>03 · <a href="styles/iphone-spatial-reel/STYLE.md">3D 手机灵动岛与移动应用大片</a></b> <code>iphone-spatial-reel</code><br/>
      <sub>暖调摄影棚级 Three.js 钛金属手机实机、实时 60fps 灵动岛声波交互、滑动卡片流与 3D 空间追踪标注。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/spatial-command-k/STYLE.md"><img src="assets/readme/cards/spatial-command-k.webp" width="100%" alt="空间毛玻璃快捷指令发布片 — 一键 ⌘K 极速部署：空间极光毛玻璃官宣片" /></a><br/>
      <b>04 · <a href="styles/spatial-command-k/STYLE.md">空间毛玻璃快捷指令发布片</a></b> <code>spatial-command-k</code><br/>
      <sub>实时 GPU 极光丝绸着色器搭配 Raycast / Linear 级空间毛玻璃 ⌘K 搜索框、光标冲击波与全球边缘节点动效。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/github-3d-skyline/STYLE.md"><img src="assets/readme/cards/github-3d-skyline.webp" width="100%" alt="GitHub 3D 贡献摩天楼与开源官宣片 — 从第一行代码到 30,000 Star：GitHub 3D 摩天楼官宣片" /></a><br/>
      <b>05 · <a href="styles/github-3d-skyline/STYLE.md">GitHub 3D 贡献摩天楼与开源官宣片</a></b> <code>github-3d-skyline</code><br/>
      <sub>16×7 翡翠绿 3D 代码贡献摩天楼矩阵、低空无人机穿梭运镜、4 倍金色爆款发布丰碑与 30,000 Star 开源官宣终章。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/bento-keynote/STYLE.md"><img src="assets/readme/cards/bento-keynote.webp" width="100%" alt="苹果发布会级昼光流光 Bento 矩阵 — 昼光钛银 Bento 矩阵：六大核心卖点一镜到底" /></a><br/>
      <b>06 · <a href="styles/bento-keynote/STYLE.md">苹果发布会级昼光流光 Bento 矩阵</a></b> <code>bento-keynote</code><br/>
      <sub>苹果发布会级明亮钛银昼光 Bento 规格矩阵、2.3 倍神经网络芯片微距俯冲、横移甩镜与旗舰参数墙终章。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/product-hunt-teaser/STYLE.md"><img src="assets/readme/cards/product-hunt-teaser.webp" width="100%" alt="Product Hunt 榜一高转化产品路演片 — 终结高昂工具税：冲击 Product Hunt 日榜第一" /></a><br/>
      <b>07 · <a href="styles/product-hunt-teaser/STYLE.md">Product Hunt 榜一高转化产品路演片</a></b> <code>product-hunt-teaser</code><br/>
      <sub>痛点账单堆叠粉碎、珊瑚橙黑曜石 3D 翻转揭晓、2×2 创客五星好评墙、▲ 1,940 脉冲投票箱与日榜第一金桂冠奖杯。</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="02-viral-shorts"></a>02 · 爆款竖屏短视频、热帖与竞赛榜（Viral Shorts, X Threads & Rankings）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#02-viral-shorts"><img src="assets/readme/stations/02-viral-shorts-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 02-viral-shorts: 爆款竖屏短视频、热帖与竞赛榜" /></a>
  <a href="https://kaomei.github.io/explainer-video/#02-viral-shorts"><img src="assets/readme/stations/02-viral-shorts-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 02-viral-shorts: 爆款竖屏短视频、热帖与竞赛榜" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/kinetic-stomp-drums/STYLE.md"><img src="assets/readme/cards/kinetic-stomp-drums.webp" width="100%" alt="鼓点卡点满屏色彩反转暴击字卡 — 停止划走！写下一句提示词，拥有你的 60 帧片场" /></a><br/>
      <b>08 · <a href="styles/kinetic-stomp-drums/STYLE.md">鼓点卡点满屏色彩反转暴击字卡</a></b> <code>kinetic-stomp-drums</code><br/>
      <sub>苹果 Don't Blink 级高燃鼓点卡点、每 2.5 秒满屏高饱和色彩反转、弹簧暴击超大字卡与镜头冲击。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/social-thread-viral/STYLE.md"><img src="assets/readme/cards/social-thread-viral.webp" width="100%" alt="百万浏览 X 神帖与聊天实锤拆解 — 200 行代码引爆 480 万浏览：X 神帖与零外包账单实锤" /></a><br/>
      <b>09 · <a href="styles/social-thread-viral/STYLE.md">百万浏览 X 神帖与聊天实锤拆解</a></b> <code>social-thread-viral</code><br/>
      <sub>超写实 3D 暗黑毛玻璃 X 爆款神帖（480万浏览）、内部群聊实锤与表情互动、1.35 倍红黄圈账单特写与爆款增长公式拆解。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bar-chart-race/STYLE.md"><img src="assets/readme/cards/bar-chart-race.webp" width="100%" alt="暖白财经报刊跨年代王座超车榜 — 2018–2026 制作份额排位赛：纯代码引擎如何从第 6 逆袭登顶" /></a><br/>
      <b>10 · <a href="styles/bar-chart-race/STYLE.md">暖白财经报刊跨年代王座超车榜</a></b> <code>bar-chart-race</code><br/>
      <sub>经济学人暖白财经报刊纸张质感、6 赛道丝滑弹簧换位超车、中段逆袭角标与 2026 登顶夺冠定格。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/tier-list-arena/STYLE.md"><img src="assets/readme/cards/tier-list-arena.webp" width="100%" alt="S 级封神榜卡片暴击评级 — 五大视频工作流残酷评级：谁能斩获 9.9 分 S 级封神王座" /></a><br/>
      <b>11 · <a href="styles/tier-list-arena/STYLE.md">S 级封神榜卡片暴击评级</a></b> <code>tier-list-arena</code><br/>
      <sub>五档高饱和 S–D 评级竞技场、候选卡片连环暴击落位、A 级悬念假动作与金色冲击波 S 级封神夺冠。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/versus-head2head/STYLE.md"><img src="assets/readme/cards/versus-head2head.webp" width="100%" alt="商业与科技巨头正面对决竞技场 — 开源权重 vs 闭源 API：企业级 AI 终极正面对决" /></a><br/>
      <b>12 · <a href="styles/versus-head2head/STYLE.md">商业与科技巨头正面对决竞技场</a></b> <code>versus-head2head</code><br/>
      <sub>电光蓝与烈焰橙斜切分屏竞技场、双雄对撞震屏开场、四回合拔河拉锯条、实时变形五维雷达图与冠军加冕终局裁决。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/hook-myth-buster/STYLE.md"><img src="assets/readme/cards/hook-myth-buster.webp" width="100%" alt="反常识辟谣撕裂反转短视频 — 93% 创作者深信的日更谎言：1条精品钩子碾压30条水视频" /></a><br/>
      <b>13 · <a href="styles/hook-myth-buster/STYLE.md">反常识辟谣撕裂反转短视频</a></b> <code>hook-myth-buster</code><br/>
      <sub>全屏红黑辟谣海报与重锤印章、斜向闪电撕裂反转翠绿留存实验室、三张黄金法则扇形卡与高收藏率公式金库。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/year-wrapped-recap/STYLE.md"><img src="assets/readme/cards/year-wrapped-recap.webp" width="100%" alt="Spotify 级年度高光战报炫彩大片 — 2026 年度动态视觉战报：全球前 0.2% 视觉架构师" /></a><br/>
      <b>14 · <a href="styles/year-wrapped-recap/STYLE.md">Spotify 级年度高光战报炫彩大片</a></b> <code>year-wrapped-recap</code><br/>
      <sub>全屏高饱和多巴胺撞色盛宴：旋转荧光星芒缎带、全息镭射黑胶、孟菲斯阶梯拱门滚轮里程表、五色流派胶囊榜与 3D 全息人格塔罗卡。</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="03-ai-tech"></a>03 · AI 大模型、Agent 编排与代码教程（AI Models, Agent Swarms & Code Tutorials）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#03-ai-tech"><img src="assets/readme/stations/03-ai-tech-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 03-ai-tech: AI 大模型、Agent 编排与代码教程" /></a>
  <a href="https://kaomei.github.io/explainer-video/#03-ai-tech"><img src="assets/readme/stations/03-ai-tech-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 03-ai-tech: AI 大模型、Agent 编排与代码教程" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/agent-swarm-orch/STYLE.md"><img src="assets/readme/cards/agent-swarm-orch.webp" width="100%" alt="多智能体并发编排全景中枢 — 一条指令唤醒六路智能体：并发编排与毫秒级自愈全流程" /></a><br/>
      <b>15 · <a href="styles/agent-swarm-orch/STYLE.md">多智能体并发编排全景中枢</a></b> <code>agent-swarm-orch</code><br/>
      <sub>未来感六路智能体并发指挥中枢：六边形中枢核心拆解、实时玻璃态沙盒迷你窗、贝塞尔数据光球流、QA 自动修复闭环与 18 秒成片聚变。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/cinema-code-diff/STYLE.md"><img src="assets/readme/cards/cinema-code-diff.webp" width="100%" alt="高颜值代码重构对比与性能暴涨 — 四行代码干掉 O(n²) 瓶颈：延迟从 840ms 暴降至 3.8ms" /></a><br/>
      <b>16 · <a href="styles/cinema-code-diff/STYLE.md">高颜值代码重构对比与性能暴涨</a></b> <code>cinema-code-diff</code><br/>
      <sub>GitHub Dark 专业编辑器热点定位、动态 Git Diff 行级重构、CPU 火焰图 220 倍性能飙升与 148 项全绿基准验证。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/llm-transformer-3d/STYLE.md"><img src="assets/readme/cards/llm-transformer-3d.webp" width="100%" alt="Three.js 3D 大模型注意力矩阵透视 — 透视 3D Transformer：从词元嵌入到 94.2% 概率塔输出" /></a><br/>
      <b>17 · <a href="styles/llm-transformer-3d/STYLE.md">Three.js 3D 大模型注意力矩阵透视</a></b> <code>llm-transformer-3d</code><br/>
      <sub>Three.js 3D 词元立方体、24 道弯曲自注意力光束、4 层半透明张量激活板与 Softmax 概率高塔。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/system-arch-iso/STYLE.md"><img src="assets/readme/cards/system-arch-iso.webp" width="100%" alt="2.5D 云原生高并发架构沙盘 — 单秒 10 万并发如何稳如泰山：云原生架构全链路拆解" /></a><br/>
      <b>18 · <a href="styles/system-arch-iso/STYLE.md">2.5D 云原生高并发架构沙盘</a></b> <code>system-arch-iso</code><br/>
      <sub>清爽浅灰建筑级 2.5D 轴测沙盘：10 万并发边缘 CDN 吸收、自动扩缩容计算节点、Redis 与异步削峰队列。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/cli-terminal-launch/STYLE.md"><img src="assets/readme/cards/cli-terminal-launch.webp" width="100%" alt="极客霓虹毛玻璃 CLI 终端超燃发布片 — 一行 npx 命令：285 毫秒并发直出 1080p 发布大片" /></a><br/>
      <b>19 · <a href="styles/cli-terminal-launch/STYLE.md">极客霓虹毛玻璃 CLI 终端超燃发布片</a></b> <code>cli-terminal-launch</code><br/>
      <sub>macOS 极光网格壁纸上的霓虹毛玻璃终端、毫秒级并发进度条、分屏 3D 成片预览器弹出与一行 npm 安装收尾。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/ai-benchmark-arena/STYLE.md"><img src="assets/readme/cards/ai-benchmark-arena.webp" width="100%" alt="前沿大模型智商与价格帕累托冲刺榜 — 智商第一、价格直降 92%：冲破大模型帕累托前沿" /></a><br/>
      <b>20 · <a href="styles/ai-benchmark-arena/STYLE.md">前沿大模型智商与价格帕累托冲刺榜</a></b> <code>ai-benchmark-arena</code><br/>
      <sub>大模型 Elo 智商与推理成本帕累托黄金象限、新模型冲刺弯曲前沿曲线、SWE/GPQA 极速竞赛条与高管对比矩阵。</sub>
    </td>
  </tr>
</table>

### <a id="04-documentary"></a>04 · 深度商业调查、罪案悬疑与传记纪实（Investigations, True Crime & Biographies）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#04-documentary"><img src="assets/readme/stations/04-documentary-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 04-documentary: 深度商业调查、罪案悬疑与传记纪实" /></a>
  <a href="https://kaomei.github.io/explainer-video/#04-documentary"><img src="assets/readme/stations/04-documentary-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 04-documentary: 深度商业调查、罪案悬疑与传记纪实" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/vox-halftone/STYLE.md"><img src="assets/readme/cards/vox-halftone.webp" width="100%" alt="Vox 暖纸剪报与荧光笔拆解 — 29 美元特价机票如何靠隐藏费用狂赚数十亿" /></a><br/>
      <b>21 · <a href="styles/vox-halftone/STYLE.md">Vox 暖纸剪报与荧光笔拆解</a></b> <code>vox-halftone</code><br/>
      <sub>温暖报刊纤维肌理、半色调网点阴影、手撕票据卡片、实时斜头荧光笔涂抹与工程剖面图解。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/magnates-corkboard/STYLE.md"><img src="assets/readme/cards/magnates-corkboard.webp" width="100%" alt="罪案软木板宝丽来与红毛线探案 — 34.2 亿美元午夜蒸发案：探案软木板全链条还原" /></a><br/>
      <b>22 · <a href="styles/magnates-corkboard/STYLE.md">罪案软木板宝丽来与红毛线探案</a></b> <code>magnates-corkboard</code><br/>
      <sub>全画幅五张宝丽来物证软木板、钨丝手电筒扫光、紧绷红毛线追踪、旋转泄密录音磁带与联邦查封红章。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/coldfusion-empire/STYLE.md"><img src="assets/readme/cards/coldfusion-empire.webp" width="100%" alt="商业帝国盛衰胶片纪实 — 3400 亿美元商业帝国从狂热巅峰到瞬间崩塌全纪实" /></a><br/>
      <b>23 · <a href="styles/coldfusion-empire/STYLE.md">商业帝国盛衰胶片纪实</a></b> <code>coldfusion-empire</code><br/>
      <sub>35mm 胶片齿孔与钨丝灯漏光质感、黄金年代转盘、3400 亿市值巅峰金字塔、高杠杆积木崩塌与商业帝国尸检档案。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/headline-microfiche/STYLE.md"><img src="assets/readme/cards/headline-microfiche.webp" width="100%" alt="历史报刊档案与光学放大镜蒙太奇 — 百年科技恐慌档案：从电力、互联网到 AI Agent" /></a><br/>
      <b>24 · <a href="styles/headline-microfiche/STYLE.md">历史报刊档案与光学放大镜蒙太奇</a></b> <code>headline-microfiche</code><br/>
      <sub>复古棕褐报刊档案台、四代历史头版连环摔落、1.55倍光学黄铜放大镜扫读与钢笔墨水S曲线。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/declassified-redacted/STYLE.md"><img src="assets/readme/cards/declassified-redacted.webp" width="100%" alt="绝密档案袋与紫外线黑条解密纪实 — 夜幕计划解密：紫外线透视 6.4 亿美元绝密电报" /></a><br/>
      <b>25 · <a href="styles/declassified-redacted/STYLE.md">绝密档案袋与紫外线黑条解密纪实</a></b> <code>declassified-redacted</code><br/>
      <sub>暗黑拉丝钢桌面上的牛皮纸绝密档案袋、曲别针证件剪影、解密红章，以及逐行溶解黑条显影真相的青紫紫外线扫描光束。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/split-timeline-heist/STYLE.md"><img src="assets/readme/cards/split-timeline-heist.webp" width="100%" alt="奈飞级三屏同步毫秒倒计时危机复盘 — 零点危机：四分钟系统级连环熔断全复盘" /></a><br/>
      <b>26 · <a href="styles/split-timeline-heist/STYLE.md">奈飞级三屏同步毫秒倒计时危机复盘</a></b> <code>split-timeline-heist</code><br/>
      <sub>顶部猩红毫秒级倒计时统筹三路同步监控分屏（航迹应答机雷达、控制室声谱波形、流动性核心压力柱），最终定格为四分钟危机崩盘时间轴。</sub>
    </td>
  </tr>
</table>

### <a id="05-finance-maps"></a>05 · 商业财经、财报桑基图与全球沙盘（Finance, Earnings & Geopolitical Maps）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#05-finance-maps"><img src="assets/readme/stations/05-finance-maps-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 05-finance-maps: 商业财经、财报桑基图与全球沙盘" /></a>
  <a href="https://kaomei.github.io/explainer-video/#05-finance-maps"><img src="assets/readme/stations/05-finance-maps-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 05-finance-maps: 商业财经、财报桑基图与全球沙盘" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bloomberg-quant/STYLE.md"><img src="assets/readme/cards/bloomberg-quant.webp" width="100%" alt="华尔街四屏量化交易终端 — 拆解华尔街百亿级量化 Gamma 逼空微观机制" /></a><br/>
      <b>27 · <a href="styles/bloomberg-quant/STYLE.md">华尔街四屏量化交易终端</a></b> <code>bloomberg-quant</code><br/>
      <sub>经典黑底琥珀金华尔街四屏交易台、实时 K 线量价突破、Level-2 买卖盘流动性深度墙、期权 Gamma 逼空曲线与夏普归因矩阵。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/3d-globe-network/STYLE.md"><img src="assets/readme/cards/3d-globe-network.webp" width="100%" alt="3D 地球海底光缆与星链轨道网 — 跨越深海与低轨：全球 99% 互联网流量的真实动脉" /></a><br/>
      <b>28 · <a href="styles/3d-globe-network/STYLE.md">3D 地球海底光缆与星链轨道网</a></b> <code>3d-globe-network</code><br/>
      <sub>900 点斐波那契大陆信标、菲涅尔大气辉光、海底光缆大圆弧线脉冲与低轨卫星环绕实景运镜。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/geopolitics-chokepoint/STYLE.md"><img src="assets/readme/cards/geopolitics-chokepoint.webp" width="100%" alt="战略海峡声呐海图与能源封锁警报 — 21 英里咽喉：霍尔木兹海峡能源封锁冲击波" /></a><br/>
      <b>29 · <a href="styles/geopolitics-chokepoint/STYLE.md">战略海峡声呐海图与能源封锁警报</a></b> <code>geopolitics-chokepoint</code><br/>
      <sub>高精度 30+ 顶点霍尔木兹海峡水文海图、三层等深线、旋转青色声呐扫描、超级油轮航迹、1.7 倍航道封锁推进、布伦特原油暴涨与全球三大咽喉风险榜。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/wealth-compounding/STYLE.md"><img src="assets/readme/cards/wealth-compounding.webp" width="100%" alt="暗翠流金资产管道与复利飞轮 — 搭建暗翠流金现金流管道与复利逃逸飞轮" /></a><br/>
      <b>30 · <a href="styles/wealth-compounding/STYLE.md">暗翠流金资产管道与复利飞轮</a></b> <code>wealth-compounding</code><br/>
      <sub>暗翠丝绒质感、流金桑基现金流管道、加速旋转复利飞轮、被动收益超越支出的财务逃逸速度交汇点与四支柱资产金库。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/isometric-city-3d/STYLE.md"><img src="assets/readme/cards/isometric-city-3d.webp" width="100%" alt="3D 等距微缩智能城市与物流沙盘 — 14 分钟极速送达：微缩沙盘拆解智能城市无人履约网" /></a><br/>
      <b>31 · <a href="styles/isometric-city-3d/STYLE.md">3D 等距微缩智能城市与物流沙盘</a></b> <code>isometric-city-3d</code><br/>
      <sub>晴空暖阳正交等距 3D 建筑沙盘：弹性生长街区、玻璃写字楼、绿地林木与自动驾驶物流车队实时追踪。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/macro-cycle-clock/STYLE.md"><img src="assets/readme/cards/macro-cycle-clock.webp" width="100%" alt="达利欧经济机器五齿轮咬合与周期巨钟 — 五枚咬合齿轮看懂达利欧经济机器与周期轮动" /></a><br/>
      <b>32 · <a href="styles/macro-cycle-clock/STYLE.md">达利欧经济机器五齿轮咬合与周期巨钟</a></b> <code>macro-cycle-clock</code><br/>
      <sub>达利欧《经济机器》精密黄铜五齿轮物理咬合传动、降息宽松扭矩加速、通胀过热刹车反转与四象限宏观周期罗盘巨钟。</sub>
    </td>
  </tr>
</table>

### <a id="06-science-3d"></a>06 · 宇宙奇观、硬件芯片拆解与微观科学（Space, Chip Teardowns & Bio-Science）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#06-science-3d"><img src="assets/readme/stations/06-science-3d-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 06-science-3d: 宇宙奇观、硬件芯片拆解与微观科学" /></a>
  <a href="https://kaomei.github.io/explainer-video/#06-science-3d"><img src="assets/readme/stations/06-science-3d-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 06-science-3d: 宇宙奇观、硬件芯片拆解与微观科学" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/blackhole-glsl/STYLE.md"><img src="assets/readme/cards/blackhole-glsl.webp" width="100%" alt="GLSL 黑洞引力透镜与吸积盘 — 纯代码实时引力透镜：窥见黑洞视界边缘" /></a><br/>
      <b>33 · <a href="styles/blackhole-glsl/STYLE.md">GLSL 黑洞引力透镜与吸积盘</a></b> <code>blackhole-glsl</code><br/>
      <sub>WebGL 实时光线步进黑洞视界、光子球环、多普勒频移吸积盘与爱因斯坦引力透镜星空。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/exploded-3d/STYLE.md"><img src="assets/readme/cards/exploded-3d.webp" width="100%" alt="3D 算力芯片五层爆炸解剖图 — 解剖 1200W 算力怪兽：五层 CoWoS 先进封装 3D 爆炸图" /></a><br/>
      <b>34 · <a href="styles/exploded-3d/STYLE.md">3D 算力芯片五层爆炸解剖图</a></b> <code>exploded-3d</code><br/>
      <sub>五层 PBR 金属算力芯片爆炸拆解：CNC 纯铜均热鳍片、双 Tensor 核心、8 颗 HBM3e、硅中介层、绿金基板与 BGA 针脚。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/lidar-point-cloud/STYLE.md"><img src="assets/readme/cards/lidar-point-cloud.webp" width="100%" alt="3D 激光雷达两万点云地形扫描 — 毫米级三维数字孪生：1.8 万点激光雷达重现峡谷悬索桥巡检" /></a><br/>
      <b>35 · <a href="styles/lidar-point-cloud/STYLE.md">3D 激光雷达两万点云地形扫描</a></b> <code>lidar-point-cloud</code><br/>
      <sub>1.8 万点确定性三维峡谷、河床与悬索桥点云：青色激光脉冲波扫描显影、高程热力图与结构应力异常框选。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/kurzgesagt-cosmos/STYLE.md"><img src="assets/readme/cards/kurzgesagt-cosmos.webp" width="100%" alt="扁平炫彩宇宙飞船与系外生态 — 跨越光年：寻找宇宙宜居带里的第二颗地球" /></a><br/>
      <b>36 · <a href="styles/kurzgesagt-cosmos/STYLE.md">扁平炫彩宇宙飞船与系外生态</a></b> <code>kurzgesagt-cosmos</code><br/>
      <sub>深紫品红星云、胶囊云层行星、几何探测器尾焰、宜居带轨道环与圆润宇航小鸟吉祥物。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bio-cellular-micro/STYLE.md"><img src="assets/readme/cards/bio-cellular-micro.webp" width="100%" alt="荧光共聚焦显微镜细胞与基因编辑 — 纳米级生命编程：从脂质递送到 CRISPR 精准编辑" /></a><br/>
      <b>37 · <a href="styles/bio-cellular-micro/STYLE.md">荧光共聚焦显微镜细胞与基因编辑</a></b> <code>bio-cellular-micro</code><br/>
      <sub>深青荧光共聚焦显微视场、活体细胞核脉动、磷脂双分子层纳米颗粒递送、3D 解旋基因编辑与抗体级联。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/engineering-blueprint/STYLE.md"><img src="assets/readme/cards/engineering-blueprint.webp" width="100%" alt="普鲁士蓝工程制图与涡扇引擎剖面 — 航空工业皇冠：高涵道比齿轮涡扇引擎工程拆解" /></a><br/>
      <b>38 · <a href="styles/engineering-blueprint/STYLE.md">普鲁士蓝工程制图与涡扇引擎剖面</a></b> <code>engineering-blueprint</code><br/>
      <sub>正统普鲁士蓝晒图纸、高涵道比涡扇引擎 CAD 剖面、冷热流线矢量、16T:48T 行星齿轮啮合与工程签章。</sub>
    </td>
  </tr>
</table>

### <a id="07-courses-books"></a>07 · 知识课程、满版板书、3D 拆书与思维导图（Courses, Chalkboards, 3D Books & Mindmaps）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#07-courses-books"><img src="assets/readme/stations/07-courses-books-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 07-courses-books: 知识课程、满版板书、3D 拆书与思维导图" /></a>
  <a href="https://kaomei.github.io/explainer-video/#07-courses-books"><img src="assets/readme/stations/07-courses-books-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 07-courses-books: 知识课程、满版板书、3D 拆书与思维导图" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/mit-chalkboard-pro/STYLE.md"><img src="assets/readme/cards/mit-chalkboard-pro.webp" width="100%" alt="MIT 满版多色粉笔板书推导大师课 — 牛顿大炮与第一宇宙速度：MIT 满版板书硬核推导" /></a><br/>
      <b>39 · <a href="styles/mit-chalkboard-pro/STYLE.md">MIT 满版多色粉笔板书推导大师课</a></b> <code>mit-chalkboard-pro</code><br/>
      <sub>MIT 阶梯教室满版墨绿黑板与橡木粉笔槽、四色粉笔三栏公式推导、320px 手绘地球阴影、轨道速度矢量分解与势能阱教授板书。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/rsa-whiteboard-story/STYLE.md"><img src="assets/readme/cards/rsa-whiteboard-story.webp" width="100%" alt="RSA 满版四格彩色马克笔商业手绘漫 — 别再往漏水木桶砸投流费：四格手绘讲透内容复利飞轮" /></a><br/>
      <b>40 · <a href="styles/rsa-whiteboard-story/STYLE.md">RSA 满版四格彩色马克笔商业手绘漫</a></b> <code>rsa-whiteboard-story</code><br/>
      <sub>经典 RSA 暖白手绘纸四格商业漫画：粗头黑马克笔线稿、黄蓝珊瑚色块晕染、漏水木桶、痛点磁铁、内容飞轮三齿轮与复利宝箱。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/mindmap-infinite-canvas/STYLE.md"><img src="assets/readme/cards/mindmap-infinite-canvas.webp" width="100%" alt="无限画布发光知识图谱漫游（Obsidian/Heptabase） — 第一性原理知识图谱：剥离类比迷思，直击 $80/kWh 物理底线" /></a><br/>
      <b>41 · <a href="styles/mindmap-infinite-canvas/STYLE.md">无限画布发光知识图谱漫游（Obsidian/Heptabase）</a></b> <code>mindmap-infinite-canvas</code><br/>
      <sub>深邃点阵无限画布承载 13 张高密度毛玻璃知识卡片，配合发光贝塞尔神经突触脉冲与 1.45x 丝滑镜头推拉漫游。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/book-3d-summary/STYLE.md"><img src="assets/readme/cards/book-3d-summary.webp" width="100%" alt="Three.js 3D 烫金精装书翻页金句拆书片 — 《杠杆年鉴》3D 精装拆书：三大复利法则一镜提炼" /></a><br/>
      <b>42 · <a href="styles/book-3d-summary/STYLE.md">Three.js 3D 烫金精装书翻页金句拆书片</a></b> <code>book-3d-summary</code><br/>
      <sub>暖阳书房影棚质感，Three.js 皇家蓝烫金 3D 精装书铰链开合、内页实时荧光笔划重点与悬浮金句卡片总结。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/koe-obsidian-essay/STYLE.md"><img src="assets/readme/cards/koe-obsidian-essay.webp" width="100%" alt="暗金星盘几何与 64 节点分形认知随笔 — 专注即做减法：从精神熵增到 64 节点复利之树" /></a><br/>
      <b>43 · <a href="styles/koe-obsidian-essay/STYLE.md">暗金星盘几何与 64 节点分形认知随笔</a></b> <code>koe-obsidian-essay</code><br/>
      <sub>760px 巨幅精雕暗金星盘几何、混乱蛛网对比四重透镜黄金光束、63 分支发光复利分形树与哲思印章海报。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/domino-chain-3d/STYLE.md"><img src="assets/readme/cards/domino-chain-3d.webp" width="100%" alt="3D 多米诺骨牌指数级杠杆连锁 — 1.5 倍多米诺物理学：微小行动如何撬动 4.8 米纯金巨碑" /></a><br/>
      <b>44 · <a href="styles/domino-chain-3d/STYLE.md">3D 多米诺骨牌指数级杠杆连锁</a></b> <code>domino-chain-3d</code><br/>
      <sub>暖米色洞石美术馆 3D 物理奇观：9 块弧线骨牌按约 1.5 倍递进放大，从 25cm 赤红起点一路推倒 4.8 米纯金巨碑。</sub>
    </td>
  </tr>
</table>

### <a id="08-creative-brand"></a>08 · 品牌宣言、剪纸定格与游戏化破圈大片（Brand Manifestos, Stop-Motion & Gamified Reels）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#08-creative-brand"><img src="assets/readme/stations/08-creative-brand-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station 08-creative-brand: 品牌宣言、剪纸定格与游戏化破圈大片" /></a>
  <a href="https://kaomei.github.io/explainer-video/#08-creative-brand"><img src="assets/readme/stations/08-creative-brand-zh-light.webp#gh-light-mode-only" width="100%" alt="Station 08-creative-brand: 品牌宣言、剪纸定格与游戏化破圈大片" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/quantum-fluid-shader/STYLE.md"><img src="assets/readme/cards/quantum-fluid-shader.webp" width="100%" alt="GLSL 液态流光与量子干涉场 — Frontier v4 旗舰模型发布：液态流光与量子相干" /></a><br/>
      <b>45 · <a href="styles/quantum-fluid-shader/STYLE.md">GLSL 液态流光与量子干涉场</a></b> <code>quantum-fluid-shader</code><br/>
      <sub>域扭曲 FBM 炫彩液态金属平滑演化为双源量子波干涉场，叠加超净毛玻璃大模型发布视觉。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/papercraft-diorama/STYLE.md"><img src="assets/readme/cards/papercraft-diorama.webp" width="100%" alt="多层剪纸光影定格微缩剧场 — 定格剪纸寓言：长期主义团队如何穿越周期风暴" /></a><br/>
      <b>46 · <a href="styles/papercraft-diorama/STYLE.md">多层剪纸光影定格微缩剧场</a></b> <code>papercraft-diorama</code><br/>
      <sub>六层彩色卡纸堆叠景深、柔和立体环境投影、12帧定格动画顿挫律动与折纸帆船穿越风暴剧场。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/pixel-arcade-8bit/STYLE.md"><img src="assets/readme/cards/pixel-arcade-8bit.webp" width="100%" alt="像素风 RPG 闯关式科普动画 — 独立开发者闯关记：一剑秒杀 9999 血量手动剪辑 Boss" /></a><br/>
      <b>47 · <a href="styles/pixel-arcade-8bit/STYLE.md">像素风 RPG 闯关式科普动画</a></b> <code>pixel-arcade-8bit</code><br/>
      <sub>高饱和 PICO-8 街机像素闯关、纯代码像素勇者与城堡地牢、红心血条与 XP 面板、9999 血量 Boss 战、黄金宝箱开箱与满级通关。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/swiss-kinetic/STYLE.md"><img src="assets/readme/cards/swiss-kinetic.webp" width="100%" alt="瑞士国际主义满版网格动态海报 — 瑞士国际主义设计法则：网格不是牢笼，而是绝对秩序" /></a><br/>
      <b>48 · <a href="styles/swiss-kinetic/STYLE.md">瑞士国际主义满版网格动态海报</a></b> <code>swiss-kinetic</code><br/>
      <sub>温暖瑞士美术馆纸张质感、可见模块化网格细线、国际主义橙色块、反向滑移无衬线字带与对角线韵律海报。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/cyberpunk-glitch/STYLE.md"><img src="assets/readme/cards/cyberpunk-glitch.webp" width="100%" alt="赛博朋克黄黑高压故障快切 — 入侵协议 99.8%：高能赛博算力与毫秒级神经同步" /></a><br/>
      <b>49 · <a href="styles/cyberpunk-glitch/STYLE.md">赛博朋克黄黑高压故障快切</a></b> <code>cyberpunk-glitch</code><br/>
      <sub>标志性赛博黄 #FCEE0A 与黑曜石斜切警示色块、45° 倒角工业机能排版、青色神经入侵矩阵、RGB 错位快切与赛博徽章定格。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/sports-telestrator/STYLE.md"><img src="assets/readme/cards/sports-telestrator.webp" width="100%" alt="绿茵战术板定格画笔复盘 — 一次佯攻牵制如何撕开 0.89 xG 黄金破门三角" /></a><br/>
      <b>50 · <a href="styles/sports-telestrator/STYLE.md">绿茵战术板定格画笔复盘</a></b> <code>sports-telestrator</code><br/>
      <sub>双色修剪绿茵球场、5v5 跑位推进、定格荧光黄战术光锥与三角空当画笔、实时 xG 破门复盘。</sub>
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
