import React from 'react'

export function Logo({ light = false }) {
  return (
    <button className={`logo ${light ? 'logo-light' : ''}`} onClick={() => (window.location.hash = '#/')} aria-label="TalentBridge AI Home">
      <span className="logo-mark"><span></span></span>
      <span className="logo-text">TalentBridge <b>AI</b></span>
    </button>
  )
}

export function Pill({ children, tone = 'teal' }) {
  return <span className={`pill pill-${tone}`}>{children}</span>
}

export function Progress({ value, label, compact = false }) {
  return (
    <div className={`progress-block ${compact ? 'compact' : ''}`}>
      {label && <div className="progress-label"><span>{label}</span><strong>{value}%</strong></div>}
      <div className="progress-track"><span style={{ width: `${value}%` }} /></div>
    </div>
  )
}

export function ScoreRing({ value, label = 'Employability Score', size = 136 }) {
  const deg = Math.round((value / 100) * 360)
  return (
    <div className="score-ring-wrap">
      <div className="score-ring" style={{ '--score': `${deg}deg`, width: size, height: size }}>
        <div><strong>{value}</strong><span>/100</span></div>
      </div>
      <p>{label}</p>
    </div>
  )
}

export function StatCard({ label, value, help, tone = 'teal' }) {
  return (
    <div className={`stat-card stat-${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      {help && <small>{help}</small>}
    </div>
  )
}

export function PageHeader({ eyebrow, title, subtitle, actions }) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <div className="eyebrow small"><span></span>{eyebrow}</div>}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  )
}

export function EmptyState({ title, text, button }) {
  return <div className="empty-state"><div className="empty-icon">✦</div><h3>{title}</h3><p>{text}</p>{button}</div>
}
