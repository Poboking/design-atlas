import { useMemo, useState, type ReactNode } from 'react'
import {
  Bell,
  Building2,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CornerDownLeft,
  Database,
  FileText,
  GripVertical,
  Inbox,
  Layers,
  ListChecks,
  Mic,
  NotebookPen,
  Plus,
  Sun,
  UserRound,
  Video,
} from 'lucide-react'
import { navigate } from '../../App'
import './floor.css'

type Todo = { id: string; tag: string; label: string; done: boolean; group: 'unplanned' | 'project' }

const INITIAL: Todo[] = [
  { id: 't1', tag: 'HI-1', label: 'HI-1', done: false, group: 'unplanned' },
  { id: 't2', tag: 'HI-1', label: 'HI-1', done: false, group: 'project' },
  { id: 't3', tag: 'DS-4', label: 'Rebuild floor plan for wing B', done: false, group: 'unplanned' },
]

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function FloorDemo() {
  const [todos, setTodos] = useState<Todo[]>(INITIAL)
  const [draft, setDraft] = useState('')
  const [selectedDay, setSelectedDay] = useState(17)
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({ done: true })
  const [plan, setPlan] = useState('Unplanned')

  const unplanned = todos.filter((t) => t.group === 'unplanned')
  const project = todos.filter((t) => t.group === 'project')

  const week = useMemo(() => buildMonth(2024, 6), [])

  function addTodo() {
    const label = draft.trim()
    if (!label) return
    setTodos((prev) => [
      ...prev,
      { id: `t${Date.now()}`, tag: 'NEW', label, done: false, group: 'unplanned' },
    ])
    setDraft('')
  }

  function toggle(id: string) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  return (
    <div className="flr-root">
      <button className="flr-back" onClick={() => navigate('gallery')} title="返回画廊">
        ← Atlas
      </button>

      <div className="flr-stage">
        <nav className="flr-rail">
          <button className="flr-rail-btn is-active" aria-label="Notes">
            <NotebookPen size={19} strokeWidth={1.8} />
          </button>
          <button className="flr-rail-btn" aria-label="Alerts">
            <Bell size={19} strokeWidth={1.8} />
          </button>
          <button className="flr-rail-btn" aria-label="Buildings">
            <Building2 size={19} strokeWidth={1.8} />
          </button>
          <button className="flr-rail-btn" aria-label="People">
            <UserRound size={19} strokeWidth={1.8} />
          </button>
          <button className="flr-rail-btn is-soft" aria-label="Chat">
            <ListChecks size={19} strokeWidth={1.8} />
          </button>
          <button className="flr-rail-btn" aria-label="Feed">
            <Layers size={19} strokeWidth={1.8} />
          </button>
          <button className="flr-rail-btn" aria-label="Docs">
            <FileText size={19} strokeWidth={1.8} />
          </button>
          <button className="flr-rail-btn" aria-label="Light">
            <Sun size={19} strokeWidth={1.8} />
          </button>
          <button className="flr-rail-btn" aria-label="Data">
            <Database size={19} strokeWidth={1.8} />
          </button>
        </nav>

        <div className="flr-content">
          <header className="flr-head">
            <div className="flr-head-title">
              <span className="flr-floor">Floor</span>
              <span className="flr-main">Main</span>
            </div>
            <div className="flr-head-media">
              <button className="flr-media-btn" aria-label="Microphone">
                <Mic size={16} strokeWidth={1.8} />
              </button>
              <button className="flr-media-btn" aria-label="Camera">
                <Video size={16} strokeWidth={1.8} />
              </button>
            </div>
            <div className="flr-head-people">
              <span className="flr-people-dot a">A</span>
              <span className="flr-people-dot b">M</span>
              <span className="flr-people-more">+3</span>
            </div>
          </header>

          <div className="flr-columns">
            {/* 计划器 */}
            <section className="flr-panel">
              <h2 className="flr-panel-title">Planner</h2>

              <div className="flr-plan-list">
                {[
                  { key: 'Unplanned', icon: <Inbox size={17} strokeWidth={1.8} />, count: unplanned.length },
                  { key: 'Planned', icon: <CircleCheck size={17} strokeWidth={1.8} /> },
                  { key: 'All', icon: <Layers size={17} strokeWidth={1.8} /> },
                ].map((row) => (
                  <button
                    key={row.key}
                    className={`flr-plan-row${plan === row.key ? ' is-active' : ''}`}
                    onClick={() => setPlan(row.key)}
                  >
                    <span className="flr-plan-ico">{row.icon}</span>
                    <span className="flr-plan-label">{row.key}</span>
                    {row.count ? <span className="flr-pill">{row.count}</span> : null}
                    <ChevronRight size={16} strokeWidth={1.9} className="flr-plan-chev" />
                  </button>
                ))}
              </div>

              <div className="flr-clock-card">
                <AnalogClock />
                <div className="flr-clock-meta">
                  <span className="flr-clock-time">4pm</span>
                  <span className="flr-clock-date">Wed, 17th July</span>
                </div>
              </div>

              <div className="flr-cal-head">
                <span className="flr-cal-month">July 2024</span>
                <div className="flr-cal-nav">
                  <button aria-label="Previous month">
                    <ChevronLeft size={15} strokeWidth={2} />
                  </button>
                  <button aria-label="Next month">
                    <ChevronRight size={15} strokeWidth={2} />
                  </button>
                </div>
              </div>

              <div className="flr-cal">
                {DAYS.map((d) => (
                  <span key={d} className="flr-cal-dow">
                    {d}
                  </span>
                ))}
                {week.map((cell, i) => (
                  <button
                    key={i}
                    className={`flr-cal-day${
                      !cell.out && cell.day === selectedDay ? ' is-selected' : ''
                    }${!cell.out && cell.day === 19 ? ' is-soft' : ''}${cell.out ? ' is-faded' : ''}`}
                    onClick={() => {
                      if (!cell.out) setSelectedDay(cell.day)
                    }}
                  >
                    {cell.day}
                  </button>
                ))}
              </div>
            </section>

            {/* 待办 */}
            <section className="flr-panel flr-panel--todo">
              <div className="flr-todo-head">
                <h2 className="flr-panel-title">Todo&rsquo;s</h2>
                <button className="flr-ghost-btn" aria-label="Calendar">
                  <CalendarDays size={16} strokeWidth={1.8} />
                </button>
              </div>

              <div className="flr-add">
                <Plus size={16} strokeWidth={2} />
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') addTodo()
                  }}
                  placeholder="Add todo, press"
                />
                <span className="flr-kbd">
                  <CornerDownLeft size={11} strokeWidth={2} />
                  ENTER
                </span>
                <span className="flr-add-tail">to save</span>
              </div>

              <Group
                title="Unplanned"
                count={unplanned.length}
                open={!collapsed.unplanned}
                onToggle={() => setCollapsed((c) => ({ ...c, unplanned: !c.unplanned }))}
              >
                {unplanned.map((t) => (
                  <TodoRow key={t.id} todo={t} onToggle={toggle} />
                ))}
              </Group>

              <div className="flr-group-head static">
                <span>Without Project</span>
              </div>
              {project.map((t) => (
                <TodoRow key={t.id} todo={t} onToggle={toggle} />
              ))}

              {[
                { key: 'todo', title: "Todo's", count: 0 },
                { key: 'sched', title: 'Scheduled', count: 0 },
                { key: 'done', title: 'Done', count: todos.filter((t) => t.done).length },
              ].map((g) => (
                <Group
                  key={g.key}
                  title={g.title}
                  count={g.count}
                  open={!collapsed[g.key]}
                  onToggle={() => setCollapsed((c) => ({ ...c, [g.key]: !c[g.key] }))}
                >
                  {g.key === 'done' &&
                    todos
                      .filter((t) => t.done)
                      .map((t) => <TodoRow key={t.id} todo={t} onToggle={toggle} />)}
                </Group>
              ))}
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

