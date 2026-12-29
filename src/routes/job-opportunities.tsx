import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { ArrowLeft, ExternalLink, ShieldCheck } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/site-shell'
import { HubError, hubApi, type Hub } from '@/lib/hub'
import { plans } from '@/lib/plans'

export const Route = createFileRoute('/job-opportunities')({ component: JobOpportunities })

const details: Record<string, { title: string; search: string; note: string }> = {
  'forex': { title: 'Forex Trading', search: 'forex market analyst financial markets research', note: 'Retail forex trading is not employment and profits are not guaranteed. This search is for legitimate related roles such as market research, financial content and support work. Never pay a recruiter or deposit money to secure a job.' },
  'social-media': { title: 'Social Media Management', search: 'social media management', note: 'Look for social media manager, content scheduler and community manager projects.' },
  'video-editing': { title: 'Short-form Video Editing', search: 'short form video editing', note: 'Search for Reels, TikTok, YouTube Shorts and video editor projects.' },
  'website-creation': { title: 'Website Creation', search: 'website development wordpress web design', note: 'Look for website builds, WordPress setup, landing pages and website maintenance.' },
  'virtual-assistant': { title: 'Virtual Assistant', search: 'virtual assistant administrative support', note: 'Search for remote assistant, email support, scheduling and research tasks.' },
  'graphic-design': { title: 'Graphic Design', search: 'graphic design flyer poster logo', note: 'Look for paid flyer, poster, logo, menu and social-media design requests.' },
  'customer-support': { title: 'Online Customer Support', search: 'customer support chat email', note: 'Search for customer service, chat support and email support roles.' },
  'affiliate': { title: 'Affiliate Marketing', search: 'affiliate marketing', note: 'Apply to an official affiliate programme directly; read country, payout and promotion rules first.' },
  'digital-products': { title: 'Digital Products', search: 'digital product design templates', note: 'Find clients who need templates and digital resources, or sell your own original products.' },
  'tutoring': { title: 'Online Tutoring', search: 'online tutoring teaching', note: 'Look for tutoring requests and verify subject, learner age and safeguarding requirements.' },
  'cv-writing': { title: 'CV and Resume Writing', search: 'resume writing cv writing', note: 'Offer CV writing and formatting to job seekers and small recruitment businesses.' },
  'online-research': { title: 'Online Research', search: 'online research web research', note: 'Look for research assistant, lead research and data collection assignments.' },
  'content-writing': { title: 'Content Writing', search: 'content writing blog writing copywriting', note: 'Search for blog articles, website copy and product description projects.' },
  'foreign-chatting': { title: 'Foreign Chatting', search: 'remote chat support customer service', note: 'Use verified customer-support employers only. Avoid private-message recruiters asking for fees or intimate content.' },
  'online-surveys': { title: 'Online Surveys', search: 'market research survey participant', note: 'Use established research panels only and check whether Uganda is supported before creating an account. Surveys are not a job or dependable salary.' },
  'data-entry': { title: 'Data Entry', search: 'data entry spreadsheet', note: 'Look for spreadsheet cleanup, data entry and document processing tasks.' },
  'transcription': { title: 'Transcription', search: 'transcription audio typing', note: 'Search for transcription and captioning projects; check language, audio length and test requirements.' },
  'website-app-testing': { title: 'Website and App Testing', search: 'website app usability testing', note: 'Look for usability tests and QA tasks. Never test systems outside the scope you are authorised to access.' },
  'branding': { title: 'Branding Services', search: 'brand identity logo design', note: 'Search for logo, brand identity and brand guideline projects.' },
  'influencer-marketing': { title: 'Influencer Marketing', search: 'influencer marketing campaign', note: 'Look for campaign coordinator and creator outreach work; verify brand identity and campaign budget.' },
  'podcasting': { title: 'Podcast Production', search: 'podcast editing production', note: 'Search for podcast editing, show notes and production assistance.' },
  'voice-over': { title: 'Voice-over Work', search: 'voice over narration', note: 'Look for narration and voice recording projects; confirm usage rights and recording requirements.' },
  'meme-entertainment': { title: 'Meme and Entertainment Pages', search: 'social media content creator', note: 'Look for social content creation and community management projects; use original or licensed material.' },
  'gaming-streaming': { title: 'Gaming and Live Streaming', search: 'gaming video editor livestream', note: 'Look for gaming video editing and streaming support work; platform monetisation is not guaranteed.' },
  'e-commerce': { title: 'E-commerce', search: 'ecommerce store management product listing', note: 'Look for store setup, product listing and e-commerce support projects.' },
  'dropshipping': { title: 'Dropshipping', search: 'ecommerce product research store management', note: 'Search for e-commerce support services. You are responsible for customer promises, refunds and supplier quality if you run a store.' },
  'online-courses': { title: 'Online Courses', search: 'online course creation instructional design', note: 'Look for course editing, lesson design and instructional content projects.' },
  'photography': { title: 'Photography', search: 'photography photo editing', note: 'Browse photography and photo-editing requests, including local client projects.' },
  'print-on-demand': { title: 'Print-on-Demand', search: 'print on demand design', note: 'Look for original design work and storefront support; never upload artwork you do not own or have permission to use.' },
  'blogging': { title: 'Blogging', search: 'blog writing content publishing', note: 'Look for blog writing and editorial projects. Building your own blog takes time and does not guarantee income.' },
  'paid-newsletters': { title: 'Paid Newsletters', search: 'newsletter writing email marketing', note: 'Look for newsletter writing and email marketing projects, or build an opt-in subscriber audience.' },
  'ai-automation': { title: 'AI Automation Services', search: 'AI automation workflow zapier make', note: 'Look for workflow automation projects and confirm client permission before connecting accounts or data.' },
  'cybersecurity': { title: 'Cybersecurity Services', search: 'cybersecurity security audit', note: 'Apply only for roles matching your qualifications and written authorisation. Never test systems without permission.' },
  'chatbot-creation': { title: 'Chatbot Creation', search: 'chatbot development customer service bot', note: 'Search for chatbot setup and customer-support automation projects.' },
  'seo': { title: 'Search Engine Optimisation (SEO)', search: 'SEO search engine optimization', note: 'Look for SEO audits, keyword research and content optimisation projects. No provider can guarantee rankings.' },
  'cryptocurrency': { title: 'Cryptocurrency', search: 'blockchain content research', note: 'This is not a guaranteed job. Look for legitimate blockchain-related work such as writing or community support; do not send funds or share wallet seed phrases.' },
  'binary-options': { title: 'Binary Options', search: 'financial education content writing', note: 'Binary options are high-risk financial products, not ordinary jobs. This page does not direct you to deposit or trade. Consider only lawful education or support work with verified employers.' },
  'other-online-trading': { title: 'Other Online Trading Businesses', search: 'financial markets research analyst', note: 'Trading is not employment and losses are possible. Search only for genuine salaried research/support roles and verify licensing and employer identity.' },
  'youtube-content': { title: 'YouTube Content Creation', search: 'YouTube video editing channel management', note: 'Look for YouTube editing, thumbnail and channel-management projects; audience growth and monetisation take time.' },
  'online-business': { title: 'Other Online Businesses', search: 'small business virtual services', note: 'Look for a real customer need and validate costs before investing. Avoid pyramid schemes and guaranteed-income offers.' },
}

