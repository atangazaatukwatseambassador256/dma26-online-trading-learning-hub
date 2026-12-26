import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, BriefcaseBusiness, Menu, X } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/')({ component: Home })

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="dma5-header">
    <div className="dma5-header-inner">
      <a href="/" className="dma5-brand"><span className="dma5-brand-mark"><BriefcaseBusiness size={31}/></span><span><strong>WORLDWIDE OPPORTUNITIES</strong><small>ONLINE WORK · LEARNING · EARNING</small></span></a>
      <button className="dma5-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'dma5-nav open' : 'dma5-nav'}>
        <a className="active" href="/">Home</a><a href="/jobs">Jobs &amp; Earnings</a><a className="dma5-login" href="/account?mode=login">Login</a><a className="dma5-start" href="/jobs">Get Started <ArrowRight size={16}/></a>
      </nav>
    </div>
  </header>
}

function Home() {
  return <div className="dma5-page">
    <Header/>
    <main>
      <section className="dma5-hero">
        <div className="dma5-hero-copy">
          <span className="dma5-welcome"><i/> WELCOME TO WORLDWIDE OPPORTUNITIES</span>
          <h1>Worldwide Opportunities.<br/><em>Online Work, Learning &amp; Income Opportunities.</em></h1>
          <p>Discover legitimate ways to earn online, explore practical jobs and digital services, compare example earning prices, and learn how to get started using your skills.</p>
          <div className="dma5-actions"><a className="dma5-primary" href="/jobs">Explore Jobs &amp; Earnings <ArrowRight size={19}/></a><a className="dma5-secondary" href="/jobs">See earning prices</a></div>
          <div className="dma5-trust"><span><BriefcaseBusiness/> Practical online jobs</span><span>Beginner-friendly options</span><span>Start with zero investment options</span></div>
        </div>
        <div className="dma5-hero-photo">
          <img src="/img/dma-trader-hero.jpg" alt="Promotional scene of a man with cash on a table beside a desktop computer"/>
          <div className="dma5-photo-caption"><b>LEARN SMART.</b><span>BUILD YOUR INCOME.</span></div>
          <div className="dma5-account-float"><small>ONLINE INCOME OPPORTUNITIES</small><strong>START WITH YOUR SKILLS</strong><span>Explore work options and example prices</span><div><i/> LEARN · WORK · EARN</div></div>
        </div>
      </section>

      <section className="dma5-jobs-entry">
        <div><span>FIND YOUR NEXT OPPORTUNITY</span><h2>Explore online jobs &amp; money-making opportunities</h2><p>Browse practical digital work, example earning prices, requirements, tools and simple steps to help you get started.</p></div>
        <a href="/jobs">Explore jobs &amp; prices <ArrowRight size={18}/></a>
      </section>
    </main>
    <style>{`\n.dma5-jobs-entry{max-width:1240px;margin:30px auto 72px;padding:30px 34px;border:1px solid rgba(37,211,157,.25);border-radius:22px;background:linear-gradient(115deg,rgba(8,30,48,.98),rgba(12,53,60,.94));display:flex;align-items:center;justify-content:space-between;gap:24px;color:#f8fafc;box-shadow:0 18px 55px rgba(2,8,23,.18)}
.dma5-jobs-entry span{color:#34d399;font-size:11px;font-weight:900;letter-spacing:.16em}.dma5-jobs-entry h2{margin:8px 0;font-size:clamp(22px,3vw,32px);font-weight:850}.dma5-jobs-entry p{margin:0;color:#cbd5e1;max-width:650px;line-height:1.7;font-size:14px}.dma5-jobs-entry>a{flex-shrink:0;display:inline-flex;align-items:center;gap:10px;padding:14px 20px;border-radius:12px;background:#34d399;color:#06251d;font-weight:900;text-decoration:none}
@media(max-width:700px){.dma5-jobs-entry{margin:20px 16px 48px;padding:24px;align-items:flex-start;flex-direction:column}.dma5-jobs-entry>a{width:100%;justify-content:center;box-sizing:border-box}}
    `}</style>
    <footer className="dma5-footer"><div className="dma5-footer-brand"><b>WORLDWIDE OPPORTUNITIES</b><span>ONLINE WORK · LEARNING · EARNING</span></div><nav><a href="/">Home</a><a href="/jobs">Jobs &amp; Earnings</a><a href="/account">My Account</a></nav><small>© {new Date().getFullYear()} Worldwide Opportunities · Learn today, earn tomorrow.</small></footer>
  </div>
}
