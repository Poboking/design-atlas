import { ArrowUpRight } from 'lucide-react'
import { navigate, type Route } from '../App'
import './gallery.css'

type Study = {
  route: Exclude<Route, 'gallery'>
  index: string
  name: string
  zh: string
  en: string
  tags: string[]
  palette: string[]
  vignette: string
}

const STUDIES: Study[] = [
  {
    route: 'reagle',
    index: '01',
    name: 'Reagle',
    zh: '暗色玻璃导航轨 + 磨砂面板',
    en: 'Dark glass rail, frosted panels, editorial micro-labels.',
    tags: ['Glassmorphism', 'macOS shell', 'Nav rail'],
    palette: ['#2a2724', '#c9c7c3', '#e8e6e2', '#8f8c86', '#e3e8d8'],
    vignette: 'reagle',
  },
  {
    route: 'nova',
    index: '02',
    name: 'Nova',
    zh: '新拟态浅色数据台',
    en: 'Soft neumorphic surface, pastel charts, floating icon rail.',
    tags: ['Neumorphism', 'Dashboard', 'Charts'],
    palette: ['#f4f5fa', '#ffffff', '#6d28d9', '#22d3ee', '#151b3d'],
    vignette: 'nova',
  },
  {
    route: 'vitals',
    index: '03',
    name: 'Vitals',
    zh: '暖砂色临床时间线',
    en: 'Warm clinical timeline, pill filters, data-dense vitals.',
    tags: ['Editorial', 'Timeline', 'Clinical'],
    palette: ['#efece3', '#8d8878', '#2f2d27', '#e8e34a', '#d9d4c6'],
    vignette: 'vitals',
  },
  {
    route: 'floor',
    index: '04',
    name: 'Floor',
    zh: '柔光计划器与待办',
    en: 'Pale-glass planner, analog clock, calendar, todo stack.',
    tags: ['Soft UI', 'Planner', 'Productivity'],
    palette: ['#e3ebf2', '#ffffff', '#1d2436', '#c9d7e4', '#8ba0b5'],
    vignette: 'floor',
  },
]

export function Gallery() {
  return (
    <div className="g-root">
      <div className="g-grain" aria-hidden />
      <header className="g-head">
        <div className="g-head-l">
          <span className="g-mark" aria-hidden>
            <svg viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="9.4" stroke="currentColor" strokeWidth="1.5" />
              <ellipse cx="14" cy="14" rx="4.3" ry="9.4" stroke="currentColor" strokeWidth="1.1" opacity=".55" />
              <path d="M4.9 14h18.2" stroke="currentColor" strokeWidth="1.1" opacity=".55" />
              <circle cx="19.4" cy="9.2" r="1.5" fill="currentColor" />
            </svg>
          </span>
          <div>
            <div className="g-eyebrow">Design Atlas · 前端设计研究</div>
            <h1 className="g-title">
              四份界面语言，<span className="g-title-em">逐一重画</span>
            </h1>
          </div>
        </div>
        <p className="g-lede">
          从参考截图里读出每个系统的色彩、字阶、圆角与光影，再用 React 与纯 CSS
          把它们原样搭回来。没有组件库，没有现成模板——只有 token 与自己写的每一道阴影。
        </p>
      </header>

      <main className="g-grid">
        {STUDIES.map((s) => (
          <button key={s.route} className="g-card" onClick={() => navigate(s.route)}>
            <div className={`g-vig g-vig--${s.vignette}`} aria-hidden>
              <Vignette route={s.vignette} />
            </div>
            <div className="g-card-body">
              <div className="g-card-top">
                <span className="g-card-index">{s.index}</span>
                <span className="g-card-name">{s.name}</span>
                <span className="g-card-go">
                  <ArrowUpRight size={16} strokeWidth={1.7} />
                </span>
              </div>
              <p className="g-card-zh">{s.zh}</p>
              <p className="g-card-en">{s.en}</p>
              <div className="g-card-foot">
                <div className="g-dots">
                  {s.palette.map((c) => (
                    <span key={c} style={{ background: c }} />
                  ))}
                </div>
                <div className="g-tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </button>
        ))}
      </main>

      <footer className="g-foot">
        <span>Built with React 19 · Vite · zero UI kits</span>
        <span className="g-foot-dot" />
        <span>每个 demo 自带 scoped token 层，互不继承</span>
      </footer>
    </div>
  )
}

/* 缩略图：不是截图，而是用与对应 demo 同一套 token 手搭的“标本”。
   好处是改 demo 时缩略图跟着改，永远不会和真页面脱节。 */
function Vignette({ route }: { route: string }) {
  if (route === 'reagle') {
    return (
      <div className="v-reagle">
        <div className="v-rail" />
        <div className="v-side">
          <span className="v-dot" />
          <span className="v-line w70" />
          <span className="v-line w50" />
          <span className="v-pill" />
          <span className="v-line w60" />
          <span className="v-line w45" />
        </div>
        <div className="v-main">
          <span className="v-line w40 tall" />
          <span className="v-panel" />
          <span className="v-line w70" />
        </div>
      </div>
    )
  }
  if (route === 'nova') {
    return (
      <div className="v-nova">
        <div className="v-nova-rail" />
        <div className="v-nova-body">
          <span className="v-line w35 tall" />
          <div className="v-metrics">
            <span />
            <span />
            <span />
          </div>
          <div className="v-charts">
            <svg className="v-donut" viewBox="0 0 100 100" aria-hidden>
              <circle cx="50" cy="50" r="32" fill="none" stroke="#eef0f7" strokeWidth="16" />
              <circle
                cx="50"
                cy="50"
                r="32"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray="32 201"
                transform="rotate(-96 50 50)"
              />
              <circle
                cx="50"
                cy="50"
                r="32"
                fill="none"
                stroke="#6d28d9"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray="68 201"
                transform="rotate(-30 50 50)"
              />
            </svg>
            <span className="v-bars">
              <i />
              <i />
              <i />
            </span>
          </div>
        </div>
      </div>
    )
  }
  if (route === 'vitals') {
    return (
      <div className="v-vitals">
        <div className="v-pills">
          <span />
          <span />
          <span />
          <span />
        </div>
        <span className="v-line w45 tall" />
        <div className="v-cards">
          <span className="v-card a" />
          <span className="v-node" />
          <span className="v-card b" />
        </div>
      </div>
    )
  }
  return (
    <div className="v-floor">
      <div className="v-floor-rail" />
      <div className="v-floor-col">
        <span className="v-line w40" />
        <span className="v-clock" />
        <span className="v-cal" />
      </div>
      <div className="v-floor-col right">
        <span className="v-line w35" />
        <span className="v-todo" />
        <span className="v-todo ghost" />
        <span className="v-line w25" />
      </div>
    </div>
  )
}
