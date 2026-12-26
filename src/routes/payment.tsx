import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState, type CSSProperties, type FormEvent } from 'react'

export const Route = createFileRoute('/payment')({ component: PaymentPage })

const opportunities = [
  { id: 'social-media', title: 'Social Media Management', fee: 34500 },
  { id: 'video-editing', title: 'Short-form Video Editing', fee: 29500 },
  { id: 'website-creation', title: 'Website Creation', fee: 59500 },
  { id: 'virtual-assistant', title: 'Virtual Assistant', fee: 39500 },
  { id: 'graphic-design', title: 'Graphic Design', fee: 19500 },
  { id: 'customer-support', title: 'Online Customer Support', fee: 39500 },
  { id: 'affiliate', title: 'Affiliate Marketing', fee: 34500 },
  { id: 'digital-products', title: 'Digital Products', fee: 44500 },
  { id: 'tutoring', title: 'Online Tutoring', fee: 19500 },
  { id: 'cv-writing', title: 'CV and Resume Writing', fee: 22500 },
  { id: 'online-research', title: 'Online Research', fee: 24500 },
  { id: 'content-writing', title: 'Content Writing', fee: 29500 },
  { id: 'foreign-chatting', title: 'Foreign Chatting', fee: 39500 },
  { id: 'online-surveys', title: 'Online Surveys', fee: 19500 },
  { id: 'data-entry', title: 'Data Entry', fee: 24500 },
  { id: 'transcription', title: 'Transcription', fee: 29500 },
  { id: 'website-app-testing', title: 'Website and App Testing', fee: 29500 },
  { id: 'branding', title: 'Branding Services', fee: 34500 },
  { id: 'influencer-marketing', title: 'Influencer Marketing', fee: 39500 },
  { id: 'podcasting', title: 'Podcast Production', fee: 39500 },
  { id: 'voice-over', title: 'Voice-over Work', fee: 29500 },
  { id: 'meme-entertainment', title: 'Meme and Entertainment Pages', fee: 29500 },
  { id: 'gaming-streaming', title: 'Gaming and Live Streaming', fee: 39500 },
  { id: 'e-commerce', title: 'E-commerce', fee: 44500 },
  { id: 'dropshipping', title: 'Dropshipping', fee: 44500 },
  { id: 'online-courses', title: 'Online Courses', fee: 39500 },
  { id: 'photography', title: 'Photography', fee: 29500 },
  { id: 'print-on-demand', title: 'Print-on-Demand', fee: 39500 },
  { id: 'blogging', title: 'Blogging', fee: 34500 },
  { id: 'paid-newsletters', title: 'Paid Newsletters', fee: 34500 },
  { id: 'ai-automation', title: 'AI Automation Services', fee: 59500 },
  { id: 'cybersecurity', title: 'Cybersecurity Services', fee: 79500 },
  { id: 'chatbot-creation', title: 'Chatbot Creation', fee: 59500 },
  { id: 'seo', title: 'Search Engine Optimisation (SEO)', fee: 44500 },
  { id: 'forex', title: 'Forex Trading', fee: 44500 },
  { id: 'cryptocurrency', title: 'Cryptocurrency', fee: 44500 },
  { id: 'binary-options', title: 'Binary Options', fee: 44500 },
  { id: 'other-online-trading', title: 'Other Online Trading Businesses', fee: 49500 },
  { id: 'youtube-content', title: 'YouTube Content Creation', fee: 39500 },
  { id: 'online-business', title: 'Other Online Businesses', fee: 49500 },
]

const receivingNumber = '0794921454'
const recipientName = 'Agaba Shillah'

