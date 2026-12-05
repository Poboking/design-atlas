import { useState, type ReactNode } from 'react'
import {
  Archive,
  Asterisk,
  Bell,
  Box,
  ChevronDown,
  CircleDot,
  History,
  Folder,
  Globe2,
  House,
  LibraryBig,
  PanelLeft,
  Plus,
  Search,
  Server,
  Settings,
  Share2,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react'
import { navigate } from '../../App'
import './reagle.css'

type NavRow = {
  icon: ReactNode
  label: string
  count?: number
}

const PROJECTS: NavRow[] = [
  { icon: <Workflow size={17} strokeWidth={1.7} />, label: 'Dashboard', count: 0 },
  { icon: <LibraryBig size={17} strokeWidth={1.7} />, label: 'Library' },
  { icon: <Share2 size={17} strokeWidth={1.7} />, label: 'Shared Projects' },
]

const STATUS: NavRow[] = [
  { icon: <CircleDot size={17} strokeWidth={1.7} />, label: 'New', count: 3 },
  { icon: <Bell size={17} strokeWidth={1.7} />, label: 'Updates', count: 2 },
  { icon: <Users size={17} strokeWidth={1.7} />, label: 'Team Review' },
]

const HISTORY: NavRow[] = [
  { icon: <History size={17} strokeWidth={1.7} />, label: 'Recently Edited' },
  { icon: <Archive size={17} strokeWidth={1.7} />, label: 'Archive' },
]

const TREE = [
  { label: "System Management's", count: 12, depth: 0 },
  { label: "2025 Update's", count: 2, depth: 1 },
  { label: 'Hiring Process', count: 4, depth: 2 },
  { label: 'Billing Process', count: 3, depth: 2 },
  { label: 'Fundamentals', count: 4, depth: 2 },
  { label: 'Off Grid Servers', count: 5, depth: 1 },
]

export function ReagleDemo() {
  const [active, setActive] = useState('Dashboard')
  const [treeActive, setTreeActive] = useState('Fundamentals')
  const [tab, setTab] = useState('Workflows')

  return (
    <div className="rgl-root">
      <button className="rgl-back" onClick={() => navigate('gallery')} title="返回画廊">
        ← Atlas
      </button>

      <div className="rgl-stage">
        {/* 暗色玻璃导航轨 */}
        <nav className="rgl-rail">
          <div className="rgl-rail-top">
            <RailIcon label="Studio">
              <Sparkles size={19} strokeWidth={1.6} />
            </RailIcon>
            <RailIcon label="Dashboard" active>
              <House size={19} strokeWidth={1.6} />
            </RailIcon>
            <RailIcon label="Explore">
              <Globe2 size={19} strokeWidth={1.6} />
            </RailIcon>
            <RailIcon label="Assist">
              <Asterisk size={19} strokeWidth={1.6} />
            </RailIcon>
            <RailIcon label="Share">
              <Share2 size={18} strokeWidth={1.6} />
            </RailIcon>
            <RailIcon label="Servers">
              <Server size={18} strokeWidth={1.6} />
            </RailIcon>
            <RailIcon label="Packages">
              <Box size={18} strokeWidth={1.6} />
            </RailIcon>
          </div>

          <div className="rgl-rail-word">REAGLE 2025 NAV</div>

          <div className="rgl-rail-settings">
            <span className="rgl-rail-word light">REAGLE SETTINGS</span>
          </div>

          <div className="rgl-rail-foot">
            <RailIcon label="Settings" square>
              <Settings size={18} strokeWidth={1.6} />
            </RailIcon>
          </div>
        </nav>

        {/* 侧栏：磨砂面板 */}
        <aside className="rgl-side">
          <div className="rgl-side-head">
            <div className="rgl-lights">
              <i /> <i /> <i />
            </div>
            <button className="rgl-panel-btn" aria-label="切换侧栏">
              <PanelLeft size={14} strokeWidth={1.6} />
            </button>
          </div>

          <div className="rgl-user">
            <div className="rgl-avatar">
              <svg viewBox="0 0 48 48" aria-hidden>
                <circle cx="24" cy="24" r="24" fill="#26231f" />
                <circle cx="24" cy="19" r="7.4" fill="#f3efe6" opacity=".92" />
                <path d="M9 42c2.4-7.6 8-11.4 15-11.4S36.6 34.4 39 42" fill="#f3efe6" opacity=".92" />
              </svg>
            </div>
            <div className="rgl-user-meta">
              <button className="rgl-user-name">
                John Doe
                <ChevronDown size={14} strokeWidth={2} />
              </button>
              <span className="rgl-user-mail">customerpop@gmail.com</span>
            </div>
          </div>

          <div className="rgl-scroll">
            <SectionLabel>Projects</SectionLabel>
            <div className="rgl-rows">
              {PROJECTS.map((r) => (
                <NavRowView key={r.label} row={r} active={active === r.label} onPick={setActive} />
              ))}
            </div>

            <div className="rgl-rule" />

            <SectionLabel>Status</SectionLabel>
            <div className="rgl-rows">
              {STATUS.map((r) => (
                <NavRowView key={r.label} row={r} active={active === r.label} onPick={setActive} />
              ))}
            </div>

            <div className="rgl-rule" />

            <SectionLabel>History</SectionLabel>
            <div className="rgl-rows">
              {HISTORY.map((r) => (
                <NavRowView key={r.label} row={r} active={active === r.label} onPick={setActive} />
              ))}
            </div>

            <div className="rgl-rule thick" />

            <div className="rgl-docs-head">
              <SectionLabel flush>Documents</SectionLabel>
              <button className="rgl-docs-add" aria-label="新建文档">
                <Plus size={15} strokeWidth={1.8} />
              </button>
            </div>

            <label className="rgl-search">
              <Search size={16} strokeWidth={1.8} />
              <input placeholder="Search" />
            </label>

            <div className="rgl-tree">
              {TREE.map((n) => (
                <button
                  key={n.label}
                  className={`rgl-tree-row${treeActive === n.label ? ' is-active' : ''}`}
                  style={{ paddingLeft: 10 + n.depth * 22 }}
                  onClick={() => setTreeActive(n.label)}
                >
                  <Folder size={16} strokeWidth={1.6} />
                  <span className="rgl-tree-label">{n.label}</span>
                  <span className="rgl-count soft">{n.count}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* 主区：内容面板 */}
        <main className="rgl-main">
          <div className="rgl-main-head">
            <h1>Dashboard</h1>
            <p>All Your Workflows And Permissions Are Right Here</p>
          </div>

          <section className="rgl-stat">
            <span className="rgl-stat-label">Executions</span>
            <div className="rgl-stat-value">
              <span>340</span>
              <span className="rgl-delta">↑ 204%</span>
            </div>
          </section>

          <button className="rgl-report">
            <span>See Report</span>
            <span className="rgl-report-arrow">→</span>
          </button>

          <h2 className="rgl-h2">Executions</h2>

          <div className="rgl-tabs">
            {['Workflows', 'Permissions', 'Executions'].map((t) => (
              <button
                key={t}
                className={`rgl-tab${tab === t ? ' is-active' : ''}`}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <label className="rgl-search wide">
            <Search size={16} strokeWidth={1.8} />
            <input placeholder="Search" />
          </label>

          <div className="rgl-canvas">
            <div className="rgl-canvas-glow" />
            <i className="rgl-corner tl" />
            <i className="rgl-corner tr" />
            <i className="rgl-corner bl" />
            <i className="rgl-corner br" />
            <p>
              When your first workflow lands,
              <br />
              its runs will be charted right here.
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}

function RailIcon({
  children,
  active,
  label,
  square,
}: {
  children: ReactNode
  active?: boolean
  label: string
  square?: boolean
}) {
  return (
    <button
      className={`rgl-rail-btn${active ? ' is-active' : ''}${square ? ' is-square' : ''}`}
      aria-label={label}
      title={label}
    >
      {children}
    </button>
  )
}

function SectionLabel({ children, flush }: { children: ReactNode; flush?: boolean }) {
  return <div className={`rgl-label${flush ? ' flush' : ''}`}>{children}</div>
}

function NavRowView({
  row,
  active,
  onPick,
}: {
  row: NavRow
  active: boolean
  onPick: (label: string) => void
}) {
  return (
    <button className={`rgl-row${active ? ' is-active' : ''}`} onClick={() => onPick(row.label)}>
      <span className="rgl-row-ico">{row.icon}</span>
      <span className="rgl-row-label">{row.label}</span>
      {row.count !== undefined && <span className="rgl-count">{row.count}</span>}
    </button>
  )
}
