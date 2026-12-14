'use client'

import { useState, useEffect, type FormEvent } from 'react'
import { services } from '@/lib/services'
import { Arrow } from './Brand'

const preview = process.env.NEXT_PUBLIC_PREVIEW_ONLY === 'true'
export default function ContactForm() {
  const [topic, setTopic] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle',
  )
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('service')
    setTopic(services.find((s) => s.slug === requested)?.slug ?? '')
  }, [])
  const service = services.find((s) => s.slug === topic)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (preview || status === 'sending') return
    const form = new FormData(e.currentTarget)
    setStatus('sending')
    try {
      const result = await fetch('/api/form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(form),
          message:
            (service?.title ?? 'General inquiry') + '\n' + form.get('message'),
        }),
      })
      setStatus(result.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }
  if (status === 'sent')
    return (
      <div className="inquiry" role="status">
        <h2 className="text-2xl font-semibold">Thanks for getting in touch.</h2>
        <p className="mt-3">
          We received your project details and will follow up soon.
        </p>
      </div>
    )
  return (
    <form className="inquiry" onSubmit={submit}>
      <label>
        Name
        <input
          name="name"
          required
          autoComplete="name"
          maxLength={80}
          pattern=".*\S.*"
        />
      </label>
      <label>
        Work email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={150}
        />
      </label>
      <label>
        Company <small>(optional)</small>
        <input name="company" autoComplete="organization" maxLength={100} />
      </label>
      <label>
        Phone <small>(optional)</small>
        <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
      </label>
      <label>
        Area of interest
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="">Help me decide</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        Project details
        <textarea
          name="message"
          required
          maxLength={1200}
          placeholder={
            service?.question ?? 'Which steps take the most engineering time?'
          }
        />
      </label>
      <label>
        Estimated budget <small>(optional)</small>
        <select name="budget">
          <option>Not sure yet</option>
          <option>Under $25K</option>
          <option>$25K – $50K</option>
          <option>$50K – $100K</option>
          <option>$100K – $150K</option>
          <option>More than $150K</option>
        </select>
      </label>
      <button
        type="submit"
        className="action orange disabled:opacity-65"
        disabled={preview || status === 'sending'}
      >
        {status === 'sending' ? 'Sending…' : 'Send inquiry'}
        <Arrow direction="out" />
      </button>
      {preview && (
        <p className="mt-3 text-sm">Private preview · Sending is disabled.</p>
      )}
      {status === 'error' && (
        <p role="alert" className="mt-3 text-red-700">
          We couldn’t send your inquiry. Please try again.
        </p>
      )}
    </form>
  )
}
