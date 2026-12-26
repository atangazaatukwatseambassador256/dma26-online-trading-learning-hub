import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState, type CSSProperties } from 'react'
import { BookOpen, BriefcaseBusiness, ArrowRight, Sparkles } from 'lucide-react'

export const Route = createFileRoute('/client-home')({ component: ClientHome })

function ClientHome() {
  const [clientName, setClientName] = useState('Worldwide Opportunities Member')
  const [jobTitle, setJobTitle] = useState('Your selected opportunity')
  const [jobId, setJobId] = useState('')

  useEffect(() => {
    try {
      const registration = sessionStorage.getItem('dma26-registration')
      if (registration) {
        const details = JSON.parse(registration)
        if (details.fullName) setClientName(details.fullName)
        if (details.jobId) setJobId(details.jobId)
      }
      const payment = sessionStorage.getItem('dma26-payment-submission')
      if (payment) {
        const details = JSON.parse(payment)
        if (details.jobTitle) setJobTitle(details.jobTitle)
        if (details.jobId) setJobId(details.jobId)
      }
    } catch {
      // Show the standard member welcome if this browser has no saved details.
    }
  }, [])

  return (
    <main style={{ minHeight: '100vh', background: '#071321', color: '#eef4fb', padding: '28px 16px', fontFamily: 'inherit' }}>
      <div style={{ maxWidth: 1050, margin: '0 auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 46 }}>
          <a href="/" style={{ color: '#f0d18d', textDecoration: 'none', fontWeight: 900, letterSpacing: 1 }} >WORLDWIDE OPPORTUNITIES</a>
          <a href="/account?mode=login" style={{ color: '#cbd5e1', textDecoration: 'none' }}>My account</a>
        </header>

        <section style={{ padding: '32px 0 24px' }}>
          <span style={{ color: '#e8c77e', fontWeight: 900, letterSpacing: 2, fontSize: 12 }}>YOUR WORLDWIDE OPPORTUNITIES HOME</span>
          <h1 style={{ fontSize: 'clamp(30px, 5vw, 48px)', margin: '12px 0 8px', lineHeight: 1.12 }}>Welcome, {clientName}</h1>
          <p style={{ color: '#b8c7d8', fontSize: 17, lineHeight: 1.7, margin: 0 }}>Your selected opportunity: <strong style={{ color: '#f4d99c' }}>{jobTitle}</strong></p>
          <p style={{ color: '#9fb0c3', lineHeight: 1.7, maxWidth: 700 }}>Choose how you want to continue. You can prepare with the learning materials first or go to your selected opportunity.</p>
        </section>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 22, marginTop: 24 }}>
          <a href="/account" style={cardStyle}>
            <span style={iconStyle}><BookOpen size={30} /></span>
            <span style={{ color: '#e8c77e', fontSize: 12, fontWeight: 900, letterSpacing: 1 }}>OPTION 01</span>
            <strong style={{ fontSize: 'clamp(24px, 3vw, 32px)', lineHeight: 1.15 }}>Learn Before Work</strong>
            <span style={{ color: '#c1cedc', lineHeight: 1.7 }}>Open your learning space, study the available materials and build your skills before beginning work.</span>
            <span style={actionStyle}>GO TO LEARNING <ArrowRight size={18} /></span>
          </a>

          <a href={jobId ? '/jobs?selected=' + encodeURIComponent(jobId) : '/jobs'} style={{ ...cardStyle, borderColor: 'rgba(52,211,153,.48)', background: 'linear-gradient(145deg, #10372f, #0d2630 78%)' }}>
            <span style={{ ...iconStyle, color: '#6ee7b7', background: 'rgba(52,211,153,.12)' }}><BriefcaseBusiness size={30} /></span>
            <span style={{ color: '#6ee7b7', fontSize: 12, fontWeight: 900, letterSpacing: 1 }}>OPTION 02</span>
            <strong style={{ fontSize: 'clamp(24px, 3vw, 32px)', lineHeight: 1.15 }}>Start Working Now</strong>
            <span style={{ color: '#c1cedc', lineHeight: 1.7 }}>Continue to your selected opportunity and view its work information and next steps.</span>
            <span style={{ ...actionStyle, color: '#6ee7b7' }}>GO TO YOUR OPPORTUNITY <ArrowRight size={18} /></span>
          </a>
        </section>

        <p style={{ marginTop: 28, color: '#7f94aa', fontSize: 12, lineHeight: 1.7 }}><Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />Your learning and work access should be enabled only after Worldwide Opportunities has verified your payment.</p>
      </div>
    </main>
  )
}

const cardStyle: CSSProperties = {
  minHeight: 310,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 16,
  padding: 28,
  border: '1px solid rgba(232,199,126,.35)',
  borderRadius: 22,
  background: 'linear-gradient(145deg, #14283b, #0d1d2d 78%)',
  color: '#f8fafc',
  textDecoration: 'none',
  boxShadow: '0 20px 50px rgba(0,0,0,.2)',
}
const iconStyle: CSSProperties = { width: 62, height: 62, display: 'grid', placeItems: 'center', borderRadius: 16, color: '#f0d18d', background: 'rgba(232,199,126,.12)' }
const actionStyle: CSSProperties = { marginTop: 'auto', display: 'inline-flex', alignItems: 'center', gap: 10, color: '#f0d18d', fontWeight: 900, fontSize: 12, letterSpacing: 1 }
