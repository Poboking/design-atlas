import { useState } from 'react'
import {
  Activity,
  Atom,
  ArrowUpRight,
  CalendarClock,
  ChevronRight,
  Clock,
  Droplets,
  FileText,
  FlaskConical,
  HeartPulse,
  MoreHorizontal,
  Pill,
  Search,
  Share2,
  Stethoscope,
  Thermometer,
  Wind,
} from 'lucide-react'
import { navigate } from '../../App'
import './vitals.css'

const FILTERS = [
  { label: 'Treatment Dynamics', icon: <Search size={14} strokeWidth={1.9} /> },
  { label: 'Visits', icon: <FileText size={14} strokeWidth={1.8} /> },
  { label: 'Medications', icon: <Pill size={14} strokeWidth={1.8} /> },
  { label: 'Labs', icon: <FlaskConical size={14} strokeWidth={1.8} /> },
  { label: 'Allergies', icon: <Atom size={14} strokeWidth={1.8} /> },
]

const VITALS = [
  { icon: <HeartPulse size={15} strokeWidth={1.7} />, label: 'Heart Rate', value: '89', unit: 'bpm' },
  { icon: <Activity size={15} strokeWidth={1.7} />, label: 'Pressure', value: '100/67', unit: 'mmHg' },
  { icon: <Wind size={15} strokeWidth={1.7} />, label: 'Oxygen', value: '98', unit: '%' },
  { icon: <Thermometer size={15} strokeWidth={1.7} />, label: 'Temperature', value: '36.8', unit: '°C' },
]

const TAGS = ['+1', 'Office Visits', 'Medications', 'Labs', 'Procedures', 'Hospitalizations', 'Imaging']

type Event = {
  id: string
  date: string
  kind: 'bp' | 'med' | 'visit' | 'lab'
  title: string
  meta?: string
  drugs?: { name: string; dose: string }[]
  values?: { sys: number; dia: number; pulse: number }[]
}

const EVENTS: Event[] = [
  {
    id: 'e1',
    date: 'Sep · 1 Week',
    kind: 'bp',
    title: 'Blood Pressure',
    meta: 'Home readings · 7 days',
    values: [
      { sys: 150, dia: 95, pulse: 88 },
      { sys: 144, dia: 92, pulse: 84 },
      { sys: 138, dia: 88, pulse: 81 },
      { sys: 146, dia: 90, pulse: 86 },
      { sys: 141, dia: 87, pulse: 79 },
      { sys: 134, dia: 84, pulse: 77 },
      { sys: 128, dia: 82, pulse: 74 },
    ],
  },
  {
    id: 'e2',
    date: 'Sep · 12',
    kind: 'med',
    title: 'Medication started',
    meta: 'Cardiology · Dr. Ellis',
    drugs: [
      { name: 'Aspirin', dose: '×2' },
      { name: 'bisoprolol', dose: '×3' },
    ],
  },
  {
    id: 'e3',
    date: 'Sep · 19',
    kind: 'visit',
    title: 'Office Visit',
    meta: 'Follow-up · 24 min',
  },
  {
    id: 'e4',
    date: 'Oct · 02',
    kind: 'lab',
    title: 'Lab panel',
    meta: 'Lipids · Renal function',
  },
]

