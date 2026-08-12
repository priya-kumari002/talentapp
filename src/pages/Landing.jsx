import React from 'react'
import { Logo } from '../components/UI'

const features = [
  ['AI Resume Builder', 'Create ATS-ready resumes and improve every section with guided AI suggestions.', 'resume', '01'],
  ['ATS & Resume Score', 'Understand keyword match, skills fit, formatting quality and improvement priorities.', 'resume-score', '02'],
  ['Career DNA', 'Discover roles aligned to your skills, strengths, interests and employability profile.', 'skill-gap', '03'],
  ['Skill Gap Analysis', 'Compare your current profile with your target role and generate a practical roadmap.', 'skill-gap', '04'],
  ['AI Mock Interview', 'Practice realistic interview questions and receive structured performance feedback.', 'interview', '05'],
  ['Intelligent Job Matching', 'Discover opportunities based on your complete employability profile—not keywords alone.', 'jobs', '06']
]

const Progress = ({label, value, tone}) => (
  <div className="snapshot-progress">
    <div className="snapshot-progress-head"><span>{label}</span><b>{value}%</b></div>
    <div className="snapshot-track"><i className={tone} style={{width:`${value}%`}} /></div>
  </div>
)

export default function Landing() {
  return <div className="public-site">
    <header className="public-header public-header-light">
      <Logo />
      <nav className="career-nav">
        <a href="#features">Career Tools <span>⌄</span></a>
        <a href="#/resume">Resume Tools <span>⌄</span></a>
        <a href="#/interview">Interview Prep</a>
        <a href="#/jobs">Jobs</a>
        <a href="#employers">For Employers</a>
      </nav>
      <div className="header-actions career-header-actions">
        <a className="employer-login-link" href="#/employer">Employer Login</a>
        <a className="btn candidate-login-btn" href="#/login">Candidate Login</a>
      </div>
    </header>

    <section className="career-hero">
      <div className="career-hero-glow glow-green"></div>
      <div className="career-hero-glow glow-orange"></div>
      <div className="career-hero-glow glow-blue"></div>

      <div className="career-hero-inner">
        <div className="career-hero-copy">
          <div className="career-kicker"><span></span> INDIA'S AI-POWERED EMPLOYABILITY PLATFORM</div>
          <h1>Become job-ready.<br/><em>Get discovered.</em></h1>
          <p>Build your digital employability profile, improve your resume, identify skill gaps, practice interviews and discover better opportunities—all in one AI-powered career platform.</p>

          <div className="career-action-bar">
            <div className="career-action-field">
              <span className="field-icon">✦</span>
              <div><small>I want to improve</small><strong>My career profile</strong></div>
              <span className="field-arrow">⌄</span>
            </div>
            <div className="career-action-field">
              <span className="field-icon orange">◎</span>
              <div><small>Target role</small><strong>Choose your role</strong></div>
              <span className="field-arrow">⌄</span>
            </div>
            <div className="career-action-field compact">
              <span className="field-icon blue">◈</span>
              <div><small>Experience</small><strong>0–3 years</strong></div>
              <span className="field-arrow">⌄</span>
            </div>
            <a className="career-action-button" href="#/signup">Start with AI</a>
          </div>

          <div className="career-hero-links">
            <span>Start free with:</span>
            <a href="#/resume">Resume Builder</a>
            <a href="#/skill-gap">Skill Gap</a>
            <a href="#/interview">Mock Interview</a>
            <a href="#/jobs">Smart Jobs</a>
          </div>

          <div className="career-proof-row">
            <div><b>360°</b><span>Employability profile</span></div>
            <i></i>
            <div><b>AI</b><span>Personalized guidance</span></div>
            <i></i>
            <div><b>Free</b><span>Candidate improvement tools</span></div>
          </div>
        </div>

        <div className="career-hero-visual">
          <div className="candidate-orbit orbit-a"></div>
          <div className="candidate-orbit orbit-b"></div>

          <div className="career-person-card">
            <div className="person-badge">PROFILE 360°</div>
            <svg className="career-person-svg" viewBox="0 0 360 430" aria-label="TalentBridge candidate illustration" role="img">
              <defs>
                <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0f8d78"/><stop offset="1" stopColor="#176bc3"/></linearGradient>
                <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2c4a4"/><stop offset="1" stopColor="#d89e79"/></linearGradient>
              </defs>
              <circle cx="180" cy="120" r="68" fill="url(#skin)"/>
              <path d="M115 110c4-62 42-85 78-81 47 5 67 38 58 94-18-24-39-36-68-36-28 0-49 8-68 23z" fill="#142a31"/>
              <path d="M145 182h70l12 49h-94z" fill="url(#skin)"/>
              <path d="M72 430c2-114 51-192 108-192 62 0 107 75 108 192z" fill="url(#shirt)"/>
              <path d="M137 237l43 55 43-55" fill="#fff" opacity=".95"/>
              <path d="M157 291l23 33 23-33 11 139h-69z" fill="#f3f7f7" opacity=".92"/>
              <circle cx="155" cy="121" r="5" fill="#253239"/><circle cx="205" cy="121" r="5" fill="#253239"/>
              <path d="M157 156c14 12 33 12 47 0" fill="none" stroke="#7e4d3a" strokeWidth="4" strokeLinecap="round"/>
            </svg>
            <div className="career-person-caption"><strong>Job-ready candidate</strong><span>Profile • Skills • Resume • Interview</span></div>
          </div>

          <div className="employability-snapshot">
            <div className="snapshot-title-row">
              <div><span>YOUR</span><h3>Employability Snapshot</h3></div>
              <div className="live-dot"><i></i> LIVE</div>
            </div>

            <div className="snapshot-score-grid">
              <div className="snapshot-score-card green"><span>Employability</span><strong>78%</strong><small>+6 this month</small></div>
              <div className="snapshot-score-card blue"><span>Resume Score</span><strong>84%</strong><small>ATS-ready</small></div>
            </div>

            <Progress label="Skill readiness" value={68} tone="orange" />
            <Progress label="Interview readiness" value={74} tone="blue" />

            <div className="snapshot-next">
              <div className="snapshot-next-icon">↗</div>
              <div><small>NEXT BEST ACTION</small><strong>Improve cloud & deployment skills</strong></div>
              <a href="#/skill-gap">View</a>
            </div>
          </div>

          <a className="floating-ai-card resume-float" href="#/resume">
            <span>▤</span><div><small>Resume AI</small><strong>3 suggestions ready</strong></div>
          </a>
          <a className="floating-ai-card interview-float" href="#/interview">
            <span>◉</span><div><small>Mock Interview</small><strong>Practice now</strong></div>
          </a>
        </div>
      </div>
    </section>

    <section className="trust-strip"><span>Built around people, not just jobs.</span><b>Resume AI</b><b>Skill Intelligence</b><b>Interview AI</b><b>Career Guidance</b><b>Job Matching</b></section>

    <section className="section" id="features">
      <div className="section-title"><div className="eyebrow small"><span></span> EVERYTHING YOU NEED</div><h2>Your complete career-growth toolkit.</h2><p>One employability profile powers every experience across TalentBridge AI.</p></div>
      <div className="feature-grid">{features.map(([title, desc, route, num]) => <a className="feature-card" href={`#/${route}`} key={title}><span className="feature-num">{num}</span><h3>{title}</h3><p>{desc}</p><span className="learn-link">Explore tool →</span></a>)}</div>
    </section>

    <section className="split-section" id="how">
      <div className="split-copy"><div className="eyebrow small"><span></span> ONE PROFILE. CONTINUOUS IMPROVEMENT.</div><h2>From first profile to job-ready candidate.</h2><p>Your TalentBridge profile evolves as you improve your resume, build skills, practice interviews and apply to jobs.</p><a href="#/signup" className="btn btn-dark">Create Free Profile</a></div>
      <div className="journey-card">
        {['Create your profile','Build & score resume','Analyse skill gaps','Practice AI interviews','Discover matching jobs'].map((s,i)=><div className="journey-step" key={s}><span>{String(i+1).padStart(2,'0')}</span><div><strong>{s}</strong><small>{['Your digital employability profile','AI suggestions + ATS readiness','Target-role skill comparison','Questions, score and feedback','Apply with your strongest profile'][i]}</small></div></div>)}
      </div>
    </section>

    <section className="employer-band" id="employers"><div><div className="eyebrow"><span></span> FOR EMPLOYERS</div><h2>Discover job-ready talent with better signals.</h2><p>Use Talent Intelligence to find, compare and shortlist candidates using skills, resume quality, employability score and interview signals.</p><a className="btn btn-white" href="#/employer">View Employer Portal</a></div><div className="employer-metric"><strong>360°</strong><span>Candidate Intelligence</span><small>Skills + Resume + Interview + Employability</small></div></section>

    <footer><Logo light /><p>Empowering Talent. Enabling Employment.</p><div><a href="#/login">Candidate Login</a><a href="#/employer">Employer Portal</a><a href="#/admin">Admin</a></div><small>© 2026 TalentBridge AI. UI prototype.</small></footer>
  </div>
}
