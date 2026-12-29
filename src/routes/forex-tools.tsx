import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { ArrowLeft, Download, ExternalLink, ShieldCheck } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/site-shell'
import { hubApi, type Hub } from '@/lib/hub'

export const Route = createFileRoute('/forex-tools')({ component: ForexTools })

const apps = [
  {
    name: 'MetaTrader 5 (MT5)',
    role: 'Trading platform',
    description: 'Connect to a broker trading account, view prices and manage orders. Practise with a demo account first.',
    android: 'https://play.google.com/store/apps/details?id=net.metaquotes.metatrader5',
    ios: 'https://apps.apple.com/us/app/metatrader-5/id413251709',
  },
  {
    name: 'TradingView',
    role: 'Charts and market analysis',
    description: 'Study currency charts, mark support and resistance, use indicators and practise with paper trading.',
    android: 'https://play.google.com/store/apps/details?id=com.tradingview.tradingviewapp',
    ios: 'https://apps.apple.com/us/app/tradingview-track-all-markets/id1205990992',
  },
  {
    name: 'Exness Trade',
    role: 'Broker app example',
    description: 'An example broker app with account tools and demo trading. Check the legal entity and availability for your country.',
    android: 'https://play.google.com/store/apps/details?id=com.exness.android.pa',
    ios: 'https://apps.apple.com/us/search?term=Exness%20Trade',
    website: 'https://www.exness.com/',
  },
  {
    name: 'XM Trading App',
    role: 'Broker app example',
    description: 'Another broker app example. Read its terms, fees, withdrawal rules and regulator details before opening an account.',
    android: 'https://play.google.com/store/apps/details?id=com.xm.webapp',
    ios: 'https://apps.apple.com/us/search?term=XM%20Trading',
    website: 'https://www.xm.com/',
  },
]

function ForexTools() {
  const [hub, setHub] = useState<Hub | null>(null)
  const [loading, setLoading] = useState(true)
  const [problem, setProblem] = useState('')
  useEffect(() => {
    let mounted = true
    void hubApi<Hub>().then((data) => { if (mounted) setHub(data) })
      .catch((error) => { if (mounted) setProblem(error instanceof Error ? error.message : 'Please sign in to continue.') })
      .finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  const allowed = Boolean(hub?.profile.admin || hub?.forexAccess)
  return <>
    <SiteHeader current="account" member={Boolean(hub)} />
    <main className="dma-workspace"><div className="dma-container">
      <a className="dma-text-button" href="/account"><ArrowLeft size={16} /> Back to my library</a>
      <section className="dma-panel" style={{ marginTop: 18 }}>
        <span className="dma-eyebrow"><ShieldCheck size={15} /> FOREX STARTER TOOLS</span>
        <h1>Start Now</h1>
        {loading ? <p>Checking your course access…</p> : !allowed ? <><p>{problem || 'Your Forex course access is not active yet.'}</p><a className="dma-button dma-primary" href="/account?plan=forex-course&mode=login">Sign in and check payment</a></> : <>
          <p>Choose the apps you need. Download the charting and trading platforms, then choose a broker only after checking its legal availability and terms in your country.</p>
          <div className="dma-note-list">
            {apps.map((app) => <article key={app.name} className="dma-note-row" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 14, alignItems: 'center' }}>
              <span><small>{app.role}</small><strong>{app.name}</strong><span>{app.description}</span>{app.website && <a href={app.website} target="_blank" rel="noreferrer">Official website <ExternalLink size={13} /></a>}</span>
              <span style={{ display: 'grid', gap: 8 }}><a className="dma-button dma-primary" href={app.android} target="_blank" rel="noreferrer"><Download size={15} /> Google Play</a><a className="dma-button dma-outline" href={app.ios} target="_blank" rel="noreferrer"><Download size={15} /> App Store</a></span>
            </article>)}
          </div>
          <div className="dma-notice" style={{ marginTop: 20 }}>
            <strong>Before you trade:</strong> Install the apps, open a demo account and practise first. A broker account is separate from your Worldwide Opportunities account. Never share your passwords or one-time codes, and never deposit money you cannot afford to lose.
          </div>
        </>}
      </section>
    </div></main>
    <SiteFooter />
  </>
}