export function VitalsDemo() {
  const [filter, setFilter] = useState('Treatment Dynamics')
  const [open, setOpen] = useState<string>('e1')

  return (
    <div className="vit-root">
      <button className="vit-back" onClick={() => navigate('gallery')} title="返回画廊">
        ← Atlas
      </button>

      <header className="vit-head">
        <div className="vit-brand">
          <span className="vit-logo" aria-hidden>
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M2 13h4l2.2-6 3.4 12 2.6-8 1.8 4H22" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
          </span>
          <div>
            <div className="vit-brand-name">Vitals</div>
            <div className="vit-brand-sub">Cardiology record</div>
          </div>
        </div>

        <div className="vit-head-actions">
          <button className="vit-icon-btn" aria-label="Share">
            <Share2 size={16} strokeWidth={1.7} />
          </button>
          <button className="vit-icon-btn" aria-label="More">
            <MoreHorizontal size={16} strokeWidth={1.7} />
          </button>
        </div>
      </header>

      <main className="vit-page">
        {/* 顶部：患者卡 + 橄榄色筛选条 */}
        <section className="vit-hero">
          <div className="vit-patient">
            <div className="vit-portrait" aria-hidden>
              <svg viewBox="0 0 64 64">
                <rect width="64" height="64" fill="#d8d0bd" />
                <circle cx="32" cy="26" r="12" fill="#8d8264" />
                <path d="M8 64c2-14 12-20 24-20s22 6 24 20" fill="#8d8264" />
              </svg>
            </div>
            <div className="vit-patient-meta">
              <span className="vit-patient-kicker">Female, 24</span>
              <h2>Tiffany Woodward</h2>
              <span className="vit-patient-line">MRN 0042-117 · Since Mar 2021</span>
            </div>
          </div>

          <div className="vit-filters">
            <div className="vit-chips">
              {FILTERS.map((f) => (
                <button
                  key={f.label}
                  className={`vit-chip${filter === f.label ? ' is-active' : ''}`}
                  onClick={() => setFilter(f.label)}
                >
                  {f.icon}
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 主诉 + 体征 */}
        <section className="vit-diagnosis">
          <div className="vit-diag-main">
            <span className="vit-eyebrow">Diagnosis</span>
            <h1>Hypertension</h1>
            <p>Stage 2 · Essential · Confirmed by 3 office readings and 7-day home log.</p>
          </div>

          <div className="vit-vitals">
            {VITALS.map((v) => (
              <div key={v.label} className="vit-vital">
                <span className="vit-vital-label">
                  {v.icon}
                  {v.label}
                </span>
                <span className="vit-vital-value">
                  {v.value}
                  <em>{v.unit}</em>
                </span>
              </div>
            ))}
          </div>
        </section>

        <div className="vit-tags">
          {TAGS.map((t, i) => (
            <button key={t} className={`vit-tag${i === 1 ? ' is-active' : ''}`}>
              {t}
            </button>
          ))}
        </div>

        {/* 时间线 + 右栏 */}
        <section className="vit-timeline">
          <div className="vit-axis">
            <div className="vit-axis-head">
              <span className="vit-eyebrow">Timeline</span>
              <div className="vit-axis-actions">
                <button className="vit-icon-btn small" aria-label="Earlier">
                  <ChevronRight size={14} style={{ transform: 'rotate(180deg)' }} />
                </button>
                <button className="vit-icon-btn small" aria-label="Later">
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            <div className="vit-rail">
              {EVENTS.map((e) => {
                const isOpen = open === e.id
                return (
                  <article key={e.id} className={`vit-event${isOpen ? ' is-open' : ''}`}>
                    <div className="vit-event-axis">
                      <button
                        className={`vit-node kind-${e.kind}`}
                        onClick={() => setOpen(isOpen ? '' : e.id)}
                        aria-label={`展开 ${e.title}`}
                      >
                        {e.kind === 'med' ? <Pill size={13} strokeWidth={2} /> : <FileText size={13} strokeWidth={2} />}
                      </button>
                      <button className="vit-date" onClick={() => setOpen(isOpen ? '' : e.id)}>
                        {e.date}
                      </button>
                    </div>

                    <div className="vit-event-body">
                      {e.kind === 'bp' && <BpCard e={e} />}
                      {e.kind === 'med' && <MedCard e={e} />}
                      {e.kind === 'visit' && <VisitCard e={e} />}
                      {e.kind === 'lab' && <LabCard e={e} />}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

          <aside className="vit-rail-side">
            <div className="vit-side-card">
              <span className="vit-eyebrow">Current plan</span>
              <ul className="vit-plan">
                <li>
                  <Pill size={15} strokeWidth={1.8} />
                  <div>
                    <b>bisoprolol</b>
                    <span>5 mg · nightly</span>
                  </div>
                  <em>×3</em>
                </li>
                <li>
                  <Pill size={15} strokeWidth={1.8} />
                  <div>
                    <b>Aspirin</b>
                    <span>81 mg · daily</span>
                  </div>
                  <em>×2</em>
                </li>
                <li>
                  <Droplets size={15} strokeWidth={1.8} />
                  <div>
                    <b>Sodium intake</b>
                    <span>&lt; 2 g / day</span>
                  </div>
                  <em>diet</em>
                </li>
              </ul>
              <button className="vit-side-link">
                Full prescription
                <ArrowUpRight size={14} strokeWidth={1.8} />
              </button>
            </div>

            <div className="vit-side-card">
              <span className="vit-eyebrow">Next</span>
              <div className="vit-next">
                <CalendarClock size={18} strokeWidth={1.7} />
                <div>
                  <b>Lab follow-up</b>
                  <span>Oct 09 · 09:30 · Room 214</span>
                </div>
              </div>
              <div className="vit-side-note">
                <Clock size={13} strokeWidth={1.8} />
                Updated 12 min ago by Dr. Ellis
              </div>
            </div>

            <div className="vit-side-card quiet">
              <span className="vit-eyebrow">Care team</span>
              <div className="vit-team">
                <span className="vit-team-dot a">E</span>
                <span className="vit-team-dot b">M</span>
                <span className="vit-team-dot c">K</span>
                <span className="vit-team-more">+2</span>
              </div>
              <p>Cardiology · Nephrology · Nutrition</p>
            </div>
          </aside>
        </section>
      </main>
    </div>
  )
}

function BpCard({ e }: { e: Event }) {
  const values = e.values ?? []
  const max = 160
  const min = 110
  const w = 100
  const pts = values
    .map((v, i) => {
      const x = (i / (values.length - 1 || 1)) * w
      const y = 100 - ((v.sys - min) / (max - min)) * 78 - 8
      return `${x},${y}`
    })
    .join(' ')
  const last = values[values.length - 1]
  const first = values[0]

  return (
    <div className="vit-card bp">
      <div className="vit-card-head">
        <div>
          <h3>{e.title}</h3>
          <span>{e.meta}</span>
        </div>
        <button className="vit-card-more">
          <FileText size={14} strokeWidth={1.7} />
        </button>
      </div>

      <div className="vit-bp-read">
        <span className="vit-bp-now">
          {last.sys}
          <i>/</i>
          {last.dia}
        </span>
        <span className="vit-bp-unit">mmHg · last reading</span>
        <span className={`vit-bp-trend${last.sys < first.sys ? ' down' : ''}`}>
          {last.sys < first.sys ? '↓' : '↑'} {Math.abs(last.sys - first.sys)} mmHg / week
        </span>
      </div>

      <div className="vit-spark">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="vitSpark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e8e34a" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#e8e34a" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <polygon points={`0,100 ${pts} 100,100`} fill="url(#vitSpark)" />
          <polyline
            points={pts}
            fill="none"
            stroke="#cfc93a"
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
        </svg>
        <div className="vit-spark-days">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
      </div>

      <div className="vit-readings">
        {values.slice(-3).map((v, i) => (
          <span key={i} className="vit-reading">
            {v.sys}/{v.dia}
            <em>{v.pulse} bpm</em>
          </span>
        ))}
      </div>
    </div>
  )
}

function MedCard({ e }: { e: Event }) {
  return (
    <div className="vit-card med">
      <div className="vit-card-head">
        <div>
          <h3>{e.title}</h3>
          <span>{e.meta}</span>
        </div>
        <Stethoscope size={16} strokeWidth={1.7} />
      </div>
      <div className="vit-drug-row">
        {e.drugs?.map((d) => (
          <span key={d.name} className="vit-drug">
            <Pill size={14} strokeWidth={1.9} />
            {d.name}
            <em>{d.dose}</em>
          </span>
        ))}
      </div>
    </div>
  )
}

function VisitCard({ e }: { e: Event }) {
  return (
    <div className="vit-card visit">
      <div className="vit-card-head">
        <div>
          <h3>{e.title}</h3>
          <span>{e.meta}</span>
        </div>
        <span className="vit-badge">Completed</span>
      </div>
      <p className="vit-note">
        BP trending down on bisoprolol. Continue 5 mg nightly; recheck lipids in two weeks. Home log
        reviewed — 7 of 7 readings captured.
      </p>
      <div className="vit-note-foot">
        <span className="vit-avatar-mini">E</span>
        Dr. Ellis · Cardiology
      </div>
    </div>
  )
}

function LabCard({ e }: { e: Event }) {
  return (
    <div className="vit-card lab">
      <div className="vit-card-head">
        <div>
          <h3>{e.title}</h3>
          <span>{e.meta}</span>
        </div>
        <FlaskConical size={16} strokeWidth={1.7} />
      </div>
      <div className="vit-lab-rows">
        {[
          ['LDL', '3.4', 'mmol/L', 'high'],
          ['Creatinine', '82', 'µmol/L', 'ok'],
          ['Potassium', '4.1', 'mmol/L', 'ok'],
        ].map(([name, val, unit, state]) => (
          <div key={name} className={`vit-lab-row ${state}`}>
            <span>{name}</span>
            <b>{val}</b>
            <em>{unit}</em>
          </div>
        ))}
      </div>
    </div>
  )
}
