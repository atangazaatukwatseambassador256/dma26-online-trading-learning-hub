import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight, ArrowUpRight, BookOpen, Bitcoin, ChartNoAxesCombined,
  GraduationCap, ShieldCheck, WalletCards, BriefcaseBusiness, PlayCircle,
  Headphones, Trophy, Menu, X,
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/')({ component: Home })

const learningAreas = [
  { title: 'Forex Trading', subtitle: 'Trade currency markets', image: '/img/forex-learning.jpg', description: 'Learn currency pairs, pips, charts, market sessions and risk management.', icon: ChartNoAxesCombined },
  { title: 'Crypto Trading', subtitle: 'Explore digital assets', image: '/img/crypto-learning.jpg', description: 'Understand Bitcoin, blockchain, wallets, exchanges and market risks.', icon: Bitcoin },
  { title: 'Binary Options', subtitle: 'Understand fixed-time contracts', image: '/img/binary-learning.jpg', description: 'Learn how expiry times, payouts and probabilities work—and why risks are high.', icon: WalletCards },
  { title: 'Online Business', subtitle: 'Build digital skills', image: '/img/business-learning.jpg', description: 'Explore e-commerce, dropshipping, affiliate marketing and freelancing.', icon: BriefcaseBusiness },
]

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="dma5-header">
    <div className="dma5-header-inner">
      <a href="/" className="dma5-brand"><span className="dma5-brand-mark"><ChartNoAxesCombined size={31}/></span><span><strong>DMA <i>26</i></strong><small>ONLINE TRADING LEARNING HUB</small></span></a>
      <button className="dma5-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'dma5-nav open' : 'dma5-nav'}>
        <a className="active" href="/">Home</a><a href="/learn">Learning Hub</a><a href="/#trade-demo">Trading Guides</a><a href="/#results">Results Demo</a><a href="/#about">About Us</a><a href="/jobs">Jobs &amp; Earnings</a><a href="/jobs">Jobs &amp; Earnings</a>
        <a className="dma5-login" href="/account?mode=login">Login</a><a className="dma5-start" href="/learn">Get Started Free <ArrowRight size={16}/></a>
      </nav>
    </div>
  </header>
}

