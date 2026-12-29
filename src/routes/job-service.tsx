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
          {(() => {
            const parts = guide.body.split('; ').filter(Boolean)
            const toolsAt = parts.findIndex((part) => part.startsWith('Tools:'))
            const portfolioAt = parts.findIndex((part) => part.startsWith('Portfolio:'))
            const clientsAt = parts.findIndex((part) => part.startsWith('Find clients:'))
            const firstMeta = [toolsAt, portfolioAt, clientsAt].filter((n) => n >= 0).sort((x,y) => x-y)[0] ?? parts.length
            const steps = parts.slice(0, firstMeta)
            const tools = toolsAt >= 0 ? parts[toolsAt].replace(/^Tools:\s*/, '') : 'Use reliable tools appropriate to the role, and check the client’s preferred file formats and workflow.'
            const portfolio = portfolioAt >= 0 ? parts[portfolioAt].replace(/^Portfolio:\s*/, '') : 'Create three realistic sample projects, label them as practice work, and show the problem, your process and final result.'
            const clients = clientsAt >= 0 ? parts[clientsAt].replace(/^Find clients:\s*/, '') : 'Create a complete profile on reputable freelance marketplaces, search for relevant projects and contact suitable local businesses with a clear, tailored offer.'
            const qualityStart = Math.max(clientsAt, portfolioAt, toolsAt)
            const quality = qualityStart >= 0 ? parts.slice(qualityStart + 1).join('; ') : 'Follow the brief, confirm deadlines and revisions in writing, proofread or test your work, protect client information, and agree payment terms before starting.'
            return <div className="dma-reading-body">
              <h2>What the work involves</h2><p>{guide.title} involves providing a clear service to a client or employer, understanding their requirements and delivering the agreed result professionally.</p>
              <h2>Step-by-step instructions for doing it</h2>{steps.map((step, index) => <p key={index}><strong>Step {index+1}.</strong> {step}</p>)}
              <h2>Tools and apps needed</h2><p>{tools}</p>
              <h2>How to practise and build a portfolio</h2><p>{portfolio}</p>
              <h2>How to find clients or legitimate opportunities</h2><p>{clients}</p>
              <h2>How to deliver good-quality work and avoid common mistakes</h2><p>{quality || 'Follow the brief, check your work carefully, communicate early about delays, protect confidential information and never promise results you cannot control.'}</p>
            </div>
          })()}
          <div className="dma-notice"><strong>Important:</strong> This is training and practical guidance, not a promise of employment, clients or income. Verify employers and platforms independently. Never pay an unknown recruiter to secure a job, and agree duties, payment and delivery terms before doing client work.</div>
          <div className="dma-workspace-actions"><a href={'/job-opportunities?job='+encodeURIComponent(guide.id)} className="dma-button dma-primary"><ArrowRight size={16} /> Start Working Now</a><a href="/account" className="dma-button dma-outline"><ArrowLeft size={16} /> Back to my learning space</a></div>
        </> : <><h1>Access not available yet</h1><p>{problem || 'Register and complete payment for this opportunity to unlock its guide.'}</p><a href="/jobs" className="dma-button dma-primary">Choose an opportunity</a></>}
      </section>
    </div></main>
    <SiteFooter />
  </>
}
