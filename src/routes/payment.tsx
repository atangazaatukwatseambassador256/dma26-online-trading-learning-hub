import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/payment')({ component: PaymentPage })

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

function PaymentPage() {
  const [registration, setRegistration] = useState<{fullName:string;username:string;email:string;phone:string}|null>(null)
  const [jobId, setJobId] = useState('graphic-design')
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setJobId(params.get('job') || 'graphic-design')
    try {
      const saved = sessionStorage.getItem('dma26-registration')
      if (saved) setRegistration(JSON.parse(saved))
    } catch { /* keep registration unavailable message */ }
  }, [])
  const job = opportunities.find(item => item.id === jobId) ?? opportunities[4]
  return <main style={{minHeight:'100vh',background:'#071321',color:'#e8eef8',fontFamily:'inherit',padding:'32px 16px'}}>
    <div style={{maxWidth:650,margin:'0 auto'}}>
      <a href={`/register?job=${job.id}` } style={{color:'#e8c77e',textDecoration:'none'}}>← Back to registration</a>
      <section style={{marginTop:22,padding:28,borderRadius:20,border:'1px solid #34465a',background:'#0d1d2d'}}>
        <p style={{color:'#e8c77e',fontWeight:800,letterSpacing:2,fontSize:11}}>DMA 26 · REGISTRATION PAYMENT</p>
        <h1 style={{fontSize:32,margin:'8px 0'}}>Your selected opportunity</h1>
        <h2 style={{color:'#e8c77e'}}>{job.title}</h2>
        <p style={{fontSize:34,fontWeight:900,margin:'18px 0'}}>UGX {job.fee.toLocaleString('en-US')}</p>
        <p style={{color:'#b8c7d8',lineHeight:1.8}}>This programme registration fee covers registration, learning, practical experience and Direct Job Provision for the selected opportunity.</p>
        {registration ? <div style={{background:'#102438',padding:16,borderRadius:12,lineHeight:1.9,fontSize:13}}><b>Registration details</b><br/>Name: {registration.fullName}<br/>Username: {registration.username}<br/>Email: {registration.email}<br/>Phone: {registration.phone}</div> : <p style={{color:'#ffcf8b'}}>Registration details are not available in this browser session. Please return to registration and submit the form again.</p>}
        <div style={{marginTop:20,padding:16,border:'1px solid #725f39',borderRadius:12,color:'#f2d99d',lineHeight:1.7}}>Payment methods and account details will be added in the next setup stage. Do not send money to an unofficial number or account.</div>
        <p style={{fontSize:11,color:'#8195aa',marginTop:18}}>Direct job provision is subject to the specific role, employer terms and successful completion of the programme requirements. The job details and conditions should be provided before payment.</p>
      </section>
    </div>
  </main>
}
