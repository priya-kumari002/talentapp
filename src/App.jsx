import React, { useEffect, useState } from 'react'
import Landing from './pages/Landing'
import { Login, Signup, OTP } from './pages/Auth'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Resume from './pages/Resume'
import ResumeScore from './pages/ResumeScore'
import SkillGap from './pages/SkillGap'
import Interview from './pages/Interview'
import InterviewReport from './pages/InterviewReport'
import { Jobs, JobDetail } from './pages/Jobs'
import Applications from './pages/Applications'
import { Employer, Admin } from './pages/Portals'

function route(){const raw=window.location.hash.replace(/^#\/?/,'');const [path,...rest]=raw.split('/');return {path:path||'home',rest}}

export default function App(){const [r,setR]=useState(route());useEffect(()=>{const h=()=>{setR(route());window.scrollTo(0,0)};window.addEventListener('hashchange',h);return()=>window.removeEventListener('hashchange',h)},[]);switch(r.path){case'login':return <Login/>;case'signup':return <Signup/>;case'otp':return <OTP/>;case'onboarding':return <Onboarding/>;case'dashboard':return <Dashboard/>;case'profile':return <Profile/>;case'resume':return <Resume/>;case'resume-score':return <ResumeScore/>;case'skill-gap':return <SkillGap/>;case'interview':return <Interview/>;case'interview-report':return <InterviewReport/>;case'jobs':return <Jobs/>;case'job':return <JobDetail id={r.rest[0]}/>;case'applications':return <Applications/>;case'employer':return <Employer/>;case'admin':return <Admin/>;default:return <Landing/>}}
