'use client'

import React, { useState, useEffect } from 'react'
import {
  MagnifyingGlass,
  Handshake,
  Crosshair,
  Gear,
  CalendarDots,
  RocketLaunch,
  Check,
  ArrowCounterClockwise,
  Circle,
} from '@phosphor-icons/react'

// ─── DATA ────────────────────────────────────────────────────────────────────

const PHASES = [
  {
    id: 'prep',
    index: '01',
    icon: MagnifyingGlass,
    title: 'Preparación Previa',
    sub: 'antes del meeting · context loading',
    color: 'lime',
    items: [
      { id: 'p1', text: 'Investigar la empresa: industria, tamaño, competidores, presencia digital actual', tag: 'research' },
      { id: 'p2', text: 'Revisar su sitio web y plataformas existentes — identificar fricciones obvias' },
      { id: 'p3', text: 'Identificar casos análogos en el portafolio para mostrar credenciales', tag: 'portfolio' },
      { id: 'p4', text: 'Confirmar quién asiste del lado del cliente — ¿hay decision maker en la sala?' },
      { id: 'p5', text: 'Definir objetivo interno: escuchar y descubrir, no vender aún' },
    ],
  },
  {
    id: 'open',
    index: '02',
    icon: Handshake,
    title: 'Apertura & Encuadre',
    sub: 'primeros 5–8 min · set expectations',
    color: 'neutral',
    items: [
      { id: 'o1', text: 'Presentar al equipo en máximo 2 minutos: quiénes son, qué construyen, un proyecto relevante' },
      { id: 'o2', text: 'Establecer la agenda en voz alta: "Queremos escucharlos primero, luego compartir una perspectiva"', tag: 'trust' },
      { id: 'o3', text: 'Aclarar que el objetivo es evaluar fit mutuo — no asumir cierre desde el inicio' },
      { id: 'o4', text: 'Invitar al cliente a hablar primero — darle el control narrativo', tag: 'rapport' },
    ],
  },
  {
    id: 'discovery',
    index: '03',
    icon: Crosshair,
    title: 'Discovery de Necesidades',
    sub: 'el corazón del meeting · escuchar 70%, hablar 30%',
    color: 'lime',
    full: true,
    insight: 'Las agencias que más cierran no venden en el primer contacto — construyen comprensión. La propuesta es consecuencia del discovery, no el evento principal.',
    items: [
      { id: 'd1', text: '¿Qué problema quieren resolver? Escuchar sin interrumpir — dejar que definan el dolor con sus propias palabras', tag: 'pain' },
      { id: 'd2', text: '¿Cómo lo resuelven hoy? Proceso actual, herramientas que usan, cuánto tiempo y dinero les cuesta' },
      { id: 'd3', text: '¿Cuál es el resultado ideal? Que lo describan antes de proponer cualquier solución', tag: 'vision' },
      { id: 'd4', text: '¿Quiénes son los usuarios finales? Perfil, contexto de uso, nivel técnico, dispositivos' },
      { id: 'd5', text: '¿Hay integraciones necesarias? Sistemas existentes, APIs externas, herramientas de terceros', tag: 'técnico' },
      { id: 'd6', text: '¿Qué volumen de uso esperan? Usuarios concurrentes, transacciones, carga de datos' },
      { id: 'd7', text: '¿Han tenido proyectos similares antes? Qué funcionó, qué falló, con quién trabajaron', tag: 'historia' },
      { id: 'd8', text: '¿Qué tan importante es la propiedad intelectual? Código, diseño, datos — aclarar ownership' },
      { id: 'd9', text: '¿Tienen planes de escalar? Nuevos mercados, más usuarios, más funcionalidades', tag: 'escala' },
    ],
  },
  {
    id: 'scope',
    index: '04',
    icon: Gear,
    title: 'Alcance Técnico Preliminar',
    sub: 'entender sin comprometerse aún',
    color: 'neutral',
    items: [
      { id: 's1', text: 'Plataforma objetivo: web, móvil, ambas — confirmar plataformas prioritarias y accesibilidad' },
      { id: 's2', text: 'Roles y permisos: ¿cuántos tipos de usuario? ¿acceso diferenciado por perfil?', tag: 'UX' },
      { id: 's3', text: 'Preferencias de stack: ¿restricciones tecnológicas? ¿equipo interno que deba mantener el sistema?' },
      { id: 's4', text: 'Infraestructura: ¿nube propia o lo contratan como servicio gestionado?', tag: 'infra' },
      { id: 's5', text: 'Output esperado: ¿el sistema genera reportes, exportaciones, documentos? Entender el dato de salida' },
    ],
  },
  {
    id: 'timeline',
    index: '05',
    icon: CalendarDots,
    title: 'Tiempo, Presupuesto & Metodología',
    sub: 'alinear expectativas reales',
    color: 'neutral',
    items: [
      { id: 't1', text: '¿Cuándo necesitan el primer resultado? Proponer MVP rápido para validar antes de comprometer más inversión', tag: 'timeline' },
      { id: 't2', text: '¿Tienen un rango de inversión en mente? No imponer número — si no quieren decirlo, proponer 3 tiers' },
      { id: 't3', text: 'Presentar enfoque ágil: fases con entregables concretos y ROI visible en cada sprint', tag: 'metodología' },
      { id: 't4', text: '¿Quién toma decisiones? Identificar al sponsor, usuario final y aprobador de presupuesto' },
      { id: 't5', text: '¿Evalúan a otros proveedores? Entender el contexto competitivo para diferenciarse', tag: 'contexto' },
    ],
  },
  {
    id: 'close',
    index: '06',
    icon: RocketLaunch,
    title: 'Cierre & Próximos Pasos',
    sub: 'nunca salir sin un next step concreto y acordado',
    color: 'lime',
    full: true,
    insight: 'El cliente que siente que lo entienden, compra. El cliente que siente que le venden, se va.',
    items: [
      { id: 'c1', text: 'Resumir en voz alta lo escuchado — el cliente debe sentirse comprendido antes de cualquier propuesta', tag: 'mirror' },
      { id: 'c2', text: 'Perspectiva técnica de alto nivel (no propuesta): cómo lo resolverías en grandes rasgos, sin revelar precio' },
      { id: 'c3', text: '¿Hay algo más que deba saber para que la propuesta sea perfecta para ustedes?', tag: 'golden Q' },
      { id: 'c4', text: 'Acordar fecha de entrega de propuesta — máximo 5 días hábiles' },
      { id: 'c5', text: 'Enviar email de seguimiento el mismo día con resumen de puntos clave y compromisos', tag: 'follow-up' },
      { id: 'c6', text: 'Documentar internamente: notas del meeting, dolores identificados, base para construir la propuesta' },
    ],
  },
]

