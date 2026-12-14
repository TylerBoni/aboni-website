'use client'

import { useState, type FormEvent } from 'react'
import { Arrow } from './Brand'
const preview = process.env.NEXT_PUBLIC_PREVIEW_ONLY === 'true'

export default function Newsletter() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle',
  )
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (preview || status === 'sending') return
    const email = new FormData(e.currentTarget).get('email')
    setStatus('sending')
    try {
      const result = await fetch('/api/form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Newsletter',
          email,
          message: 'NEWSLETTER SIGNUP',
        }),
      })
      setStatus(result.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }
  return (
    <form onSubmit={submit}>
      <h2 className="font-semibold">Engineering notes by email</h2>
      <p className="text-sm">Get practical guides to CAD automation and AI.</p>
      {status !== 'sent' ? (
        <div className="mt-4 flex border-b border-neutral-400">
          <input
            className="min-w-0 flex-1 py-3"
            type="email"
            name="email"
            placeholder="Work email"
            required
            autoComplete="email"
            aria-label="Newsletter email"
          />
          <button
            className="w-10"
            disabled={preview || status === 'sending'}
            aria-label="Subscribe"
          >
            <Arrow />
          </button>
        </div>
      ) : (
        <p role="status">Thanks for signing up.</p>
      )}
      {preview && <p className="text-sm">Signups disabled in preview.</p>}
      {status === 'error' && (
        <p role="alert">Unable to sign up. Please try again.</p>
      )}
    </form>
  )
}
