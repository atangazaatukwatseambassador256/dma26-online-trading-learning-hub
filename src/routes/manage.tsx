import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, BookOpen, PenLine, Plus, Save } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { SiteFooter, SiteHeader } from '@/components/site-shell'
import { HubError, hubApi, type Note, type NoteSummary } from '@/lib/hub'

export const Route = createFileRoute('/manage')({ component: Manage })

type Listing = NoteSummary & { published: boolean }
type Draft = Omit<Note, 'id'> & { id?: string }
const blank: Draft = { title: '', category: '', summary: '', body: '', published: false }

function Manage() {
  const [items, setItems] = useState<Listing[] | null>(null)
  const [draft, setDraft] = useState<Draft | null>(null)
  const [busy, setBusy] = useState(true)
  const [message, setMessage] = useState('')
  const [problem, setProblem] = useState('')
  const [denied, setDenied] = useState(false)

  async function list() {
    setBusy(true)
    setProblem('')
    try { setItems(await hubApi<Listing[]>('?manage')) }
    catch (error) {
      if (error instanceof HubError) setDenied([401, 403].includes(error.status))
      setProblem(error instanceof HubError ? error.message : 'We couldn’t open the editor. Please try again.')
    } finally { setBusy(false) }
  }

  useEffect(() => { void list() }, [])

  async function edit(id: string) {
    setBusy(true)
    setMessage('')
    setProblem('')
    try { setDraft(await hubApi<Note>(`?manage&id=${encodeURIComponent(id)}`)) }
    catch (error) { setProblem(error instanceof HubError ? error.message : 'We couldn’t open this note. Please try again.') }
    finally { setBusy(false) }
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft) return
    setBusy(true)
    setProblem('')
    setMessage('')
    try {
      const { id } = await hubApi<{ id: string }>('', { action: 'save', note: draft })
      const { title, category, summary, published } = draft
      setItems((previous) => [{ id, title, category, summary, published }, ...(previous ?? []).filter((item) => item.id !== id)])
      setDraft(null)
      setMessage(published ? 'Note published. Students with an active pass can read it now.' : 'Draft saved. It isn’t visible to students.')
    } catch (error) { setProblem(error instanceof HubError ? error.message : 'We couldn’t save this note. Please try again.') }
    finally { setBusy(false) }
  }

  return <>
    <SiteHeader current="manage" member={Boolean(items)} />
    <main className="dma-workspace"><div className="dma-container dma-manage">
      <a className="dma-text-button" href="/account"><ArrowLeft size={16} /> Back to library</a>
      <div className="dma-workspace-head"><div><span className="dma-eyebrow"><PenLine size={15} /> OWNER TOOLS</span><h1>Manage notes</h1><p>Write your study materials, save drafts, and publish when you’re ready.</p></div>
        {items && !draft && <button type="button" className="dma-button dma-primary" disabled={busy} onClick={() => { setMessage(''); setProblem(''); setDraft(blank) }}><Plus size={17} /> New note</button>}</div>
      {problem && <p className="dma-notice dma-notice-error" role="alert">{problem}</p>}{message && <p className="dma-notice" role="status">{message}</p>}
      {draft ? <section className="dma-panel"><h2>{draft.id ? 'Edit note' : 'New note'}</h2><form onSubmit={save} className="dma-form"><fieldset disabled={busy}>
        <label>Title<input required maxLength={120} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></label>
        <label>Topic<input required maxLength={60} value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} /></label>{<p className="dma-field-help">For notes included in the paid Forex course, enter the topic exactly as <strong>Forex Trading</strong>. Students only see these notes after their Forex payment is confirmed.</p>}
        <label>Short summary<textarea required maxLength={300} rows={2} value={draft.summary} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} /></label>
        <label>Note text<textarea required maxLength={50000} rows={11} value={draft.body} onChange={(event) => setDraft({ ...draft, body: event.target.value })} aria-describedby="note-writing-help" /></label>
        <p className="dma-field-help" id="note-writing-help">Use a blank line between paragraphs. To create a heading, start a line with two number signs and a space (##), with a blank line before and after it.</p>
        <label className="dma-checkbox-label"><input type="checkbox" checked={draft.published} onChange={(event) => setDraft({ ...draft, published: event.target.checked })} /> Publish to the student library</label>
        <div className="dma-workspace-actions"><button type="submit" className="dma-button dma-primary"><Save size={16} /> {busy ? 'Saving…' : draft.published ? 'Save and publish' : 'Save as draft'}</button><button type="button" className="dma-button dma-outline" onClick={() => { setDraft(null); setProblem('') }}>Cancel</button></div>
      </fieldset></form></section>
      : items ? <section className="dma-panel"><div className="dma-panel-heading"><div><span className="dma-eyebrow">YOUR MATERIALS</span><h2>Notes and drafts</h2></div><span className="dma-panel-icon"><BookOpen size={22} /></span></div>
        {items.length ? <div className="dma-note-list">{items.map((item) => <button type="button" className="dma-note-row" key={item.id} disabled={busy} onClick={() => void edit(item.id)}><span><small>{item.category}</small><strong>{item.title}</strong></span><span className="dma-status">{item.published ? 'Published' : 'Draft'}</span><PenLine size={15} /></button>)}</div>
          : <div className="dma-empty"><h3>Start with your first note</h3><p>There is no sample content. Add your own material whenever you’re ready.</p></div>}
      </section> : busy ? <div className="dma-panel dma-loading" role="status">Opening the note editor…</div> : !denied && <button type="button" className="dma-button dma-outline" onClick={() => void list()}>Try again</button>}
    </div></main>
    <SiteFooter />
  </>
}
