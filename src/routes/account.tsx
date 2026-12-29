import { acceptInvite, AuthError, getUser, handleAuthCallback, login, logout, requestPasswordRecovery, signup, updateUser } from '@netlify/identity'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Check, Clock3, LockKeyhole, LogOut, Pencil, ShieldCheck, Smartphone } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { SiteFooter, SiteHeader } from '@/components/site-shell'
import { HubError, hubApi, type Hub, type Note } from '@/lib/hub'
import { formatAmount, plans } from '@/lib/plans'

export const Route = createFileRoute('/account')({ component: Account })

type Mode = 'login' | 'register' | 'forgot' | 'reset' | 'invite'
const titles: Record<Mode, string> = { login: 'Log in', register: 'Create your account', forgot: 'Reset your password', reset: 'Set a new password', invite: 'Accept your invitation' }

function displayDate(date: string) {
  return new Intl.DateTimeFormat('en-UG', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Kampala' }).format(new Date(date))
}

function Account() {
  const [mode, setMode] = useState<Mode>('login')
  const [planId, setPlanId] = useState('')
  const [booting, setBooting] = useState(true)
  const [signedIn, setSignedIn] = useState(false)
  const [hub, setHub] = useState<Hub | null>(null)
  const [note, setNote] = useState<Note | null>(null)
  const [busy, setBusy] = useState('')
  const [message, setMessage] = useState('')
  const [problem, setProblem] = useState('')
  const invite = useRef('')
  const callback = useRef<ReturnType<typeof handleAuthCallback> | null>(null)
  const chosen = plans.find((plan) => plan.id === planId)
  const availablePlans = planId ? plans.filter((plan) => plan.id === planId) : plans
  const active = Boolean(hub && (hub.profile.admin || hub.forexAccess || hub.jobAccessIds.length > 0 || (hub.expiresAt && new Date(hub.expiresAt).getTime() > Date.now())))

  async function loadAccount() {
    setSignedIn(Boolean(await getUser()))
    try {
      let data = await hubApi<Hub>()
      setSignedIn(true)
      setHub(data)
      const query = new URLSearchParams(window.location.search)
      if (query.get('payment') === 'return') {
        const order = data.orders.find((item) => item.id === query.get('OrderMerchantReference') && item.canVerify)
        window.history.replaceState(window.history.state, '', '/account')
        if (!order) return
        try {
          await hubApi('', { action: 'verify', orderId: order.id })
          data = await hubApi<Hub>()
          setHub(data)
          const status = data.orders.find((item) => item.id === order.id)?.status
          if (status === 'paid') window.localStorage.removeItem('dma26-selected-plan')
          setMessage(status === 'paid' ? 'Payment confirmed. Your selected learning and service guide is now unlocked.' : 'Check your payment status below. Your library opens once payment is confirmed.')
        } catch {
          setProblem('We couldn’t check the payment yet. You can try again from your payment history.')
        }
      }
    } catch (error) {
      if (error instanceof HubError && error.status === 401) {
        setSignedIn(false)
        setHub(null)
        setNote(null)
      } else {
        setProblem('We couldn’t load your account. Please try again.')
      }
    }
  }

  useEffect(() => {
    const query = new URLSearchParams(window.location.search)
    const requestedPlan = query.get('plan') || window.localStorage.getItem('dma26-selected-plan') || ''
    setPlanId(requestedPlan)
    if (requestedPlan) window.localStorage.setItem('dma26-selected-plan', requestedPlan)
    setMode(query.get('mode') === 'register' || (query.has('plan') && query.get('mode') !== 'login') ? 'register' : 'login')
    let mounted = true
    callback.current ??= handleAuthCallback()
    void (async () => {
      try {
        const result = await callback.current
        if (!mounted) return
        if (result?.type === 'recovery' || result?.type === 'invite') {
          invite.current = result.token ?? ''
          setMode(result.type === 'recovery' ? 'reset' : 'invite')
          return
        }
        if (result?.type === 'confirmation') setMessage('Email confirmed. Welcome to your library!')
        await loadAccount()
      } catch {
        if (mounted) setProblem('This account link could not be used. Request a new link or log in.')
      } finally {
        if (mounted) setBooting(false)
      }
    })()
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    if (!hub?.expiresAt || hub.profile.admin) return
    const end = new Date(hub.expiresAt).getTime()
    if (end <= Date.now()) return
    let timer: ReturnType<typeof setTimeout>
    function schedule() {
      const remaining = end - Date.now()
      if (remaining > 0) timer = setTimeout(schedule, Math.min(remaining, 2_000_000_000))
      else {
        setNote(null)
        setHub((current) => current ? { ...current, notes: [] } : null)
      }
    }
    schedule()
    return () => clearTimeout(timer)
  }, [hub?.expiresAt, hub?.profile.admin])

  function switchMode(next: Mode) {
    setMode(next)
    setMessage('')
    setProblem('')
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const password = String(form.get('password') ?? '')
    setBusy('auth')
    setMessage('')
    setProblem('')
    try {
      if (mode === 'forgot') {
        await requestPasswordRecovery(email)
        setMessage('If this email has an account, you’ll receive a password reset link.')
      } else if (mode === 'register') {
        await signup(email, password, { full_name: String(form.get('name') ?? '').trim() })
        if (await getUser()) await loadAccount()
        else {
          setMode('login')
          setMessage('Check your inbox for a confirmation link before logging in.')
        }
      } else {
        if (mode === 'reset') await updateUser({ password })
        else if (mode === 'invite') await acceptInvite(invite.current, password)
        else await login(email, password)
        setMode('login')
        if (mode === 'reset') setMessage('Your password was updated.')
        await loadAccount()
      }
    } catch (error) {
      if (mode === 'forgot' && error instanceof AuthError && error.status === 404) setMessage('If this email has an account, you’ll receive a password reset link.')
      else if (mode === 'login' && error instanceof AuthError && [400, 401].includes(error.status ?? 0)) setProblem('Check your email and password. If you just registered, confirm your email first.')
      else if (error instanceof AuthError && error.status === 429) setProblem('Too many requests. Please wait a little and try again.')
      else if (mode === 'register') setProblem('We couldn’t create your account. Check your details or log in if you already registered.')
      else setProblem('We couldn’t complete that request. Please try again.')
    } finally { setBusy('') }
  }

  async function endSession() {
    setBusy('logout')
    try {
      await logout()
      setNote(null)
      setHub(null)
      setSignedIn(false)
      switchMode('login')
    } catch { setProblem('We couldn’t log you out. Try again.') }
    finally { setBusy('') }
  }

  async function run(action: string, id?: string) {
    setBusy(action)
    setProblem('')
    setMessage('')
    try {
      if (action === 'read' && id) setNote(await hubApi<Note>(`?note=${encodeURIComponent(id)}`))
      else if (action === 'checkout' && chosen) {
        const { url } = await hubApi<{ url: string }>('', { action, planId: chosen.id })
        window.location.assign(url)
      } else if (action === 'verify' && id) {
        await hubApi('', { action, orderId: id })
        const updated = await hubApi<Hub>()
        setHub(updated)
        const status = updated.orders.find((order) => order.id === id)?.status
        if (status === 'paid') window.localStorage.removeItem('dma26-selected-plan')
        setMessage(status === 'paid' ? 'Payment confirmed. Your selected learning and service guide is now unlocked.' : status === 'failed' ? 'The payment was not successful.' : status === 'reversed' ? 'The payment was reversed.' : 'Payment is still pending. Try again in a moment.')
      } else await loadAccount()
    } catch (error) {
      if (error instanceof HubError && error.status === 401) { setHub(null); setNote(null); setSignedIn(false); setMode('login') }
      setProblem(error instanceof HubError ? error.message : 'Something went wrong. Please try again.')
    } finally { setBusy('') }
  }

  return <>
    <SiteHeader current="account" member={signedIn} />
    <main className="dma-workspace">
      {booting ? <div className="dma-container"><div className="dma-panel dma-loading" role="status">Opening your learning space…</div></div>
        : hub ? <div className="dma-container">
          <div className="dma-workspace-head"><div><span className="dma-eyebrow"><BookOpen size={15} /> YOUR LEARNING SPACE</span><h1>My library</h1><p>Welcome, {hub.profile.name}. Pick up whenever you’re ready.</p></div><div className="dma-workspace-actions">{hub.profile.admin && <a href="/manage" className="dma-button dma-outline"><Pencil size={15} /> Manage notes</a>}<button type="button" className="dma-button dma-outline" onClick={endSession} disabled={Boolean(busy)}><LogOut size={15} /> Log out</button></div></div>
          {hub.forexAccess && <section className="dma-panel" style={{marginTop:18}}><span className="dma-eyebrow">YOUR SELECTED OPPORTUNITY · FOREX TRADING</span><h2>Choose your next step</h2><div className="dma-workspace-actions"><a href="/account#notes-title" className="dma-button dma-primary"><BookOpen size={16} /> Learn Before the Job · Forex</a><a href="/job-opportunities?job=forex" className="dma-button dma-outline"><ArrowRight size={16} /> Start Working Now · Forex</a></div></section>}
          {hub.jobAccessIds.map((id) => { const jobName = plans.find((plan) => plan.id === 'job-'+id)?.name.replace(' Starter Guide','') ?? id; return <section key={id} className="dma-panel" style={{marginTop:18}}><span className="dma-eyebrow">YOUR SELECTED OPPORTUNITY</span><h2>{jobName}</h2><p>Choose whether you want to study the practical guide or look for clients and available work.</p><div className="dma-workspace-actions"><a href={'/job-service?job='+encodeURIComponent(id)} className="dma-button dma-primary"><BookOpen size={16} /> Learn Before the Job · {jobName}</a><a href={'/job-opportunities?job='+encodeURIComponent(id)} className="dma-button dma-outline"><ArrowRight size={16} /> Start Working Now · {jobName}</a></div></section>})}
          {problem && <div className="dma-notice dma-notice-error" role="alert">{problem}</div>}
          {message && <div className="dma-notice" role="status">{message}</div>}
          {note && active ? <article className="dma-panel dma-reader">
            <button type="button" className="dma-text-button" onClick={() => setNote(null)}><ArrowLeft size={16} /> Back to library</button>
            <span className="dma-eyebrow">{note.category}</span><h2>{note.title}</h2><p className="dma-note-intro">{note.summary}</p>
            <div className="dma-reading-body">{note.body.replace(/\r\n/g, '\n').split(/\n\s*\n/).filter(Boolean).map((block, index) => block.startsWith('## ') && !block.includes('\n') ? <h3 key={index}>{block.slice(3)}</h3> : <p key={index}>{block}</p>)}</div>
          </article> : <div className="dma-account-grid">
            <div className="dma-account-main">
              <section className="dma-panel" aria-labelledby="notes-title"><div className="dma-panel-heading"><div><span className="dma-eyebrow">READ ONLINE</span><h2 id="notes-title">Study notes</h2></div><span className="dma-panel-icon">{active ? <BookOpen size={22} /> : <LockKeyhole size={22} />}</span></div>
                {active && hub.notes.length ? <div className="dma-note-list">{hub.notes.map((item) => <button type="button" key={item.id} className="dma-note-row" onClick={() => void run('read', item.id)} disabled={Boolean(busy)}><span><small>{item.category}</small><strong>{item.title}</strong><span>{item.summary}</span></span><ArrowRight size={18} /></button>)}</div>
                  : <div className="dma-empty"><h3>{active ? 'No notes have been published yet' : 'Your notes are locked'}</h3><p>{active ? 'Published materials appear here when they’re ready.' : 'A paid study pass opens all published notes for the length of your pass.'}</p>{hub.profile.admin && <a href="/manage" className="dma-text-button">Add your first note <ArrowRight size={15} /></a>}</div>}
              </section>
              {hub.orders.length > 0 && <section className="dma-panel"><div className="dma-panel-heading"><div><span className="dma-eyebrow">MOBILE MONEY</span><h2>Payment history</h2></div></div>
                <div className="dma-note-list">{hub.orders.map((order) => <div className="dma-history-row" key={order.id}><div><strong>{plans.find((plan) => plan.id === order.planId)?.name ?? 'Study pass'}</strong><small>{displayDate(order.createdAt)} · UGX {formatAmount(order.amount)}</small></div><span className="dma-status">{order.status}</span>{order.canVerify && ['pending', 'failed'].includes(order.status) && <button type="button" className="dma-text-button" disabled={Boolean(busy)} onClick={() => void run('verify', order.id)}>Check payment</button>}</div>)}</div>
              </section>}
            </div>
            <aside className="dma-panel dma-pass-panel" aria-labelledby="my-pass-title"><div className="dma-panel-heading"><div><span className="dma-eyebrow">FLEXIBLE ACCESS</span><h2 id="my-pass-title">Study passes</h2></div><span className="dma-panel-icon"><CalendarDays size={22} /></span></div>
              <p className="dma-pass-status"><Clock3 size={16} /> {hub.profile.admin ? 'Owner access' : hub.forexAccess ? 'Forex course access active' : active && hub.expiresAt ? `Active until ${displayDate(hub.expiresAt)} EAT` : 'No active pass'}</p>
              <fieldset className="dma-pass-options"><legend className="dma-sr-only">Choose a study pass</legend>{availablePlans.map((plan) => <label className="dma-pass-option" key={plan.id}><input type="radio" name="study-pass" value={plan.id} checked={planId === plan.id} onChange={() => { setPlanId(plan.id); window.localStorage.setItem('dma26-selected-plan', plan.id) }} /><span>{plan.id === 'forex-course' ? 'Forex course access' : plan.id.startsWith('job-') ? 'One-time job guide access' : `${plan.days} ${plan.days === 1 ? 'day' : 'days'}`}</span><strong>UGX {formatAmount(plan.amount)}</strong></label>)}</fieldset>
              {(planId === 'forex-course' ? hub.forexCheckoutEnabled : planId.startsWith('job-') ? hub.jobCheckoutEnabled : hub.checkoutEnabled) ? <button type="button" className="dma-button dma-primary dma-fill" disabled={!chosen || Boolean(busy)} onClick={() => void run('checkout')}><Smartphone size={17} /> {busy === 'checkout' ? 'Opening checkout…' : 'Pay with Mobile Money'}</button>
                : <p className="dma-notice"><Smartphone size={18} /> {planId === 'forex-course' ? 'Forex course payment opens after the Forex notes are published and checkout is configured.' : 'Mobile Money checkout is not open yet. No payment will be taken.'} No payment will be taken until checkout is active.</p>}
            </aside>
          </div>}
        </div> : signedIn ? <div className="dma-container"><div className="dma-panel"><h1>My library</h1><p className="dma-notice dma-notice-error" role="alert">{problem || 'The library is temporarily unavailable.'}</p><button type="button" className="dma-button dma-primary" disabled={Boolean(busy)} onClick={() => void run('retry')}>Try again</button> <button type="button" className="dma-button dma-outline" onClick={endSession} disabled={Boolean(busy)}>Log out</button></div></div>
          : <div className="dma-container dma-auth-grid">
            <section className="dma-auth-feature"><span className="dma-eyebrow"><ShieldCheck size={15} /> YOUR LEARNING SPACE</span><h2>{chosen ? `Start learning ${chosen.name.replace(' Starter Guide', '')}.` : 'Learn new skills on your schedule.'}</h2><p>Create your account, complete the selected registration payment, and open the practical guide once payment is confirmed.</p><div className="dma-auth-benefits"><span><Check size={17} /> Free to register</span><span><Check size={17} /> Pay once for the study time you need</span><span><Check size={17} /> Read online in your private library</span></div></section>
            <section className="dma-panel dma-form-panel"><span className="dma-eyebrow">{mode === 'register' ? 'GET STARTED' : 'WORLDWIDE OPPORTUNITIES'}</span><h1>{titles[mode]}</h1>
              <p className="dma-form-description">{mode === 'login' ? 'Welcome back. Sign in to open your library.' : mode === 'register' ? 'Set up your free account to get started.' : mode === 'forgot' ? 'Enter the email address you used to register.' : 'Choose a password for your learning account.'}</p>
              {chosen && <p className="dma-notice"><CalendarDays size={17} /> Selected pass: {chosen.name} · UGX {formatAmount(chosen.amount)}</p>}
              {problem && <p className="dma-notice dma-notice-error" role="alert">{problem}</p>}{message && <p className="dma-notice" role="status">{message}</p>}
              <form className="dma-form" onSubmit={submit} key={mode}><fieldset disabled={Boolean(busy)}>
                {mode === 'register' && <label>Full name<input name="name" autoComplete="name" required maxLength={120} /></label>}
                {mode !== 'reset' && mode !== 'invite' && <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>}
                {mode !== 'forgot' && <label>Password<input name="password" type="password" required minLength={mode === 'login' ? undefined : 8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>}
                {mode === 'login' && <button type="button" className="dma-text-button dma-forgot" onClick={() => switchMode('forgot')}>Forgot password?</button>}
                <button type="submit" className="dma-button dma-primary dma-fill">{busy ? 'Please wait…' : mode === 'forgot' ? 'Send reset link' : titles[mode]} <ArrowRight size={16} /></button>
              </fieldset></form>
              {mode === 'login' ? <p className="dma-form-switch">New here? <button type="button" className="dma-text-button" onClick={() => switchMode('register')}>Create an account</button></p> : mode !== 'reset' && mode !== 'invite' && <p className="dma-form-switch"><button type="button" className="dma-text-button" onClick={() => switchMode('login')}>Back to log in</button></p>}
            </section>
          </div>}
    </main>
    <SiteFooter />
  </>
}