// ─── TYPES ────────────────────────────────────────────────────────────────────

type CheckedState = Record<string, boolean>

interface TagProps {
  label: string
}

interface CheckItemProps {
  text: string
  tag?: string
  checked: boolean
  onToggle: () => void
}

interface PhaseItem {
  id: string
  text: string
  tag?: string
}

interface Phase {
  id: string
  index: string
  icon: React.ElementType
  title: string
  sub: string
  color: string
  items: PhaseItem[]
  full?: boolean
  insight?: string
}

interface PhaseCardProps {
  phase: Phase
  checked: CheckedState
  onToggle: (id: string) => void
}

interface ProgressRingProps {
  done: number
  total: number
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function Tag({ label }: TagProps) {
  return (
    <span className="tag">
      {label}
      <style jsx>{`
        .tag {
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 9px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 2px 8px;
          border-radius: 3px;
          white-space: nowrap;
          flex-shrink: 0;
          align-self: center;
          color: #a3e635;
          background: rgba(163, 230, 53, 0.06);
        }
      `}</style>
    </span>
  )
}

function CheckItem({ text, tag, checked, onToggle }: CheckItemProps) {
  return (
    <button
      onClick={onToggle}
      className={`item ${checked ? 'checked' : ''}`}
    >
      <span className="chk">
        {checked ? (
          <Check size={9} weight="bold" color="#0a0a0a" />
        ) : null}
      </span>
      <span className="text">{text}</span>
      {tag && <Tag label={tag} />}
      <style jsx>{`
        .item {
          width: 100%;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 9px 20px;
          background: transparent;
          border: none;
          cursor: pointer;
          text-align: left;
          transition: background 0.12s ease;
        }
        .item:hover {
          background: rgba(255, 255, 255, 0.025);
        }
        .chk {
          width: 16px;
          height: 16px;
          border: 1px solid #2a2a2a;
          border-radius: 3px;
          flex-shrink: 0;
          margin-top: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s ease;
          background: transparent;
        }
        .item.checked .chk {
          background: #a3e635;
          border-color: #a3e635;
        }
        .text {
          flex: 1;
          font-size: 13px;
          line-height: 1.55;
          color: ${checked ? '#3a3a3a' : '#9a9a9a'};
          text-decoration: ${checked ? 'line-through' : 'none'};
          text-decoration-color: #2a2a2a;
          transition: color 0.15s ease;
        }
        .item:hover .text {
          color: ${checked ? '#3a3a3a' : '#c0c0c0'};
        }
      `}</style>
    </button>
  )
}

function PhaseCard({ phase, checked, onToggle }: PhaseCardProps) {
  const Icon = phase.icon
  const done = phase.items.filter(i => checked[i.id]).length
  const total = phase.items.length
  const pct = total ? (done / total) * 100 : 0
  const isLime = phase.color === 'lime'

  return (
    <div className={`card ${phase.full ? 'full' : ''}`}>
      <div className="head">
        <span className="idx">{phase.index}</span>
        <span className={`icon-wrap ${isLime ? 'icon-lime' : 'icon-neutral'}`}>
          <Icon size={16} weight="regular" />
        </span>
        <div className="titles">
          <div className="title">{phase.title}</div>
          <div className="sub">{phase.sub}</div>
        </div>
        <span className="prog">
          <span className={done > 0 ? 'done' : 'zero'}>{done}</span>
          <span className="tot">/{total}</span>
        </span>
      </div>

      <div className="bar">
        <div className="bar-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="items">
        {phase.items.map(item => (
          <CheckItem
            key={item.id}
            text={item.text}
            tag={item.tag}
            checked={!!checked[item.id]}
            onToggle={() => onToggle(item.id)}
          />
        ))}
      </div>

      {phase.insight && (
        <div className="insight">
          <span className="insight-line" />
          <p>{phase.insight}</p>
        </div>
      )}

      <style jsx>{`
        .card {
          background: #0f0f0f;
          border: 1px solid #1a1a1a;
          border-radius: 6px;
          overflow: hidden;
          transition: border-color 0.2s ease;
        }
        .card:hover {
          border-color: #242424;
        }
        .full {
          grid-column: 1 / -1;
        }
        .head {
          padding: 16px 20px 14px;
          display: flex;
          align-items: center;
          gap: 10px;
          border-bottom: 1px solid #161616;
        }
        .idx {
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 10px;
          color: #2e2e2e;
          min-width: 20px;
          letter-spacing: 0.05em;
        }
        .icon-wrap {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .icon-lime {
          background: rgba(163, 230, 53, 0.08);
          color: #a3e635;
        }
        .icon-neutral {
          background: rgba(255, 255, 255, 0.04);
          color: #4a4a4a;
        }
        .titles {
          flex: 1;
        }
        .title {
          font-size: 13.5px;
          font-weight: 500;
          color: #d0d0d0;
          letter-spacing: -0.01em;
        }
        .sub {
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 10px;
          color: #3a3a3a;
          margin-top: 2px;
          letter-spacing: 0.04em;
        }
        .prog {
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 11px;
          white-space: nowrap;
        }
        .done {
          color: #a3e635;
        }
        .zero {
          color: #3a3a3a;
        }
        .tot {
          color: #2a2a2a;
        }
        .bar {
          height: 1px;
          background: #161616;
        }
        .bar-fill {
          height: 100%;
          background: ${isLime ? '#a3e635' : '#2a2a2a'};
          transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .items {
          padding: 4px 0;
        }
        .insight {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin: 4px 20px 14px;
          padding: 10px 14px;
          background: rgba(163, 230, 53, 0.03);
          border: 1px solid rgba(163, 230, 53, 0.08);
          border-radius: 4px;
        }
        .insight-line {
          display: block;
          width: 2px;
          min-width: 2px;
          height: 100%;
          min-height: 32px;
          background: rgba(163, 230, 53, 0.3);
          border-radius: 2px;
          align-self: stretch;
        }
        .insight p {
          font-size: 12px;
          color: #4a4a4a;
          line-height: 1.6;
          font-style: italic;
        }
      `}</style>
    </div>
  )
}

function ProgressRing({ done, total }: ProgressRingProps) {
  const r = 28
  const circ = 2 * Math.PI * r
  const offset = total ? circ - (done / total) * circ : circ
  const pct = total ? Math.round((done / total) * 100) : 0

  return (
    <div className="wrap">
      <div className="ring">
        <svg width="72" height="72" viewBox="0 0 72 72" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="36" cy="36" r={r} fill="none" stroke="#1a1a1a" strokeWidth="2" />
          <circle
            cx="36" cy="36" r={r}
            fill="none"
            stroke="#a3e635"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 0.5s cubic-bezier(0.4,0,0.2,1)' }}
          />
        </svg>
        <div className="inner">
          <span className="pct">{pct}<span className="sym">%</span></span>
        </div>
      </div>
      <span className="label">{done}/{total} completado</span>

      <style jsx>{`
        .wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }
        .ring {
          position: relative;
          width: 72px;
          height: 72px;
          border-radius: 50%;
        }
        .inner {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .pct {
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 16px;
          font-weight: 500;
          color: #a3e635;
          line-height: 1;
        }
        .sym {
          font-size: 10px;
          opacity: 0.6;
        }
        .label {
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 9px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #2e2e2e;
        }
      `}</style>
    </div>
  )
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

export default function PitchChecklist() {
  const [checked, setChecked] = useState<CheckedState>({})

  const allItems = PHASES.flatMap(p => p.items)
  const totalDone = allItems.filter(i => checked[i.id]).length
  const totalAll = allItems.length

  const toggle = (id: string) => {
    setChecked(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const reset = () => setChecked({})

  return (
    <div className="root">
      {/* ── HEADER ── */}
      <header className="header">
        <div className="header-left">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span className="eyebrow-text">RMS Devlabs · Discovery Framework</span>
          </div>
          <h1 className="heading">
            Pitch Checklist
            <span className="heading-sub">Primer Contacto</span>
          </h1>
          <p className="meta">Proyectos digitales · web · plataformas · software</p>
        </div>
        <div className="header-right">
          <ProgressRing done={totalDone} total={totalAll} />
        </div>
      </header>

      {/* ── GRID ── */}
      <main className="grid">
        {PHASES.map(phase => (
          <PhaseCard
            key={phase.id}
            phase={phase}
            checked={checked}
            onToggle={toggle}
          />
        ))}
      </main>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <button className="reset-btn" onClick={reset}>
          <ArrowCounterClockwise size={12} weight="regular" />
          reiniciar checklist
        </button>
      </footer>

      <style jsx>{`
        .root {
          min-height: 100vh;
          background: #0a0a0a;
          color: #d0d0d0;
          font-family: 'Geist', 'Geist Sans', system-ui, sans-serif;
          padding: 0 40px 80px;
          max-width: 1140px;
          margin: 0 auto;
        }

        /* Header */
        .header {
          padding: 52px 0 36px;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          border-bottom: 1px solid #141414;
          gap: 32px;
          flex-wrap: wrap;
        }
        .eyebrow {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 14px;
        }
        .eyebrow-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #a3e635;
          box-shadow: 0 0 8px rgba(163, 230, 53, 0.5);
          animation: pulse 2.5s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 8px rgba(163, 230, 53, 0.5); }
          50% { opacity: 0.5; box-shadow: 0 0 3px rgba(163, 230, 53, 0.2); }
        }
        .eyebrow-text {
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #3a3a3a;
        }
        .heading {
          font-size: 36px;
          font-weight: 300;
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: #e8e8e8;
          display: flex;
          flex-direction: column;
        }
        .heading-sub {
          color: #a3e635;
          font-weight: 400;
        }
        .meta {
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 10px;
          color: #2a2a2a;
          margin-top: 10px;
          letter-spacing: 0.08em;
        }
        .header-right {
          padding-bottom: 4px;
        }

        /* Grid */
        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 24px;
        }
        :global(.full) {
          grid-column: 1 / -1 !important;
        }

        /* Footer */
        .footer {
          display: flex;
          justify-content: center;
          padding-top: 32px;
        }
        .reset-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #2e2e2e;
          background: transparent;
          border: 1px solid #1a1a1a;
          padding: 8px 18px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .reset-btn:hover {
          color: #6a6a6a;
          border-color: #2a2a2a;
        }

        @media (max-width: 768px) {
          .root { padding: 0 16px 60px; }
          .grid { grid-template-columns: 1fr; }
          .heading { font-size: 28px; }
          :global(.full) { grid-column: 1 !important; }
        }
      `}</style>
    </div>
  )
}