import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, BookOpen, ShieldCheck } from 'lucide-react'

export const Route = createFileRoute('/read')({
  validateSearch: (search: Record<string, unknown>) => ({
    file: typeof search.file === 'string' ? search.file : '',
  }),
  component: NoteReader,
})

const allowedFiles = [
  '01-Introduction-to-Forex-Trading.pdf',
  '02-DMA26-Student-Learning-Notes.pdf',
  '03-Trading-Uptrends-and-Downtrends.pdf',
  '04-Fibonacci-Trading-Notes.pdf',
  '05-Forex-Trading-Signals.pdf',
  '06-Forex-Trading-Masterclass-Volume-1.pdf',
  '07-Complete-Forex-Trading-Masterclass.pdf',
]

function NoteReader() {
  const { file } = Route.useSearch()
  const safeFile = allowedFiles.includes(file) ? file : ''
  return <div className="min-h-screen bg-slate-950 text-slate-100">
    <header className="border-b border-white/10 bg-slate-950">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="/" className="text-xl font-black text-white">DMA <span className="text-emerald-400">26</span><span className="ml-2 text-[10px] font-semibold tracking-widest text-slate-400">ONLINE TRADING LEARNING HUB</span></a>
        <a href="/learn" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"><ArrowLeft size={16}/> All Forex Notes</a>
      </div>
    </header>
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4 text-sm text-slate-300">
        <BookOpen className="mt-0.5 shrink-0 text-emerald-300" size={20}/>
        <p><b className="text-white">Read online preview.</b> Download buttons are temporarily unavailable while DMA 26 prepares its payment and student-access system.</p>
      </div>
      {safeFile ? <iframe title="DMA 26 Forex study note" src={'/notes/' + safeFile + '#toolbar=0&navpanes=0'} className="h-[78vh] w-full rounded-xl border border-white/10 bg-white" /> : <div className="rounded-xl border border-white/10 p-8 text-center"><ShieldCheck className="mx-auto mb-3 text-amber-300" size={32}/><h1 className="text-xl font-bold">Note not found</h1><p className="mt-2 text-slate-400">Choose a note from the Forex learning centre.</p><a href="/learn" className="mt-5 inline-flex rounded-lg bg-emerald-400 px-5 py-3 font-bold text-slate-950">Back to Forex Notes</a></div>}
      <p className="mt-5 text-center text-xs text-slate-500">DMA 26 · Educational material only. Trading involves risk.</p>
    </main>
  </div>
}
