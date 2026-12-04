import { useState, type ReactNode } from 'react'
import {
  BarChart3,
  Bug,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  FileText,
  Grid2x2,
  Image as ImageIcon,
  Search,
  Sparkles,
  Table2,
} from 'lucide-react'
import { navigate } from '../../App'
import './nova.css'

const METRICS = [
  { label: 'Total Cost', value: '$5.59' },
  { label: 'Cost / Session', value: '$1.12' },
  { label: 'All Sessions', value: '37,272' },
  { label: 'Success Rate', value: '94.2%' },
]

const DONUT = [
  { label: 'Success', value: 18, color: '#3ecfe0' },
  { label: 'Indeterminate', value: 38, color: '#6d28d9' },
  { label: 'Fail', value: 44, color: '#dcdde7' },
]

const LEGEND = ['Success', 'Fail', 'Indeterminate'].map(
  (label) => DONUT.find((d) => d.label === label)!,
)

const BARS = [
  { label: '0', value: 500, tone: 'violet' },
  { label: '1', value: 128, tone: 'indigo' },
  { label: '2', value: 430, tone: 'cyan' },
]

export function NovaDemo() {
  const [tab, setTab] = useState<'Overview' | 'Cost'>('Overview')
  const [range, setRange] = useState('All Projects')

  return (
    <div className="nova-root">
      <button className="nova-back" onClick={() => navigate('gallery')} title="返回画廊">
        ← Atlas
      </button>

      <div className="nova-shell">
        <header className="nova-top">
          <div className="nova-mark" aria-label="logo">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 25C5 14.5 13.5 6 24 6" stroke="#151b3d" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M11 27c0-8 6.5-14.5 14.5-14.5" stroke="#6d28d9" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </div>

          <label className="nova-search">
            <Search size={17} strokeWidth={1.9} />
            <input placeholder="Search" />
            <span className="nova-kbd">⌘K</span>
          </label>

          <div className="nova-top-right">
            <button className="nova-select" onClick={() => setRange(range === 'All Projects' ? 'Active Only' : 'All Projects')}>
              {range}
              <ChevronDown size={15} strokeWidth={1.9} />
            </button>
            <button className="nova-select">
              <CalendarDays size={15} strokeWidth={1.8} />
              July 1st 2020 - Jul 31st 2020
            </button>
          </div>
        </header>

        <div className="nova-body">
          <nav className="nova-rail">
            <RailBtn active label="Dashboard">
              <Grid2x2 size={19} strokeWidth={1.8} />
            </RailBtn>
            <RailBtn label="Sessions">
              <ImageIcon size={19} strokeWidth={1.8} />
            </RailBtn>
            <RailBtn label="Tables">
              <Table2 size={19} strokeWidth={1.8} />
            </RailBtn>
            <RailBtn label="Reports">
              <FileText size={19} strokeWidth={1.8} />
            </RailBtn>
            <span className="nova-rail-rule" />
            <RailBtn label="Report a Bug" tooltip="Report a Bug">
              <Bug size={18} strokeWidth={1.8} />
            </RailBtn>
            <RailBtn label="Help">
              <CircleHelp size={18} strokeWidth={1.8} />
            </RailBtn>
          </nav>

          <main className="nova-main">
            <div className="nova-title-row">
              <h1>Dashboard</h1>
              <div className="nova-title-meta">
                <span className="nova-live">
                  <i /> Live
                </span>
              </div>
            </div>

            <div className="nova-tabs">
              <button className={`nova-tab${tab === 'Overview' ? ' is-active' : ''}`} onClick={() => setTab('Overview')}>
                Overview
              </button>
              <button className={`nova-tab${tab === 'Cost' ? ' is-active' : ''}`} onClick={() => setTab('Cost')}>
                <BarChart3 size={16} strokeWidth={1.9} />
                Cost
              </button>
              <span className="nova-tabs-spacer" />
              <span className="nova-tab-ghost">
                <Sparkles size={15} strokeWidth={1.8} />
                Avg Tokens
              </span>
            </div>

            <div className="nova-metrics">
              {METRICS.map((m) => (
                <div key={m.label} className="nova-metric">
                  <span className="nova-metric-label">{m.label}</span>
                  <span className="nova-metric-value">{m.value}</span>
                </div>
              ))}
            </div>

            <div className="nova-charts">
              <section className="nova-card">
                <h2>Session End States</h2>
                <div className="nova-donut-wrap">
                  <Donut />
                  <div className="nova-donut-center">
                    <span className="nova-donut-num">37.2k</span>
                    <span className="nova-donut-sub">sessions</span>
                  </div>
                </div>
                <div className="nova-legend">
                  {LEGEND.map((d) => (
                    <span key={d.label} className="nova-legend-item">
                      <i style={{ background: d.color }} />
                      {d.label}
                    </span>
                  ))}
                </div>
              </section>

              <section className="nova-card">
                <h2>Events in Successful Sessions</h2>
                <div className="nova-bars">
                  <div className="nova-y">
                    {[600, 450, 300, 150, 0].map((v) => (
                      <span key={v}>{v}</span>
                    ))}
                  </div>
                  <div className="nova-plot">
                    <div className="nova-gridlines">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <i key={i} />
                      ))}
                    </div>
                    {BARS.map((b) => (
                      <div key={b.label} className="nova-bar-col">
                        <div className={`nova-bar ${b.tone}`} style={{ height: `${(b.value / 600) * 100}%` }} />
                        <span>{b.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            <div className="nova-charts lower">
              <section className="nova-card tall">
                <h2>Failed Session Reason</h2>
                <ul className="nova-reasons">
                  {[
                    ['Tool timeout', '412', 82],
                    ['Invalid schema', '238', 48],
                    ['Rate limited', '126', 26],
                    ['Unknown', '64', 13],
                  ].map(([name, count, pct]) => (
                    <li key={name as string}>
                      <span>{name}</span>
                      <div className="nova-reason-bar">
                        <i style={{ width: `${pct}%` }} />
                      </div>
                      <b>{count}</b>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="nova-card tall">
                <h2>Session Cost Distribution</h2>
                <div className="nova-spark">
                  <svg viewBox="0 0 320 96" preserveAspectRatio="none" aria-hidden>
                    <defs>
                      <linearGradient id="novaSpark" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6d28d9" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#6d28d9" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 78 L26 70 L52 74 L78 58 L104 62 L130 44 L156 50 L182 34 L208 40 L234 26 L260 32 L286 18 L320 24 L320 96 L0 96 Z"
                      fill="url(#novaSpark)"
                    />
                    <path
                      d="M0 78 L26 70 L52 74 L78 58 L104 62 L130 44 L156 50 L182 34 L208 40 L234 26 L260 32 L286 18 L320 24"
                      fill="none"
                      stroke="#6d28d9"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

function RailBtn({
  children,
  active,
  label,
  tooltip,
}: {
  children: ReactNode
  active?: boolean
  label: string
  tooltip?: string
}) {
  return (
    <button className={`nova-rail-btn${active ? ' is-active' : ''}`} aria-label={label}>
      {children}
      {tooltip && <span className="nova-tip">{tooltip}</span>}
    </button>
  )
}

function Donut() {
  const r = 62
  const c = 2 * Math.PI * r
  const gap = 14
  let start = 0
  return (
    <svg className="nova-donut" viewBox="0 0 160 160" aria-hidden>
      <circle cx="80" cy="80" r={r} fill="none" stroke="#f1f2f8" strokeWidth="20" />
      {DONUT.map((d) => {
        const len = (d.value / 100) * c
        const el = (
          <circle
            key={d.label}
            cx="80"
            cy="80"
            r={r}
            fill="none"
            stroke={d.color}
            strokeWidth="20"
            strokeLinecap="round"
            strokeDasharray={`${Math.max(len - gap, 2)} ${c}`}
            transform={`rotate(${start * 3.6 - 98} 80 80)`}
          />
        )
        start += d.value
        return el
      })}
    </svg>
  )
}
