import React, { useEffect, useState } from 'react'
import { Logo } from './UI'

const nav = [
  ['dashboard', 'Dashboard', '⌂'],
  ['profile', 'Profile 360°', '◉'],
  ['resume', 'Resume Builder', '▤'],
  ['skill-gap', 'Skill Gap', '◎'],
  ['interview', 'Mock Interview', '◫'],
  ['jobs', 'Jobs', '⌕'],
  ['applications', 'Applications', '✓']
]

export default function AppShell({ page, children }) {
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [page])
  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-brand"><Logo light /></div>
        <div className="sidebar-profile">
          <div className="avatar">PN</div>
          <div><strong>Priya Nayak</strong><span>Career Explorer</span></div>
        </div>
        <nav>
          {nav.map(([id, label, icon]) => (
            <a key={id} className={page === id ? 'active' : ''} href={`#/${id}`}><i>{icon}</i><span>{label}</span></a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <a href="#/">← Public website</a>
          <a href="#/login">Sign out</a>
        </div>
      </aside>
      <div className="app-main">
        <header className="app-topbar">
          <button className="menu-btn" onClick={() => setOpen(!open)}>☰</button>
          <div className="top-search">⌕ <input placeholder="Search jobs, skills or tools" /></div>
          <div className="top-actions"><button className="icon-btn">🔔</button><div className="avatar small">PN</div></div>
        </header>
        <main className="app-content">{children}</main>
      </div>
      {open && <button className="sidebar-overlay" onClick={() => setOpen(false)} aria-label="Close menu" />}
    </div>
  )
}