function Home() {
  return <div className="dma5-page">
    <div className="dma5-ticker"><span>MARKET LEARNING MODE</span><b>EUR/USD <i>DEMO</i></b><b>BTC/USD <i>DEMO</i></b><b>GBP/USD <i>DEMO</i></b><small>Illustrative market data · Not live prices</small></div>
    <Header/>
    <main>
      <section className="dma5-hero">
        <div className="dma5-hero-copy">
          <span className="dma5-welcome"><i/> WELCOME TO DMA 26</span>
          <h1>Learn Online Trading.<br/><em>Understand the Markets.</em></h1>
          <p>Discover Forex, Cryptocurrency, Binary Options and Online Business through clear lessons, practical demonstrations and beginner-friendly learning tools.</p>
          <div className="dma5-actions"><a className="dma5-primary" href="/learn">Start Learning Free <ArrowRight size={19}/></a><a className="dma5-secondary" href="#trade-demo"><PlayCircle size={20}/> Watch Demo</a></div>
          <div className="dma5-trust"><span><ShieldCheck/> Beginner friendly</span><span><GraduationCap/> Practical lessons</span><span><BookOpen/> Free to explore</span></div>
        </div>
        <div className="dma5-hero-photo">
          <img src="/img/dma-trader-hero.jpg" alt="Illustrative promotional scene of a trader celebrating beside trading screens and stacks of cash"/>
          <div className="dma5-photo-caption"><b>LEARN SMART.</b><span>BUILD YOUR KNOWLEDGE.</span></div>
          <div className="dma5-account-float"><small>ILLUSTRATIVE ACCOUNT EXAMPLE</small><strong>UGX 53,750,000</strong><span>Example balance · Not a real account</span><div><i/> SIMULATED SCENARIO</div></div>
        </div>
      </section>

      <section className="dma5-jobs-entry"><div><span>NEW OPPORTUNITY</span><h2>Explore online jobs &amp; earning opportunities</h2><p>Discover practical digital work, example prices and how to get started — from beginner-friendly services to professional online careers.</p></div><a href="/jobs">Explore jobs &amp; prices <ArrowRight size={18}/></a></section>\n\n      <section className="dma5-showcase" id="results">
        <div className="dma5-panel dma5-win-panel">
          <div className="dma5-panel-title"><span className="dma5-check">✓</span><div><small>VISUAL EXAMPLE</small><h2>A Winning Trade</h2></div><b>DEMO</b></div>
          <div className="dma5-chart">
            <div className="dma5-chart-head"><b>EUR/USD</b><span>BUY · SIMULATED</span><small>Illustrative price movement</small></div>
            <svg viewBox="0 0 520 170" role="img" aria-label="Illustrative rising forex price chart"><defs><linearGradient id="tradeGlow" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#00ed80" stopOpacity=".28"/><stop offset="1" stopColor="#00ed80" stopOpacity="0"/></linearGradient></defs><path d="M0 140 L30 132 54 143 83 111 108 121 136 91 161 102 190 75 216 87 242 60 270 72 298 44 322 59 351 32 379 48 407 25 435 40 465 12 493 23 520 5 L520 170 L0 170Z" fill="url(#tradeGlow)"/><polyline points="0,140 30,132 54,143 83,111 108,121 136,91 161,102 190,75 216,87 242,60 270,72 298,44 322,59 351,32 379,48 407,25 435,40 465,12 493,23 520,5" fill="none" stroke="#00ed80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <div className="dma5-chart-axis"><span>ENTRY 1.0840</span><span>PRICE MOVES UP</span><span>EXIT 1.0890</span></div>
          </div>
          <div className="dma5-win-stats"><div><small>Example entry</small><b>1.08400</b></div><div><small>Example exit</small><b>1.08900</b></div><div><small>Hypothetical result</small><b className="green">+$500.00</b></div><div><small>Return in this example</small><b className="green">+50 pips</b></div></div>
          <p className="dma5-disclaimer">Illustration only. This is not a verified customer result, live trade, trading signal or promise of profit.</p>
        </div>
        <div className="dma5-panel dma5-profit-panel">
          <div className="dma5-panel-title"><Trophy/><div><small>TRADING PERFORMANCE</small><h2>Example Account Growth</h2></div></div>
          <div className="dma5-profit-number"><small>HYPOTHETICAL PROFIT</small><strong>+UGX 3,250,000</strong><span>+65% example return</span></div>
          <div className="dma5-balance"><div><span>Starting balance</span><b>UGX 5,000,000</b></div><div><span>Example new balance</span><b>UGX 8,250,000</b></div></div>
          <div className="dma5-bars" aria-label="Illustrative account growth bars"><i/><i/><i/><i/><i/><i/><i/></div>
          <p className="dma5-disclaimer">A fictional teaching scenario used to explain percentage returns. Actual trading outcomes vary and losses are possible.</p>
        </div>
      </section>

      <section className="dma5-learning" id="about">
        <div className="dma5-section-heading"><span>CHOOSE YOUR LEARNING PATH</span><h2>What would you like to learn?</h2><p>Start with a subject that interests you. Learn at your own pace.</p></div>
        <div className="dma5-cards">{learningAreas.map(({title,subtitle,image,description,icon:Icon}) => <article className="dma5-learning-card" key={title}><div className="dma5-card-image"><img src={image} alt=""/><span><Icon/></span></div><div className="dma5-card-content"><small>{subtitle}</small><h3>{title}</h3><p>{description}</p><div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:'12px',marginTop:'18px',paddingTop:'12px',borderTop:'1px solid rgba(148,163,184,.25)'}}>
            {title === 'Forex Trading' ? <>
              <span style={{color:'#34d399',fontSize:'12px',fontWeight:800,letterSpacing:'.04em'}}>AVAILABLE</span>
              <a href="/learn" style={{display:'inline-flex',alignItems:'center',gap:'6px'}}>Open <ArrowUpRight size={17}/></a>
            </> : <span style={{color:'#fbbf24',fontSize:'12px',fontWeight:800,letterSpacing:'.04em'}}>PENDING</span>}
          </div></div></article>)}</div>
      </section>

      <section className="dma5-benefits">
        <div><BookOpen/><b>Step-by-step lessons</b><span>Beginner to advanced topics</span></div><div><PlayCircle/><b>Video tutorials</b><span>Watch and learn visually</span></div><div><Trophy/><b>Practical examples</b><span>Understand real-world concepts</span></div><div><Headphones/><b>Learning support</b><span>Guidance as you study</span></div>
      </section>
      <section className="dma5-cta" id="trade-demo"><div><small>YOUR LEARNING JOURNEY STARTS HERE</small><h2>Start building your trading knowledge today.</h2><p>Explore lessons and practise with simulated examples before risking real money.</p></div><a href="/learn">Create Your Free Learning Account <ArrowRight/></a></section>
      <section className="dma5-risk"><ShieldCheck/><p><b>Risk reminder:</b> Forex, cryptocurrency, CFDs and binary options involve substantial risk. You can lose some or all of the money you put at risk. DMA 26 is an educational platform, not a broker or financial adviser. No profits are guaranteed. All money and performance figures on this homepage are illustrative demonstrations.</p></section>
    </main><style>
.dma5-jobs-entry{max-width:1240px;margin:30px auto 72px;padding:30px 34px;border:1px solid rgba(37,211,157,.25);border-radius:22px;background:linear-gradient(115deg,rgba(8,30,48,.98),rgba(12,53,60,.94));display:flex;align-items:center;justify-content:space-between;gap:24px;color:#f8fafc;box-shadow:0 18px 55px rgba(2,8,23,.18)}
.dma5-jobs-entry span{color:#34d399;font-size:11px;font-weight:900;letter-spacing:.16em}.dma5-jobs-entry h2{margin:8px 0;font-size:clamp(22px,3vw,32px);font-weight:850}.dma5-jobs-entry p{margin:0;color:#cbd5e1;max-width:650px;line-height:1.7;font-size:14px}.dma5-jobs-entry>a{flex-shrink:0;display:inline-flex;align-items:center;gap:10px;padding:14px 20px;border-radius:12px;background:#34d399;color:#06251d;font-weight:900;text-decoration:none}
@media(max-width:700px){.dma5-jobs-entry{margin:20px 16px 48px;padding:24px;align-items:flex-start;flex-direction:column}.dma5-jobs-entry>a{width:100%;justify-content:center;box-sizing:border-box}}
</style>
    <footer className="dma5-footer"><div className="dma5-footer-brand"><b>DMA <i>26</i></b><span>ONLINE TRADING LEARNING HUB</span></div><nav><a href="/">Home</a><a href="/learn">Learning Hub</a><a href="/jobs">Jobs &amp; Earnings</a><a href="/account">My Account</a></nav><small>© {new Date().getFullYear()} DMA 26 · Learn today. Decide responsibly.</small></footer>
  </div>
}
