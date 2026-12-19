import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, ArrowUpRight, BookOpen, Download, GraduationCap, ShieldCheck } from 'lucide-react'

export const Route = createFileRoute('/learn')({
  validateSearch: (search: Record<string, unknown>) => ({
    category: typeof search.category === 'string' ? search.category : 'Forex Trading',
  }),
  component: LearningHub,
})

const lessons = [
  { level: 'BEGINNER', title: 'Introduction to Forex Trading', detail: 'Understand the forex market, currency pairs, pips, spreads and the basics of a trading plan.', file: '01-Introduction-to-Forex-Trading.pdf', number: '01' },
  { level: 'BEGINNER', title: 'DMA 26 Student Learning Notes', detail: 'A structured handbook to guide your learning and build a strong foundation.', file: '02-DMA26-Student-Learning-Notes.pdf', number: '02' },
  { level: 'BEGINNER', title: 'Trading Uptrends and Downtrends', detail: 'Learn to identify market direction, structure, pullbacks and possible trend entries.', file: '03-Trading-Uptrends-and-Downtrends.pdf', number: '03' },
  { level: 'INTERMEDIATE', title: 'Fibonacci Trading Notes', detail: 'Study Fibonacci retracements and extensions and how traders use them with price action.', file: '04-Fibonacci-Trading-Notes.pdf', number: '04' },
  { level: 'INTERMEDIATE', title: 'Forex Trading Signals', detail: 'Understand how to assess trading signals, confirmation, entries and risk before a trade.', file: '05-Forex-Trading-Signals.pdf', number: '05' },
  { level: 'ADVANCED', title: 'Forex Trading Masterclass — Volume 1', detail: 'Build on the foundations with more detailed trading concepts and practical study.', file: '06-Forex-Trading-Masterclass-Volume-1.pdf', number: '06' },
  { level: 'ADVANCED', title: 'The Complete Forex Trading Masterclass', detail: 'A comprehensive reference for continued study from foundational to advanced topics.', file: '07-Complete-Forex-Trading-Masterclass.pdf', number: '07' },
]

function LearningHub() {
  const { category } = Route.useSearch()
  const isForex = category.toLowerCase().includes('forex')
  return <div className="min-h-screen bg-slate-950 text-slate-100">
    <header className="border-b border-white/10 bg-slate-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="/" className="text-xl font-black tracking-tight text-white">DMA <span className="text-emerald-400">26</span><span className="ml-2 text-[10px] font-semibold tracking-[.18em] text-slate-400">ONLINE TRADING LEARNING HUB</span></a>
        <a href="/" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"><ArrowLeft size={16}/> Home</a>
      </div>
    </header>
    <main className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-10 max-w-3xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold tracking-wider text-emerald-300"><GraduationCap size={15}/> STUDENT LEARNING CENTRE</div>
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">{isForex ? 'Forex Trading Learning Centre' : category + ' Learning Centre'}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-300">{isForex ? 'Follow the lessons in order, strengthen your understanding step by step, and open or download each study note as a PDF.' : 'This learning path is being prepared. Forex Trading lessons are available now.'}</p>
      </div>
      {isForex ? <div className="space-y-10">
        {['BEGINNER', 'INTERMEDIATE', 'ADVANCED'].map((level) => <section key={level}>
          <div className="mb-4 flex items-center gap-3"><span className="h-px flex-1 bg-white/10"/><h2 className="text-sm font-extrabold tracking-[.2em] text-emerald-300">{level} LEVEL</h2><span className="h-px flex-1 bg-white/10"/></div>
          <div className="grid gap-4">
            {lessons.filter((lesson) => lesson.level === level).map((lesson) => <article key={lesson.file} className="rounded-2xl border border-white/10 bg-white/[.04] p-5 transition hover:border-emerald-400/40 sm:flex sm:items-center sm:gap-5">
              <div className="mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-lg font-black text-emerald-300 sm:mb-0">{lesson.number}</div>
              <div className="min-w-0 flex-1"><h3 className="text-lg font-bold text-white">{lesson.title}</h3><p className="mt-1 text-sm leading-6 text-slate-400">{lesson.detail}</p></div>
              <div className="mt-4 flex shrink-0 flex-wrap gap-2 sm:mt-0">
                <a href={'/notes/' + lesson.file} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-300">Open PDF <ArrowUpRight size={16}/></a>
                <a href={'/notes/' + lesson.file} download className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/10"><Download size={16}/> Download</a>
              </div>
            </article>)}
          </div>
        </section>)}
      </div> : <div className="rounded-2xl border border-white/10 bg-white/[.04] p-8 text-center"><BookOpen className="mx-auto mb-3 text-emerald-300" size={34}/><h2 className="text-xl font-bold">Coming soon</h2><p className="mt-2 text-slate-400">We are preparing these lessons. You can start with the Forex Trading learning path today.</p><a href="/learn" className="mt-5 inline-flex rounded-lg bg-emerald-400 px-5 py-3 font-bold text-slate-950">Explore Forex lessons</a></div>}
      <div className="mt-12 flex items-start gap-3 rounded-xl border border-amber-300/20 bg-amber-300/5 p-4 text-sm leading-6 text-slate-300"><ShieldCheck className="mt-0.5 shrink-0 text-amber-300" size={20}/><p><b className="text-white">Important risk reminder:</b> These materials are for education only, not personalised financial advice or trading signals. Forex trading involves substantial risk and you can lose money. Study risk management and practise on a demo account before considering live trading.</p></div>
      <p className="mt-8 text-center text-xs text-slate-500">DMA 26 ONLINE TRADING LEARNING HUB · Learn today. Decide responsibly.</p>
    </main>
  </div>
}