function JobOpportunities() {
  const [jobId, setJobId] = useState('')
  const [hub, setHub] = useState<Hub | null>(null)
  const [loading, setLoading] = useState(true)
  const [problem, setProblem] = useState('')
  useEffect(() => {
    let mounted = true
    const id = new URLSearchParams(window.location.search).get('job') || ''
    setJobId(id)
    void hubApi<Hub>().then((data) => { if (mounted) setHub(data) }).catch((error) => { if (mounted) setProblem(error instanceof HubError ? error.message : 'Please sign in to continue.') }).finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])
  const allowed = Boolean(hub && (hub.profile.admin || (jobId === 'forex' ? hub.forexAccess : hub.jobAccessIds.includes(jobId))))
  const item = details[jobId]
  const title = item?.title ?? plans.find((plan) => plan.id === 'job-' + jobId)?.name.replace(' Starter Guide', '') ?? 'Your selected opportunity'
  const q = encodeURIComponent(item?.search ?? title)
  const upwork = 'https://www.upwork.com/nx/search/jobs/?q=' + q
  return <>
    <SiteHeader current="account" member={Boolean(hub)} />
    <main className="dma-workspace"><div className="dma-container">
      <a href="/account" className="dma-text-button"><ArrowLeft size={16} /> Back to my learning space</a>
      <section className="dma-panel" style={{marginTop:18}}>
        {loading ? <p>Checking your registered opportunity…</p> : !allowed ? <><h1>Access not available yet</h1><p>{problem || 'Complete registration and payment for this opportunity, then return here from your account.'}</p><a href="/account" className="dma-button dma-primary">Go to my account</a></> : <><span className="dma-eyebrow"><ShieldCheck size={15} /> REAL CLIENTS & OPPORTUNITY PLATFORMS</span>
        <h1>Start Working Now: {title}</h1>
        <p>{item?.note ?? 'Use established marketplaces to find genuine client projects. Read each listing and verify the buyer before accepting work.'}</p>
        <div className="dma-reading-body">
          <h2>Register and look for work</h2>
          <p>These are independent third-party platforms, not jobs owned or guaranteed by Worldwide Opportunities. Create your own profile, add samples from your portfolio, search for the role and apply to suitable listings. Check fees, identity requirements, country eligibility and payout methods before accepting work.</p>
          <div className="dma-note-list">
            <a className="dma-note-row" href={upwork} target="_blank" rel="noreferrer"><span><small>GLOBAL FREELANCE MARKETPLACE</small><strong>Upwork · Search {title} projects</strong><span>Open relevant client job listings and apply through your own account.</span></span><ExternalLink size={18}/></a>
            <a className="dma-note-row" href="https://www.tukore.com/freelancers" target="_blank" rel="noreferrer"><span><small>UGANDA / AFRICA-FOCUSED FREELANCE TASKS</small><strong>Tukore · Freelancer registration</strong><span>Create a freelancer profile and review available client tasks and payout terms.</span></span><ExternalLink size={18}/></a>
            <a className="dma-note-row" href="https://www.weenja.com/" target="_blank" rel="noreferrer"><span><small>AFRICAN SERVICES MARKETPLACE</small><strong>Weenja · Find local buyer requests</strong><span>Browse service categories and requests, then join to send an offer.</span></span><ExternalLink size={18}/></a>
            <a className="dma-note-row" href="https://www.freelancer.com/" target="_blank" rel="noreferrer"><span><small>GLOBAL FREELANCE MARKETPLACE</small><strong>Freelancer · Browse projects</strong><span>Create a profile and search for projects matching your skills.</span></span><ExternalLink size={18}/></a>
          </div>
          <h2>Before you accept any opportunity</h2>
          <ul><li>Never pay a recruiter to guarantee you a job, interview or contract.</li><li>Never share your password, mobile-money PIN, OTP or wallet recovery phrase.</li><li>Agree the exact task, deadline, price, revisions and payment method in writing.</li><li>Use platform payment protection where available and keep important messages on-platform.</li><li>Check the employer or buyer independently; reject unrealistic guaranteed-income offers.</li></ul>
        </div>
        <div className="dma-workspace-actions"><a href={jobId === 'forex' ? '/account#notes-title' : '/job-service?job='+encodeURIComponent(jobId)} className="dma-button dma-outline">Learn Before the Job</a><a href="/account" className="dma-button dma-primary">Back to my learning space</a></div></>}
      </section>
    </div></main>
    <SiteFooter />
  </>
}
