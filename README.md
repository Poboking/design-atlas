# Design Atlas

Four interface languages, read from reference screenshots and rebuilt by hand in React — no UI kit, no template, no copy-pasted component library. Every shadow, radius, letter-spacing and grid line here was measured off the reference, then written as CSS.

一份「界面临摹集」：四张参考截图，四种完全不同的界面语言，用 React 19 + 纯 CSS 逐一重画。没有组件库，没有现成模板——只有自己写的 token、自己的每一道阴影。

## The four studies

| # | Study | What it is | Stack of choices |
|---|-------|-----------|------------------|
| 01 | **Reagle** | Dark glass navigation rail + frosted panels | Warm-grey stage, 46px rail radius, `backdrop-filter` 30px, editorial 9.5px micro-labels, 88px display number |
| 02 | **Nova** | Soft neumorphic analytics dashboard | White shell floating on lavender haze, double-layer shadows, pastel donut + gradient bars, dark navy active tile |
| 03 | **Vitals** | Warm clinical record with a timeline | Sand palette, olive pill filter bar, 56px diagnosis headline, yellow chart accent, month-node timeline |
| 04 | **Floor** | Pale-glass planner, clock, calendar, todos | Blue-grey haze, 28px glass cards, analog clock drawn in SVG, 7×5 month grid, tag-chip todos |

### 01 · Reagle — dark glass rail

- 三段式：96px 暗色导航轨 / 462px 磨砂侧栏 / 自适应内容面板，全部是大圆角 + 1px 亮边。
- 侧栏的「活动行 = 纯白胶囊 + 软投影」是这套语言的签名动作；计数用 21px 药丸，活动行里再亮一档。
- 导航轨底部的竖排字标（`writing-mode: vertical-rl` + 180° 旋转）承担「编辑设计」的气质，不占横向空间。
- 关闭钮、行、树全部 12–15px 圆角，hover 只抬 4% 白，不做位移。

### 02 · Nova — neumorphic analytics

- 外壳 34px 圆角，双层投影（`0 40px 80px -50px` + `0 2px 6px -4px`）压出「悬浮纸面」。
- 指标卡 4 列，底色是 `linear-gradient(#fbfbfe → #f3f4fa)`，只用 1px 白描边和一层内高光分层。
- 环形图用 `stroke-dasharray + rotate` 逐段绘制（不是 conic-gradient），段间留 14 单位缺口，中心叠 37.2k 读数。
- 柱状图三根，紫 → 靛 → 青，顶部 7px 圆角，柱底 3px，影子 -18px 只留在柱脚。

### 03 · Vitals — warm clinical timeline

- 底色是三段暖砂渐变；筛选条是橄榄色半透明胶囊，里面再嵌一层更亮的胶囊（白底选中态）。
- 诊断区：10.5px 全大写 eyebrow + 56px/0.98 行高的大字标题，右侧四格生命体征用竖发丝线分隔。
- 时间线：左侧 132px 轴列（黄点节点 + 月份），右侧卡片；展开态换 `--vt-accent` 黄底并加 6px 光环。
- 血压卡里的折线是手写 SVG `polyline`，面积用同色渐变填充；下方读数药丸保留三位数等宽对齐。

### 04 · Floor — pale-glass planner

- 左侧 74px 白色图标轨（满高、sticky），当前项是暗海军蓝方块 + 投影。
- 计划器：三行列表 + 白色时钟卡（SVG 60 格刻度、4:00 指针）+ 7 列日历（17 选中 / 19 软选中）。
- 待办列：输入行内嵌 `⏎ ENTER` 键帽；分组可折叠；每条 todo 是「拖拽点 + 标签 chip + 文本」的胶囊。
- 所有卡片 `rgba(255,255,255,.62)` + `backdrop-filter: blur(22px)`，相邻卡片靠 1px 白边而不是分隔线分层。

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build
npm run preview    # 静态产物预览
```

`#/` 是画廊，`#/reagle`、`#/nova`、`#/vitals`、`#/floor` 是四个 demo；每页左上角「← Atlas」回画廊。

## Structure

```
src/
  App.tsx                  # hash 路由：gallery + 4 demos
  styles/base.css          # 重置 + 字体栈 + 画廊层 token（全站唯一 :root）
  gallery/                 # 画廊页 + 四张「同源缩略标本」（用同一套 token 手搭，不是截图）
  demos/
    reagle/  ReagleDemo.tsx + reagle.css
    nova/    NovaDemo.tsx   + nova.css
    vitals/  VitalsDemo.tsx + vitals.css
    floor/   FloorDemo.tsx  + floor.css
scripts/shoot.sh           # 用 headless chromium 批量出 1440×900 截图（见下）
```

### Token discipline

Each demo owns a scoped token block at the top of its CSS (`--rgl-*`, `--nv-*`, `--vt-*`, `--fl-*`) — palette, radii, shadows, easing, all declared once and consumed by `var()`. Nothing inherits across demos; the only global layer is `:root` in `base.css` (gallery paper + hairline). Change one token and the whole study re-tunes consistently.

## Screenshots

仓库不带二进制截图（保持纯文本、可审阅）。想要留档就本地跑：

```bash
npm run build && npm run preview &     # 4173
bash scripts/shoot.sh                  # -> shots/*.png（1440×900）
```

`shoot.sh` 里那句 `--window-size=1440,990` 不是笔误：headless chromium 会扣掉约 85px 的窗口装饰，990 才等于 900 的视口，最后用 `sips`/`PIL` 裁掉多余部分。

## Fidelity notes

- **Fonts**: Inter comes from Google Fonts (`wght@300..700`). 仓库不携带二进制字体；要离线就用任意 self-host 方案替换 `index.html` 里那行 `<link>`，字号字距不用动。CJK 走系统栈。
- **Charts, clock, calendar, sparklines** are hand-written SVG/CSS — no chart library, so stroke widths, gaps and label baselines match the reference instead of a library default.
- **Motion** is restrained on purpose: 180–420ms, `cubic-bezier(.22,.7,.24,1)`, hover lifts ≤ 4px and only where the reference implies affordance.
- **Responsive**: each study collapses at 1120–1180px (rail shrinks, columns stack); the reference layouts are desktop-first, so the small-screen behaviour is an interpretation, not a copy.
- 中文注释写在每个 token 块和关键布局决策旁，记录“为什么是这个数”，方便下次改动时不推翻整层。

## License

MIT — 参考图的视觉语言归原作者，这里的代码是逐像素重写的练习成果，仅用于学习与展示。
