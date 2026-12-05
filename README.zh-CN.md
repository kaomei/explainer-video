<div align="center">

<a href="https://kaomei.github.io/explainer-video/?lang=zh">
  <img src="assets/readme/cover-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Explainer Video — 动态影像，由代码书写。" />
  <img src="assets/readme/cover-zh-light.webp#gh-light-mode-only" width="100%" alt="Explainer Video — 动态影像，由代码书写。" />
</a>

# Explainer Video

**为编程智能体打造的 50 种确定性短片与讲解风格——全程由代码绘制与编排。**

[**打开在线 60fps 画廊 ↗**](https://kaomei.github.io/explainer-video/?lang=zh) · [风格索引](styles/INDEX.md) · [导演规范](DIRECTOR.md) · [系统架构](ARCHITECTURE.md) · [English](README.md)

</div>

---

## 简介

**`explainer-video`** 将 **Google Antigravity**、**Claude Code**、**OpenAI Codex** 与 **Cursor** 转化为一套纯代码驱动的动态影像工作室。无需依赖时间轴剪辑软件或容易产生文字乱码的视频生成模型，每一帧画面均由标准前端技术（`HTML5`、`Canvas`、`CSS3 3D`、`Three.js` 与 `GLSL` 着色器）确定性渲染，并集成词级对齐神经网络旁白、程序化拟音音效、`-14 LUFS` 响度标准化以及自动版面质检（`readcheck`）。

- **50 种精选视觉风格**，涵盖产品发布、短片社媒、AI 与开发者工具、深度报道、商业财经、科学拆解、课程拆书与品牌视觉 8 大方向。
- **原生双画幅自适应** —— 每套风格均原生适配 `16:9`（1920×1080）与 `9:16`（1080×1920）构图与安全边距。
- **Readcheck 自动画面质检** —— 编码前在无头浏览器中自动校验文字屏幕投影边界、重叠率与动态帧差。
- **Google Antigravity 原生侧边栏工作台** —— 内置 `Explainer Studio` 交互式插件，同时遵循开放 `SKILL.md` 标准无缝支持 Claude Code、Codex 与 Cursor。
- **MIT 开源协议** —— 个人创作、开源项目与商业制作均可自由使用。

---

## 一行命令：任意 GitHub 仓库秒变 3D 发布大片

无需配置文件与任何付费 API Key，直接输入任意 GitHub 仓库（或本地项目目录 `.`），自动拉取仓库标题、简介、Star 数、语言与安装命令，一键编译 `1080p` Three.js 三维实机揭幕短片（自带 `-14 LUFS` 配乐与拟音音效）：

```bash
# 任意 GitHub 仓库 -> 1080p Three.js 钛金属笔记本实机发布片
npx explainer-video vercel/ai

# 切换 GitHub 3D 贡献天际线风格 + 同时导出 16:9 与 9:16 双画幅 + 神经网络旁白
npx explainer-video anthropics/claude-code --style skyline --aspect both --voice

# 将当前本地仓库直接生成发布短片
npx explainer-video .
```

---

## 使用方式

1. **选择风格**：在[在线画廊](https://kaomei.github.io/explainer-video/?lang=zh)实时预览 60fps 交互演示，或浏览下方目录。
2. **向智能体描述需求**：说明主题、画幅（`16:9` 或 `9:16`）及期望时长：

```text
使用 explainer-video 的 macbook-3d-showcase（3D 笔记本实机揭幕）风格，为我们新开源的本地数据库制作一支 20 秒 16:9 产品发布短片。
```

```text
用 vox-halftone（暖纸剪报与荧光批注）风格制作一支 16:9 调查讲解短片，拆解廉价航空如何靠附加服务盈利。
```

3. **预览与导出**：通过 `npm run serve` 在浏览器实时拖拽时间轴审片，或通过 `node core/build-film.mjs` 一键合成带旁白与 `-14 LUFS` 混音的 1080p MP4。

---

## 安装配置

```bash
git clone https://github.com/kaomei/explainer-video.git
cd explainer-video
npm install

# Google Antigravity（推荐：加载 Skill + 侧边栏 Studio + 导演子智能体）
agy plugin install .

# Claude Code
ln -s "$PWD/skills/explainer-video" ~/.claude/skills/explainer-video

# OpenAI Codex / Cursor
ln -s "$PWD/skills/explainer-video" ~/.codex/skills/explainer-video
```

---

## <a id="styles"></a>全部 50 种风格

**01** [产品发布与实机演示](#01-product-launch) · **02** [短片节奏与社媒叙事](#02-viral-shorts) · **03** [AI、代码与开发者工具](#03-ai-tech) · **04** [深度报道与调查纪实](#04-documentary) · **05** [商业财经与全球视野](#05-finance-maps) · **06** [科学探索与硬件拆解](#06-science-3d) · **07** [视觉随笔与课程拆书](#07-courses-books) · **08** [品牌宣言与实验影像](#08-creative-brand)

<br/>

### <a id="01-product-launch"></a>产品发布与实机演示（Product Launches）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#01-product-launch"><img src="assets/readme/stations/01-product-launch-zh-dark.webp#gh-dark-mode-only" width="100%" alt="01 · 产品发布与实机演示" /></a>
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#01-product-launch"><img src="assets/readme/stations/01-product-launch-zh-light.webp#gh-light-mode-only" width="100%" alt="01 · 产品发布与实机演示" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/macbook-3d-showcase/STYLE.md"><img src="assets/readme/cards/macbook-3d-showcase.webp" width="100%" alt="3D 笔记本实机揭幕" /></a><br/>
      <a href="styles/macbook-3d-showcase/STYLE.md"><b>3D 笔记本实机揭幕</b></a> <sub><code>macbook-3d-showcase</code></sub><br/>
      <sub>阳极氧化金属 3D 笔记本开盖运镜，配屏幕实时动态界面与空间悬浮图层。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/saas-spatial-tour/STYLE.md"><img src="assets/readme/cards/saas-spatial-tour.webp" width="100%" alt="空间毛玻璃界面导览" /></a><br/>
      <a href="styles/saas-spatial-tour/STYLE.md"><b>空间毛玻璃界面导览</b></a> <sub><code>saas-spatial-tour</code></sub><br/>
      <sub>三维透视悬浮工作台，融合光标交互动效、快捷命令面板与实时增长图表。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/iphone-spatial-reel/STYLE.md"><img src="assets/readme/cards/iphone-spatial-reel.webp" width="100%" alt="3D 移动应用摄影棚" /></a><br/>
      <a href="styles/iphone-spatial-reel/STYLE.md"><b>3D 移动应用摄影棚</b></a> <sub><code>iphone-spatial-reel</code></sub><br/>
      <sub>暖调摄影棚灯光下的 3D 手机旋转特写，呈现灵动岛声波与卡片交互。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/spatial-command-k/STYLE.md"><img src="assets/readme/cards/spatial-command-k.webp" width="100%" alt="快捷命令流光面板" /></a><br/>
      <a href="styles/spatial-command-k/STYLE.md"><b>快捷命令流光面板</b></a> <sub><code>spatial-command-k</code></sub><br/>
      <sub>极光流体制图着色器衬底，聚焦毛玻璃搜索栏实时输入与全球节点响应。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/github-3d-skyline/STYLE.md"><img src="assets/readme/cards/github-3d-skyline.webp" width="100%" alt="开源贡献 3D 天际线" /></a><br/>
      <a href="styles/github-3d-skyline/STYLE.md"><b>开源贡献 3D 天际线</b></a> <sub><code>github-3d-skyline</code></sub><br/>
      <sub>由代码提交矩阵生长出的三维翡翠城市群，配低空掠过镜头与发布里程碑。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/bento-keynote/STYLE.md"><img src="assets/readme/cards/bento-keynote.webp" width="100%" alt="发布会级 Bento 矩阵" /></a><br/>
      <a href="styles/bento-keynote/STYLE.md"><b>发布会级 Bento 矩阵</b></a> <sub><code>bento-keynote</code></sub><br/>
      <sub>昼光银建筑感多宫格排版，支持向芯片核心与性能指标平滑推镜特写。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/product-hunt-teaser/STYLE.md"><img src="assets/readme/cards/product-hunt-teaser.webp" width="100%" alt="产品首发路演短片" /></a><br/>
      <a href="styles/product-hunt-teaser/STYLE.md"><b>产品首发路演短片</b></a> <sub><code>product-hunt-teaser</code></sub><br/>
      <sub>从繁琐旧流程对比切入三维产品翻转亮相、真实口碑墙与首发勋章定格。</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="02-viral-shorts"></a>短片节奏与社媒叙事（Short-Form & Social）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#02-viral-shorts"><img src="assets/readme/stations/02-viral-shorts-zh-dark.webp#gh-dark-mode-only" width="100%" alt="02 · 短片节奏与社媒叙事" /></a>
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#02-viral-shorts"><img src="assets/readme/stations/02-viral-shorts-zh-light.webp#gh-light-mode-only" width="100%" alt="02 · 短片节奏与社媒叙事" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/kinetic-stomp-drums/STYLE.md"><img src="assets/readme/cards/kinetic-stomp-drums.webp" width="100%" alt="节奏撞色满版字卡" /></a><br/>
      <a href="styles/kinetic-stomp-drums/STYLE.md"><b>节奏撞色满版字卡</b></a> <sub><code>kinetic-stomp-drums</code></sub><br/>
      <sub>随节拍切换的高饱和撞色背景与满屏动态排印，适合快节奏概念预告。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/social-thread-viral/STYLE.md"><img src="assets/readme/cards/social-thread-viral.webp" width="100%" alt="社媒长帖与对话拆解" /></a><br/>
      <a href="styles/social-thread-viral/STYLE.md"><b>社媒长帖与对话拆解</b></a> <sub><code>social-thread-viral</code></sub><br/>
      <sub>微倾三维视角呈现热门推文串、团队对话记录与关键细节放大批注。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bar-chart-race/STYLE.md"><img src="assets/readme/cards/bar-chart-race.webp" width="100%" alt="年代演进动态排行" /></a><br/>
      <a href="styles/bar-chart-race/STYLE.md"><b>年代演进动态排行</b></a> <sub><code>bar-chart-race</code></sub><br/>
      <sub>财经报刊质感的跨年份排名追逐动画，带弹簧换位物理与超车节点标记。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/tier-list-arena/STYLE.md"><img src="assets/readme/cards/tier-list-arena.webp" width="100%" alt="五级象限评级看板" /></a><br/>
      <a href="styles/tier-list-arena/STYLE.md"><b>五级象限评级看板</b></a> <sub><code>tier-list-arena</code></sub><br/>
      <sub>清晰的 S 至 D 五级横向梯队看板，支持选项落位动画与压轴定格。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/versus-head2head/STYLE.md"><img src="assets/readme/cards/versus-head2head.webp" width="100%" alt="斜切分屏对比评测" /></a><br/>
      <a href="styles/versus-head2head/STYLE.md"><b>斜切分屏对比评测</b></a> <sub><code>versus-head2head</code></sub><br/>
      <sub>斜向分屏呈现双方案多维度指标拉锯、五维雷达轮廓与综合结论。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/hook-myth-buster/STYLE.md"><img src="assets/readme/cards/hook-myth-buster.webp" width="100%" alt="误区与实证对比短片" /></a><br/>
      <a href="styles/hook-myth-buster/STYLE.md"><b>误区与实证对比短片</b></a> <sub><code>hook-myth-buster</code></sub><br/>
      <sub>从常见认知误区切入，斜向揭开真实对照数据曲线与三条核心结论。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/year-wrapped-recap/STYLE.md"><img src="assets/readme/cards/year-wrapped-recap.webp" width="100%" alt="年度盘点几何画报" /></a><br/>
      <a href="styles/year-wrapped-recap/STYLE.md"><b>年度盘点几何画报</b></a> <sub><code>year-wrapped-recap</code></sub><br/>
      <sub>高饱和几何色带、滚动里程碑计数器、年度榜单与总结卡片。</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="03-ai-tech"></a>AI、代码与开发者工具（AI, Code & DevTools）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#03-ai-tech"><img src="assets/readme/stations/03-ai-tech-zh-dark.webp#gh-dark-mode-only" width="100%" alt="03 · AI、代码与开发者工具" /></a>
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#03-ai-tech"><img src="assets/readme/stations/03-ai-tech-zh-light.webp#gh-light-mode-only" width="100%" alt="03 · AI、代码与开发者工具" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/agent-swarm-orch/STYLE.md"><img src="assets/readme/cards/agent-swarm-orch.webp" width="100%" alt="多智能体协同拓扑" /></a><br/>
      <a href="styles/agent-swarm-orch/STYLE.md"><b>多智能体协同拓扑</b></a> <sub><code>agent-swarm-orch</code></sub><br/>
      <sub>中枢节点向六个实时沙盒窗口并发分发任务，呈现自动质检与闭环合流。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/cinema-code-diff/STYLE.md"><img src="assets/readme/cards/cinema-code-diff.webp" width="100%" alt="代码重构与性能火焰图" /></a><br/>
      <a href="styles/cinema-code-diff/STYLE.md"><b>代码重构与性能火焰图</b></a> <sub><code>cinema-code-diff</code></sub><br/>
      <sub>深色编辑器逐行呈现算法精简过程，右侧同步联动延迟骤降曲线。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/llm-transformer-3d/STYLE.md"><img src="assets/readme/cards/llm-transformer-3d.webp" width="100%" alt="三维注意力张量透视" /></a><br/>
      <a href="styles/llm-transformer-3d/STYLE.md"><b>三维注意力张量透视</b></a> <sub><code>llm-transformer-3d</code></sub><br/>
      <sub>半透明三维网络层中呈现词元向量、多头注意力连线与输出概率分布。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/system-arch-iso/STYLE.md"><img src="assets/readme/cards/system-arch-iso.webp" width="100%" alt="等距云原生架构图解" /></a><br/>
      <a href="styles/system-arch-iso/STYLE.md"><b>等距云原生架构图解</b></a> <sub><code>system-arch-iso</code></sub><br/>
      <sub>浅灰工程网格上的 2.5D 服务拓扑，动态追踪边缘缓存与数据库流量洪峰。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/cli-terminal-launch/STYLE.md"><img src="assets/readme/cards/cli-terminal-launch.webp" width="100%" alt="毛玻璃终端工具演示" /></a><br/>
      <a href="styles/cli-terminal-launch/STYLE.md"><b>毛玻璃终端工具演示</b></a> <sub><code>cli-terminal-launch</code></sub><br/>
      <sub>极光桌面上的半透明现代终端，演示一行命令并行构建与实时预览联动。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/ai-benchmark-arena/STYLE.md"><img src="assets/readme/cards/ai-benchmark-arena.webp" width="100%" alt="模型性能与成本前沿图" /></a><br/>
      <a href="styles/ai-benchmark-arena/STYLE.md"><b>模型性能与成本前沿图</b></a> <sub><code>ai-benchmark-arena</code></sub><br/>
      <sub>在对数坐标系下动态呈现多模型能力与推理成本的帕累托前沿演进。</sub>
    </td>
  </tr>
</table>

### <a id="04-documentary"></a>深度报道与调查纪实（Journalism & Docs）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#04-documentary"><img src="assets/readme/stations/04-documentary-zh-dark.webp#gh-dark-mode-only" width="100%" alt="04 · 深度报道与调查纪实" /></a>
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#04-documentary"><img src="assets/readme/stations/04-documentary-zh-light.webp#gh-light-mode-only" width="100%" alt="04 · 深度报道与调查纪实" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/vox-halftone/STYLE.md"><img src="assets/readme/cards/vox-halftone.webp" width="100%" alt="暖纸剪报与荧光批注" /></a><br/>
      <a href="styles/vox-halftone/STYLE.md"><b>暖纸剪报与荧光批注</b></a> <sub><code>vox-halftone</code></sub><br/>
      <sub>网点报刊纸肌理、撕边票据拼贴、黄色马克笔划重点与剖面图解。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/magnates-corkboard/STYLE.md"><img src="assets/readme/cards/magnates-corkboard.webp" width="100%" alt="调查档案软木板" /></a><br/>
      <a href="styles/magnates-corkboard/STYLE.md"><b>调查档案软木板</b></a> <sub><code>magnates-corkboard</code></sub><br/>
      <sub>暖色追光扫过图钉固定的宝丽来照片、资金账单、磁带声纹与红线脉络。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/coldfusion-empire/STYLE.md"><img src="assets/readme/cards/coldfusion-empire.webp" width="100%" alt="35mm 胶片商业编年史" /></a><br/>
      <a href="styles/coldfusion-empire/STYLE.md"><b>35mm 胶片商业编年史</b></a> <sub><code>coldfusion-empire</code></sub><br/>
      <sub>带胶片齿孔与暖色漏光的纪实时间轴，复盘企业估值登顶与转折始末。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/headline-microfiche/STYLE.md"><img src="assets/readme/cards/headline-microfiche.webp" width="100%" alt="历史报刊与光学放大镜" /></a><br/>
      <a href="styles/headline-microfiche/STYLE.md"><b>历史报刊与光学放大镜</b></a> <sub><code>headline-microfiche</code></sub><br/>
      <sub>复古报刊剪影铺陈桌面，滑过带折射高光的放大镜聚焦历史细节。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/declassified-redacted/STYLE.md"><img src="assets/readme/cards/declassified-redacted.webp" width="100%" alt="解密卷宗与紫外显影" /></a><br/>
      <a href="styles/declassified-redacted/STYLE.md"><b>解密卷宗与紫外显影</b></a> <sub><code>declassified-redacted</code></sub><br/>
      <sub>牛皮纸档案袋展开涂黑电文，随紫外扫描光束逐行显影隐藏数据。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/split-timeline-heist/STYLE.md"><img src="assets/readme/cards/split-timeline-heist.webp" width="100%" alt="三屏同步倒计时复盘" /></a><br/>
      <a href="styles/split-timeline-heist/STYLE.md"><b>三屏同步倒计时复盘</b></a> <sub><code>split-timeline-heist</code></sub><br/>
      <sub>雷达轨迹、通讯声谱与核心指标三画面毫秒级同步推进，复盘关键时刻。</sub>
    </td>
  </tr>
</table>

### <a id="05-finance-maps"></a>商业财经与全球视野（Finance & Macro）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#05-finance-maps"><img src="assets/readme/stations/05-finance-maps-zh-dark.webp#gh-dark-mode-only" width="100%" alt="05 · 商业财经与全球视野" /></a>
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#05-finance-maps"><img src="assets/readme/stations/05-finance-maps-zh-light.webp#gh-light-mode-only" width="100%" alt="05 · 商业财经与全球视野" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bloomberg-quant/STYLE.md"><img src="assets/readme/cards/bloomberg-quant.webp" width="100%" alt="多屏量化行情终端" /></a><br/>
      <a href="styles/bloomberg-quant/STYLE.md"><b>多屏量化行情终端</b></a> <sub><code>bloomberg-quant</code></sub><br/>
      <sub>四象限金融终端布局，同屏联动 K 线形态、买卖盘深度墙与风险指标。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/3d-globe-network/STYLE.md"><img src="assets/readme/cards/3d-globe-network.webp" width="100%" alt="三维地球光缆与航路" /></a><br/>
      <a href="styles/3d-globe-network/STYLE.md"><b>三维地球光缆与航路</b></a> <sub><code>3d-globe-network</code></sub><br/>
      <sub>深空三维地球仪，动态描绘跨洋海底光缆脉冲、低轨环带与城市时延。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/geopolitics-chokepoint/STYLE.md"><img src="assets/readme/cards/geopolitics-chokepoint.webp" width="100%" alt="海峡等深线与航道图谱" /></a><br/>
      <a href="styles/geopolitics-chokepoint/STYLE.md"><b>海峡等深线与航道图谱</b></a> <sub><code>geopolitics-chokepoint</code></sub><br/>
      <sub>精细等深线海图叠加声呐扫描、油轮编队轨迹与大宗商品波动曲线。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/wealth-compounding/STYLE.md"><img src="assets/readme/cards/wealth-compounding.webp" width="100%" alt="桑基现金流与复利飞轮" /></a><br/>
      <a href="styles/wealth-compounding/STYLE.md"><b>桑基现金流与复利飞轮</b></a> <sub><code>wealth-compounding</code></sub><br/>
      <sub>深翠画布上以流光管道拆解收入分流，直观演示复利再投资循环。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/isometric-city-3d/STYLE.md"><img src="assets/readme/cards/isometric-city-3d.webp" width="100%" alt="微缩三维城市物流沙盘" /></a><br/>
      <a href="styles/isometric-city-3d/STYLE.md"><b>微缩三维城市物流沙盘</b></a> <sub><code>isometric-city-3d</code></sub><br/>
      <sub>晴空等距三维街区模型，呈现仓储枢纽与车队路网的实时调度。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/macro-cycle-clock/STYLE.md"><img src="assets/readme/cards/macro-cycle-clock.webp" width="100%" alt="宏观经济齿轮传动图" /></a><br/>
      <a href="styles/macro-cycle-clock/STYLE.md"><b>宏观经济齿轮传动图</b></a> <sub><code>macro-cycle-clock</code></sub><br/>
      <sub>五枚精密咬合的金属齿轮，直观演绎利率、信贷与通胀的联动周期。</sub>
    </td>
  </tr>
</table>

### <a id="06-science-3d"></a>科学探索与硬件拆解（Science & Hardware）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#06-science-3d"><img src="assets/readme/stations/06-science-3d-zh-dark.webp#gh-dark-mode-only" width="100%" alt="06 · 科学探索与硬件拆解" /></a>
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#06-science-3d"><img src="assets/readme/stations/06-science-3d-zh-light.webp#gh-light-mode-only" width="100%" alt="06 · 科学探索与硬件拆解" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/blackhole-glsl/STYLE.md"><img src="assets/readme/cards/blackhole-glsl.webp" width="100%" alt="黑洞引力透镜着色器" /></a><br/>
      <a href="styles/blackhole-glsl/STYLE.md"><b>黑洞引力透镜着色器</b></a> <sub><code>blackhole-glsl</code></sub><br/>
      <sub>实时光线步进片元着色器，模拟多普勒吸积盘与背景星空的引力弯曲。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/exploded-3d/STYLE.md"><img src="assets/readme/cards/exploded-3d.webp" width="100%" alt="三维算力芯片爆炸图" /></a><br/>
      <a href="styles/exploded-3d/STYLE.md"><b>三维算力芯片爆炸图</b></a> <sub><code>exploded-3d</code></sub><br/>
      <sub>纯铜散热鳍片、显存阵列、硅中介层与基板沿纵轴分层展开与标注。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/lidar-point-cloud/STYLE.md"><img src="assets/readme/cards/lidar-point-cloud.webp" width="100%" alt="激光点云地形与桥梁扫描" /></a><br/>
      <a href="styles/lidar-point-cloud/STYLE.md"><b>激光点云地形与桥梁扫描</b></a> <sub><code>lidar-point-cloud</code></sub><br/>
      <sub>一万八千个三维高程激光点在暗夜中逐层扫描还原峡谷与悬索桥结构。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/kurzgesagt-cosmos/STYLE.md"><img src="assets/readme/cards/kurzgesagt-cosmos.webp" width="100%" alt="扁平几何宇宙科普" /></a><br/>
      <a href="styles/kurzgesagt-cosmos/STYLE.md"><b>扁平几何宇宙科普</b></a> <sub><code>kurzgesagt-cosmos</code></sub><br/>
      <sub>高饱和几何星球、圆角星云、深空探测器与恒星宜居带尺度图解。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bio-cellular-micro/STYLE.md"><img src="assets/readme/cards/bio-cellular-micro.webp" width="100%" alt="荧光显微镜细胞世界" /></a><br/>
      <a href="styles/bio-cellular-micro/STYLE.md"><b>荧光显微镜细胞世界</b></a> <sub><code>bio-cellular-micro</code></sub><br/>
      <sub>生物荧光景深视野下呈现细胞膜波动、纳米载体贴合与双螺旋结构。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/engineering-blueprint/STYLE.md"><img src="assets/readme/cards/engineering-blueprint.webp" width="100%" alt="普鲁士蓝机械工程剖面" /></a><br/>
      <a href="styles/engineering-blueprint/STYLE.md"><b>普鲁士蓝机械工程剖面</b></a> <sub><code>engineering-blueprint</code></sub><br/>
      <sub>经典蓝图制图规范，动态演示涡扇气流场、行星齿轮啮合与公差标注。</sub>
    </td>
  </tr>
</table>

### <a id="07-courses-books"></a>视觉随笔与课程拆书（Essays & Learning）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#07-courses-books"><img src="assets/readme/stations/07-courses-books-zh-dark.webp#gh-dark-mode-only" width="100%" alt="07 · 视觉随笔与课程拆书" /></a>
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#07-courses-books"><img src="assets/readme/stations/07-courses-books-zh-light.webp#gh-light-mode-only" width="100%" alt="07 · 视觉随笔与课程拆书" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/mit-chalkboard-pro/STYLE.md"><img src="assets/readme/cards/mit-chalkboard-pro.webp" width="100%" alt="大学课堂满版彩色粉笔课" /></a><br/>
      <a href="styles/mit-chalkboard-pro/STYLE.md"><b>大学课堂满版彩色粉笔课</b></a> <sub><code>mit-chalkboard-pro</code></sub><br/>
      <sub>带木质粉笔槽的墨绿黑板，铺满多色公式推导、阴影球体与受力矢量。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/rsa-whiteboard-story/STYLE.md"><img src="assets/readme/cards/rsa-whiteboard-story.webp" width="100%" alt="四格手绘视觉笔记" /></a><br/>
      <a href="styles/rsa-whiteboard-story/STYLE.md"><b>四格手绘视觉笔记</b></a> <sub><code>rsa-whiteboard-story</code></sub><br/>
      <sub>暖白画纸上的马克笔分镜连环画，串联角色小品、飞轮结构与箭头脉络。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/mindmap-infinite-canvas/STYLE.md"><img src="assets/readme/cards/mindmap-infinite-canvas.webp" width="100%" alt="无限画布知识图谱漫游" /></a><br/>
      <a href="styles/mindmap-infinite-canvas/STYLE.md"><b>无限画布知识图谱漫游</b></a> <sub><code>mindmap-infinite-canvas</code></sub><br/>
      <sub>在深色点阵画布上沿发光贝塞尔连线平滑漫游十三张多级知识卡片。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/book-3d-summary/STYLE.md"><img src="assets/readme/cards/book-3d-summary.webp" width="100%" alt="三维精装书翻页拆读" /></a><br/>
      <a href="styles/book-3d-summary/STYLE.md"><b>三维精装书翻页拆读</b></a> <sub><code>book-3d-summary</code></sub><br/>
      <sub>暖光书房中的烫金精装三维书籍开合运镜，配内页实时荧光划线与章节提炼。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/koe-obsidian-essay/STYLE.md"><img src="assets/readme/cards/koe-obsidian-essay.webp" width="100%" alt="暗夜星盘与分形哲学随笔" /></a><br/>
      <a href="styles/koe-obsidian-essay/STYLE.md"><b>暗夜星盘与分形哲学随笔</b></a> <sub><code>koe-obsidian-essay</code></sub><br/>
      <sub>精密星盘几何圆环、透镜聚焦光束与六十三分支分形生长树。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/domino-chain-3d/STYLE.md"><img src="assets/readme/cards/domino-chain-3d.webp" width="100%" alt="三维多米诺复利连锁" /></a><br/>
      <a href="styles/domino-chain-3d/STYLE.md"><b>三维多米诺复利连锁</b></a> <sub><code>domino-chain-3d</code></sub><br/>
      <sub>洞石展厅内九块按 1.5 倍递增的三维骨牌，演示微小起点触发巨碑倾倒。</sub>
    </td>
  </tr>
</table>

### <a id="08-creative-brand"></a>品牌宣言与实验影像（Brand & Craft）

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#08-creative-brand"><img src="assets/readme/stations/08-creative-brand-zh-dark.webp#gh-dark-mode-only" width="100%" alt="08 · 品牌宣言与实验影像" /></a>
  <a href="https://kaomei.github.io/explainer-video/?lang=zh#08-creative-brand"><img src="assets/readme/stations/08-creative-brand-zh-light.webp#gh-light-mode-only" width="100%" alt="08 · 品牌宣言与实验影像" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/quantum-fluid-shader/STYLE.md"><img src="assets/readme/cards/quantum-fluid-shader.webp" width="100%" alt="流光干涉场品牌视觉" /></a><br/>
      <a href="styles/quantum-fluid-shader/STYLE.md"><b>流光干涉场品牌视觉</b></a> <sub><code>quantum-fluid-shader</code></sub><br/>
      <sub>流体片元着色器从有机湍流平滑收敛为双源相干波纹，配大字视觉标题。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/papercraft-diorama/STYLE.md"><img src="assets/readme/cards/papercraft-diorama.webp" width="100%" alt="多层剪纸定格微缩剧场" /></a><br/>
      <a href="styles/papercraft-diorama/STYLE.md"><b>多层剪纸定格微缩剧场</b></a> <sub><code>papercraft-diorama</code></sub><br/>
      <sub>六层彩色卡纸叠加柔和景深投影，以 12 帧定格质感演绎折纸航行。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/pixel-arcade-8bit/STYLE.md"><img src="assets/readme/cards/pixel-arcade-8bit.webp" width="100%" alt="像素风闯关科普短片" /></a><br/>
      <a href="styles/pixel-arcade-8bit/STYLE.md"><b>像素风闯关科普短片</b></a> <sub><code>pixel-arcade-8bit</code></sub><br/>
      <sub>复古 16-Bit 横版像素关卡，用角色闯关与数值条趣味拆解技术难题。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/swiss-kinetic/STYLE.md"><img src="assets/readme/cards/swiss-kinetic.webp" width="100%" alt="瑞士国际主义网格排印" /></a><br/>
      <a href="styles/swiss-kinetic/STYLE.md"><b>瑞士国际主义网格排印</b></a> <sub><code>swiss-kinetic</code></sub><br/>
      <sub>外露模块化网格线、国际橙色块与反向滑动的无衬线大字海报。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/cyberpunk-glitch/STYLE.md"><img src="assets/readme/cards/cyberpunk-glitch.webp" width="100%" alt="高反差工业故障界面" /></a><br/>
      <a href="styles/cyberpunk-glitch/STYLE.md"><b>高反差工业故障界面</b></a> <sub><code>cyberpunk-glitch</code></sub><br/>
      <sub>明黄与碳黑斜切构图，融合切角工业字体、矩阵扫描与色差转场。</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/sports-telestrator/STYLE.md"><img src="assets/readme/cards/sports-telestrator.webp" width="100%" alt="绿茵赛场定格战术板" /></a><br/>
      <a href="styles/sports-telestrator/STYLE.md"><b>绿茵赛场定格战术板</b></a> <sub><code>sports-telestrator</code></sub><br/>
      <sub>球场攻防跑位一键定格，叠加聚光灯圆锥、跑位虚线与传球空当三角。</sub>
    </td>
  </tr>
</table>

---

## 相关项目

如需制作角色驱动的二维叙事动画，欢迎了解同系列开源项目 [**`kaomei/stickman-video-director`**](https://github.com/kaomei/stickman-video-director)。

交流与更新：[Telegram (`t.me/stickmanskill`)](https://telegram.me/stickmanskill) · [X (@CrazyKaomei)](https://x.com/CrazyKaomei)

## 开源协议

基于 [MIT License](LICENSE) 发布。
