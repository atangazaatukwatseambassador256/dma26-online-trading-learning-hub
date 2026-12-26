import { ArrowUpRight, ChartNoAxesCombined, Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Brand({ footer = false }: { footer?: boolean }) {
  return <a href="/" className={`dma-brand${footer ? ' dma-brand-footer' : ''}`} aria-label="Worldwide Opportunities home">
    <span className="dma-brand-icon"><ChartNoAxesCombined size={23} strokeWidth={2.3} /></span>
    <span className="dma-wordmark"><strong>WORLDWIDE OPPORTUNITIES</strong><small>ONLINE WORK · LEARNING · EARNING</small></span>
  </a>
}

export function SiteHeader({ current = 'home', member = false }: { current?: 'home' | 'account' | 'manage'; member?: boolean }) {
  const [open, setOpen] = useState(false)
  return <header className="dma-header">
    <div className="dma-container dma-header-inner">
      <Brand />
      <nav className={`dma-nav${open ? ' is-open' : ''}`} id="site-navigation" aria-label="Main navigation">
        <a className={current === 'home' ? 'is-current' : ''} href="/" onClick={() => setOpen(false)}>Home</a>
        <a href="/#how-it-works" onClick={() => setOpen(false)}>How it works</a>
        <a href="/#passes" onClick={() => setOpen(false)}>Study passes</a>
        <a href="/#faq" onClick={() => setOpen(false)}>FAQ</a>
        <div className="dma-mobile-actions">
          <a href={member ? '/account' : '/account?mode=login'}>{member ? 'My library' : 'Log in'}</a>
          {!member && <a className="dma-button dma-primary" href="/account?mode=register">Get started <ArrowUpRight size={16} /></a>}
        </div>
      </nav>
      <div className="dma-header-actions">
        <a className="dma-login" href={member ? '/account' : '/account?mode=login'}>{member ? 'My library' : 'Log in'}</a>
        {!member && <a className="dma-button dma-primary" href="/account?mode=register">Get started <ArrowUpRight size={16} /></a>}
      </div>
      <button className="dma-menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <Menu size={24} />}</button>
    </div>
  </header>
}

export function SiteFooter() {
  return <footer className="dma-footer">
    <div className="dma-container">
      <div className="dma-footer-row">
        <div><Brand footer /><p>Online work opportunities, practical learning and earning pathways for curious learners.</p></div>
        <nav aria-label="Footer navigation"><a href="/#how-it-works">How it works</a><a href="/#passes">Study passes</a><a href="/account">My library</a><a href="/#faq">FAQ</a></nav>
      </div>
      <div className="dma-footer-bottom"><span>© {new Date().getFullYear()} Worldwide Opportunities</span><span>For education only. Not financial advice.</span></div>
    </div>
  </footer>
}