function PaymentPage() {
  const [jobId, setJobId] = useState(opportunities[0].id)
  const [registration, setRegistration] = useState<{ fullName: string; username: string; email: string; phone: string } | null>(null)
  const [method, setMethod] = useState<'MTN' | 'Airtel'>('MTN')
  const [transactionId, setTransactionId] = useState('')
  const [payerPhone, setPayerPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setJobId(params.get('job') || opportunities[0].id)
    try {
      const saved = sessionStorage.getItem('dma26-registration')
      if (saved) setRegistration(JSON.parse(saved))
    } catch {
      // Registration details may not be available in this browser session.
    }
  }, [])

  const job = opportunities.find((item) => item.id === jobId) || opportunities[0]
  const amount = job.fee.toLocaleString('en-US')

  function submitTransaction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const paymentSubmission = {
      applicant: registration?.fullName || '',
      email: registration?.email || '',
      jobId: job.id,
      jobTitle: job.title,
      amount: job.fee,
      method,
      receivingNumber,
      recipientName,
      payerPhone,
      transactionId: transactionId.trim(),
      status: 'Pending manual verification',
      submittedAt: new Date().toISOString(),
    }
    try {
      sessionStorage.setItem('dma26-payment-submission', JSON.stringify(paymentSubmission))
      setSubmitted(true)
    } catch {
      setSubmitted(false)
      window.alert('Your browser could not save these details. Please try again.')
    }
  }

  return (
    <main style={{ minHeight: '100vh', background: '#071321', color: '#e8eef8', padding: '28px 16px', fontFamily: 'inherit' }}>
      <div style={{ maxWidth: 720, margin: 'auto' }}>
        <a href={'/register?job=' + job.id} style={{ color: '#e8c77e', textDecoration: 'none' }}>← Back to registration</a>
        <section style={{ marginTop: 20, padding: 26, borderRadius: 18, background: '#0d1d2d', border: '1px solid #263b50' }}>
          <p style={{ color: '#e8c77e', fontWeight: 900, letterSpacing: 1 }}>WORLDWIDE OPPORTUNITIES · MANUAL REGISTRATION PAYMENT</p>
          <h1 style={{ marginBottom: 8 }}>{job.title}</h1>
          <p style={{ fontSize: 32, color: '#e8c77e', fontWeight: 900, margin: '8px 0' }}>UGX {amount}</p>
          <p style={{ color: '#b8c7d8', lineHeight: 1.8 }}>Pay UGX {amount} for {job.title} for registration, learning, practical experience and Direct Job Provision.</p>

          {registration ? (
            <div style={{ padding: 15, background: '#102438', borderRadius: 10, lineHeight: 1.8 }}>
              <b>Applicant details</b><br />
              Name: {registration.fullName}<br />
              Username: {registration.username}<br />
              Email: {registration.email}<br />
              Phone: {registration.phone}
            </div>
          ) : (
            <p style={{ color: '#ffcf8b' }}>Registration details are not available in this browser session. Please return to registration and submit the form again.</p>
          )}

          <h2 style={{ marginTop: 28, color: '#f2d99d' }}>MTN Mobile Money</h2>
          <ol style={{ color: '#d4dfeb', lineHeight: 1.9, paddingLeft: 22 }}>
            <li>Dial <b>*165#</b> on your MTN line.</li>
            <li>Select <b>Send Money</b>.</li>
            <li>Choose the option to send money to a mobile number.</li>
            <li>Enter <b>{receivingNumber}</b>.</li>
            <li>Check that the recipient name displayed is <b>{recipientName}</b>.</li>
            <li>Enter <b>UGX {amount}</b>.</li>
            <li>Review the details and confirm using your MTN Mobile Money PIN.</li>
            <li>Wait for the payment confirmation SMS, then copy the transaction ID.</li>
          </ol>

          <div style={{ borderTop: '1px solid #294057', marginTop: 22, paddingTop: 8 }}>
            <h2 style={{ color: '#f2d99d' }}>Airtel Money</h2>
            <ol style={{ color: '#d4dfeb', lineHeight: 1.9, paddingLeft: 22 }}>
              <li>Dial <b>*185#</b> on your Airtel line.</li>
              <li>Select <b>Send Money</b>.</li>
              <li>Choose the option to send money to a mobile number.</li>
              <li>Enter <b>{receivingNumber}</b>.</li>
              <li>Check that the recipient name displayed is <b>{recipientName}</b>.</li>
              <li>Enter <b>UGX {amount}</b>.</li>
              <li>Review the details and confirm using your Airtel Money PIN.</li>
              <li>Wait for the payment confirmation SMS, then copy the transaction ID.</li>
            </ol>
          </div>

          <div style={{ marginTop: 22, padding: 15, border: '1px solid #806b3e', borderRadius: 10, color: '#f2d99d', lineHeight: 1.7 }}>
            <b>Receiving details for both networks</b><br />
            Number: <b>{receivingNumber}</b><br />
            Recipient name: <b>{recipientName}</b><br />
            Always verify that the number and recipient name match before confirming. Do not proceed if the details shown by your mobile-money provider are different.
          </div>

          <h2 style={{ marginTop: 28 }}>Submit your payment transaction ID</h2>
          {submitted ? (
            <div role="status" style={{ padding: 16, borderRadius: 10, background: '#123b32', color: '#c9f5df', lineHeight: 1.7 }}>
              <b>Submission saved on this device — Pending manual verification.</b><br />
              Your transaction ID has been recorded in this browser session. This page does not yet send it to a Worldwide Opportunities administrator; secure server-side submission and an admin approval dashboard still need to be connected.
            </div>
          ) : (
            <form onSubmit={submitTransaction} style={{ display: 'grid', gap: 13 }}>
              <label style={{ display: 'grid', gap: 7 }}>Payment method
                <select value={method} onChange={(event) => setMethod(event.target.value as 'MTN' | 'Airtel')} style={fieldStyle}>
                  <option value="MTN">MTN Mobile Money</option>
                  <option value="Airtel">Airtel Money</option>
                </select>
              </label>
              <label style={{ display: 'grid', gap: 7 }}>Phone number used to pay
                <input required value={payerPhone} onChange={(event) => setPayerPhone(event.target.value)} placeholder="Enter the paying phone number" style={fieldStyle} />
              </label>
              <label style={{ display: 'grid', gap: 7 }}>Mobile Money transaction ID
                <input required value={transactionId} onChange={(event) => setTransactionId(event.target.value)} placeholder="Enter the transaction ID from the SMS" style={fieldStyle} />
              </label>
              <button type="submit" style={{ padding: '14px 18px', border: 0, borderRadius: 9, background: '#e8c77e', color: '#071321', fontWeight: 900, cursor: 'pointer' }}>Submit transaction for approval</button>
            </form>
          )}
          <p style={{ color: '#91a5ba', fontSize: 12, lineHeight: 1.7, marginTop: 18 }}>Submitting a transaction ID does not mean payment is approved. Worldwide Opportunities must verify the payment against the actual mobile-money confirmation before marking registration as paid. Income and trading results are not guaranteed.</p>
        </section>
      </div>
    </main>
  )
}

const fieldStyle: CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '12px 13px',
  borderRadius: 8,
  border: '1px solid #38516a',
  background: '#071321',
  color: '#e8eef8',
  font: 'inherit',
}