function Group({
  title,
  count,
  open,
  onToggle,
  children,
}: {
  title: string
  count: number
  open: boolean
  onToggle: () => void
  children?: ReactNode
}) {
  return (
    <div className={`flr-group${open ? ' is-open' : ''}`}>
      <button className="flr-group-head" onClick={onToggle}>
        <ChevronDown size={16} strokeWidth={2} className="flr-group-chev" />
        <span>{title}</span>
        <span className="flr-group-count">{count}</span>
      </button>
      {open && <div className="flr-group-body">{children}</div>}
    </div>
  )
}

function TodoRow({ todo, onToggle }: { todo: Todo; onToggle: (id: string) => void }) {
  return (
    <div className={`flr-todo${todo.done ? ' is-done' : ''}`}>
      <GripVertical size={14} strokeWidth={1.8} className="flr-todo-grip" />
      <button className={`flr-check${todo.done ? ' is-on' : ''}`} onClick={() => onToggle(todo.id)}>
        <span className="flr-tag">{todo.tag}</span>
        <span className="flr-todo-label">{todo.label}</span>
      </button>
    </div>
  )
}

function AnalogClock() {
  const ticks = Array.from({ length: 60 }, (_, i) => i)
  return (
    <svg className="flr-clock" viewBox="0 0 100 100" aria-hidden>
      <circle cx="50" cy="50" r="46" fill="#fff" stroke="rgb(29 36 54 / 0.08)" />
      {ticks.map((i) => {
        const major = i % 5 === 0
        const angle = (i / 60) * Math.PI * 2
        const r1 = major ? 39 : 42
        const r2 = 45
        return (
          <line
            key={i}
            x1={50 + Math.sin(angle) * r1}
            y1={50 - Math.cos(angle) * r1}
            x2={50 + Math.sin(angle) * r2}
            y2={50 - Math.cos(angle) * r2}
            stroke={major ? 'rgb(29 36 54 / 0.55)' : 'rgb(29 36 54 / 0.2)'}
            strokeWidth={major ? 1.3 : 0.8}
            strokeLinecap="round"
          />
        )
      })}
      {/* 4:00 —— 时针指 4、分针指 12 */}
      <line x1="50" y1="50" x2="67" y2="33" stroke="#a4c2dc" strokeWidth="1.1" strokeLinecap="round" />
      <line x1="50" y1="50" x2="50" y2="21" stroke="#1d2436" strokeWidth="2" strokeLinecap="round" />
      <line x1="50" y1="50" x2="61" y2="61" stroke="#1d2436" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="50" cy="50" r="3" fill="#1d2436" />
      <circle cx="50" cy="50" r="1.1" fill="#fff" />
    </svg>
  )
}

type Cell = { day: number; out: boolean }

/** 参考图的月历把上下月的日子也画出来，只是淡一档 */
function buildMonth(year: number, month: number): Cell[] {
  const first = new Date(year, month, 1)
  const startDow = (first.getDay() + 6) % 7 // 周一开头
  const days = new Date(year, month + 1, 0).getDate()
  const prevDays = new Date(year, month, 0).getDate()
  const cells: Cell[] = []
  for (let i = startDow; i > 0; i--) cells.push({ day: prevDays - i + 1, out: true })
  for (let d = 1; d <= days; d++) cells.push({ day: d, out: false })
  let next = 1
  while (cells.length % 7 !== 0) cells.push({ day: next++, out: true })
  return cells
}
