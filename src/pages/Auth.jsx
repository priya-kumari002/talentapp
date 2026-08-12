import React, { useState } from 'react'
import { Logo } from '../components/UI'

function AuthFrame({ title, subtitle, children, foot }) {
  return <div className="auth-page"><div className="auth-brand-panel"><Logo light/><div><div className="eyebrow"><span></span> TALENTBRIDGE AI</div><h1>Your career journey gets smarter from here.</h1><p>Build a stronger employability profile with AI-powered resume tools, skill intelligence, mock interviews and relevant opportunities.</p></div><div className="auth-benefits"><span>✓ Candidate 360° Profile</span><span>✓ AI Employability Score</span><span>✓ Personalized Guidance</span></div></div><div className="auth-form-panel"><div className="auth-card"><h2>{title}</h2><p>{subtitle}</p>{children}{foot}</div></div></div>
}

export function Login() {
  return <AuthFrame title="Welcome back" subtitle="Continue your TalentBridge journey." foot={<p className="auth-foot">New to TalentBridge? <a href="#/signup">Create an account</a></p>}>
    <label>Email address<input type="email" placeholder="you@example.com" /></label><label>Password<input type="password" placeholder="••••••••" /></label><div className="form-row"><label className="check"><input type="checkbox"/> Remember me</label><a href="#/otp">Forgot password?</a></div><a className="btn btn-dark full" href="#/dashboard">Login</a><div className="divider"><span>or continue with</span></div><button className="btn social full">G&nbsp;&nbsp; Continue with Google</button>
  </AuthFrame>
}

export function Signup() {
  return <AuthFrame title="Create your free profile" subtitle="Start building your digital employability profile." foot={<p className="auth-foot">Already have an account? <a href="#/login">Login</a></p>}>
    <div className="two-col"><label>First name<input placeholder="Priya"/></label><label>Last name<input placeholder="Nayak"/></label></div><label>Email address<input type="email" placeholder="you@example.com"/></label><label>Mobile number<input placeholder="+91 98765 43210"/></label><label>Password<input type="password" placeholder="Create a strong password"/></label><label className="check"><input type="checkbox"/> I agree to the Terms and Privacy Policy</label><a className="btn btn-dark full" href="#/otp">Create Account</a>
  </AuthFrame>
}

export function OTP() {
  const [code, setCode] = useState(['','','','','',''])
  const change=(i,v)=>{const n=[...code];n[i]=v.slice(-1);setCode(n)}
  return <AuthFrame title="Verify your account" subtitle="Enter the 6-digit OTP sent to your mobile and email." foot={<p className="auth-foot">Didn't receive the code? <a href="#/otp">Resend OTP</a></p>}>
    <div className="otp-row">{code.map((v,i)=><input key={i} value={v} maxLength="1" onChange={e=>change(i,e.target.value)} />)}</div><p className="muted centered">Code expires in <b>09:42</b></p><a className="btn btn-dark full" href="#/onboarding">Verify & Continue</a><a className="back-link" href="#/signup">← Change details</a>
  </AuthFrame>
}
