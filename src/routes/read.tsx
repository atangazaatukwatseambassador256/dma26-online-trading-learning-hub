import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, BookOpen, ShieldCheck, Smartphone } from 'lucide-react'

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
  const pdfUrl = safeFile ? `${window.location.origin}/notes/${safeFile}` : ''
  const viewerUrl = pdfUrl
    ? `https://docs.google.com/gview?embedded=1&url=${encodeURIComponent(pdfUrl)}`
    : ''

  return <div className="min-h-screen bg-slate-950 text-slate-100">
    <header className="border-b border-white/10 bg-slate-950">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
        <a href="/" className="text-xl font-black text-white">DMA <span className="text-emerald-400">26</span><span className="ml-2 text-[10px] font-semibold tracking-widest text-slate-400">ONLINE TRADING LEARNING HUB</span></a>
        <a href="/learn" className="inline-flex shrink-0 items-center gap-2 text-sm text-slate-300 hover:text-white"><ArrowLeft size={16}/> All Forex Notes</a>
      </div>
    </header>
    <main className="mx-auto max-w-6xl px-3 py-5 sm:px-4 sm:py-8">
      <div className="mb-4 flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4 text-sm text-slate-300">
        <BookOpen className="mt-0.5 shrink-0 text-emerald-300" size={20}/>
        <div><p><b className="text-white">Read online.</b> This viewer is designed for phones, tablets, and computers. Download controls are not displayed in this embedded preview.</p>
          <p className="mt-2 text-xs text-slate-400">A stable internet connection is needed to load the note.</p>
        </div>
      </div>
      {safeFile ? <div className="overflow-hidden rounded-xl border border-white/10 bg-white">
        <iframe title="DMA 26 Forex study note" src={viewerUrl} className="h-[78vh] min-h-[520px] w-full bg-white sm:h-[82vh]" />
      </div> : <div className="rounded-xl border border-white/10 p-8 text-center"><ShieldCheck className="mx-auto mb-3 text-amber-300" size={32}/><h1 className="text-xl font-bold">Note not found</h1><p className="mt-2 text-slate-400">Choose a note from the Forex learning centre.</p><a href="/learn" className="mt-5 inline-flex rounded-lg bg-emerald-400 px-5 py-3 font-bold text-slate-950">Back to Forex Notes</a></div>}
      <div className="mt-5 flex items-start gap-2 rounded-xl border border-white/10 p-4 text-xs text-slate-400">
        <Smartphone className="shrink-0" size={16}/>
        <p>If the preview does not appear on your phone, refresh the page or try Chrome. The embedded viewer hides its download controls, but because the PDF files are publicly hosted, this is not complete download protection. Payment-controlled access will be added later.</p>
      </div>
      <p className="mt-5 text-center text-xs text-slate-500">DMA 26 · Educational material only. Trading involves risk.</p>
    </main>
  </div>
}
