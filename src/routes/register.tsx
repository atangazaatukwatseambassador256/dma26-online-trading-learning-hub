import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/register')({ component: RegisterPage })

const opportunities = [
  { id: 'social-media', title: 'Social Media Management', fee: 34500 },
  { id: 'video-editing', title: 'Short-form Video Editing', fee: 29500 },
  { id: 'website-creation', title: 'Website Creation', fee: 59500 },
  { id: 'virtual-assistant', title: 'Virtual Assistant', fee: 39500 },
  { id: 'graphic-design', title: 'Graphic Design', fee: 19500 },
  { id: 'customer-support', title: 'Online Customer Support', fee: 39500 },
  { id: 'affiliate', title: 'Affiliate Marketing', fee: 34500 },
  { id: 'digital-products', title: 'Digital Products', fee: 44500 },
  { id: 'tutoring', title: 'Online Tutoring', fee: 19500 },
  { id: 'cv-writing', title: 'CV and Resume Writing', fee: 22500 },
  { id: 'online-research', title: 'Online Research', fee: 24500 },
  { id: 'content-writing', title: 'Content Writing', fee: 29500 },
]

function RegisterPage() {
  const params = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search)
  const initialJob = opportunities.find((item) => item.id === params.get('job')) ?? opportunities[0]
  const [jobId, setJobId] = useState(initialJob.id)
  const [fullName, setFullName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

  function continueToPayment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const selected = opportunities.find((item) => item.id === jobId)!
    const details = { fullName: fullName.trim(), username: username.trim(), email: email.trim(), phone: phone.trim(), jobId }
    try {
      sessionStorage.setItem('dma26-registration', JSON.stringify(details))
      window.location.href = '/payment?job=' + encodeURIComponent(selected.id)
    } catch {
      setError('Your browser could not save the registration details. Please enable session storage and try again.')
    }
  }

  const field = 'width:100%;box-sizing:border-box;padding:14px 15px;border-radius:11px;border:1px solid #30465c;background:#0a1b2b;color:#f4f7fb;font:inherit;outline:none'
  return <main style={{minHeight:'100vh',background:'#071321',color:'#e8eef8',fontFamily:'inherit',padding:'32px 16px'}}>
    <div style={{maxWidth:620,margin:'0 auto'}}>
      <a href="/jobs" style={{color:'#e8c77e',textDecoration:'none'}}>← Back to jobs</a>
      <section style={{marginTop:22,padding:28,borderRadius:20,border:'1px solid #34465a',background:'#0d1d2d'}}>
        <p style={{color:'#e8c77e',fontWeight:800,letterSpacing:2,fontSize:11}}>DMA 26 REGISTRATION</p>
        <h1 style={{fontSize:32,margin:'8px 0'}}>Create your learner profile</h1>
        <p style={{color:'#aebed0',lineHeight:1.7}}>Enter your correct details and choose the opportunity you want to register for. Your selected job and its registration fee will appear on the next page.</p>
        <form onSubmit={continueToPayment} style={{display:'grid',gap:15,marginTop:24}}>
          <label style={{display:'grid',gap:7}}>Selected job<select required value={jobId} onChange={e=>setJobId(e.target.value)} style={field}>{opportunities.map(j=><option key={j.id} value={j.id}>{j.title} — UGX {j.fee.toLocaleString('en-US')}</option>)}</select></label>
          <label style={{display:'grid',gap:7}}>Real / full name<input required autoComplete="name" value={fullName} onChange={e=>setFullName(e.target.value)} style={field} placeholder="Enter your full name"/></label>
          <label style={{display:'grid',gap:7}}>Username<input required autoComplete="username" minLength={3} value={username} onChange={e=>setUsername(e.target.value)} style={field} placeholder="Choose a username"/></label>
          <label style={{display:'grid',gap:7}}>Email address for login<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} style={field} placeholder="you@example.com"/></label>
          <label style={{display:'grid',gap:7}}>Phone number<input required type="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)} style={field} placeholder="+256..."/></label>
          {error && <p role="alert" style={{color:'#ffaaaa'}}>{error}</p>}
          <button type="submit" style={{padding:15,border:0,borderRadius:11,background:'#e8c77e',color:'#172235',fontWeight:900,fontSize:15,cursor:'pointer'}}>Continue to payment →</button>
        </form>
        <p style={{fontSize:11,color:'#8195aa',lineHeight:1.6,marginTop:18}}>Your details are held temporarily in this browser session to carry them to the payment page. Do not use a shared or public device.</p>
      </section>
    </div>
  </main>
}
