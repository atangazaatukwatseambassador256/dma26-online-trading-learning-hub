import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/site-shell'
import { hubApi, HubError, type Hub } from '@/lib/hub'

export const Route = createFileRoute('/job-service')({ component: JobService })

type Guide = { id: string; title: string; fee: number; body: string }

function JobService() {
  const [hub, setHub] = useState<Hub | null>(null)
  const [guide, setGuide] = useState<Guide | null>(null)
  const [problem, setProblem] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let mounted = true
    const id = new URLSearchParams(window.location.search).get('job') || ''
    void (async () => {
      try {
        const data = await hubApi<Hub>()
        if (!mounted) return
        setHub(data)
        const result = await hubApi<Guide>('?jobGuide='+encodeURIComponent(id))
        if (mounted) setGuide(result)
      } catch (error) {
        if (mounted) setProblem(error instanceof HubError ? error.message : 'Please sign in and check your registration.')
      } finally { if (mounted) setLoading(false) }
    })()
    return () => { mounted = false }
  }, [])
  return <>
    <SiteHeader current="account" member={Boolean(hub)} />
    <main className="dma-workspace"><div className="dma-container">
      <a href="/account" className="dma-text-button"><ArrowLeft size={16} /> Back to my library</a>
      <section className="dma-panel" style={{ marginTop: 18 }}>
        <span className="dma-eyebrow"><ShieldCheck size={15} /> VERIFIED OPPORTUNITY ACCESS</span>
        {loading ? <p>Checking your registration and payment…</p> : guide ? <>
          <h1>{guide.title}</h1>
          <p>Follow this practical guide step by step. Your access is linked to the paid opportunity on your account.</p>
          <div className="dma-reading-body">{guide.body.split('; ').map((step, index) => <p key={index}><strong>Step {index+1}.</strong> {step}</p>)}</div>
          <div className="dma-notice"><strong>Important:</strong> This is training and practical guidance, not a promise of employment, clients or income. Check every employer, platform and contract independently. Agree payment, duties and delivery terms before doing client work.</div>
          <a href="/account" className="dma-button dma-primary"><ArrowRight size={16} /> Back to my learning space</a>
        </> : <><h1>Access not available yet</h1><p>{problem || 'Register and complete payment for this opportunity to unlock its guide.'}</p><a href="/jobs" className="dma-button dma-primary">Choose an opportunity</a></>}
      </section>
    </div></main>
    <SiteFooter />
  </>
}
