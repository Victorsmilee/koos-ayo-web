'use client'

import { useState } from 'react'
import { therapistEmailOpened } from '@/lib/events'
import { CONTACT_EMAIL } from '@/lib/nav'
import { ctaClass } from '@/components/ui/button'

/**
 * Two lightweight, privacy-first interest forms for the upcoming Certified
 * Therapist Directory:
 * 1. People looking for vetted licensed relationship therapists in their region.
 * 2. Certified relationship therapists interested in applying.
 *
 * Counts only that the email was opened, by role (never names, emails, or text)
 * and builds a prefilled mailto handoff to hello@koos-ayo.com so personal
 * inquiries never pass through a third-party form broker.
 */
export default function TherapistInterestForms() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <SeekerForm />
      <TherapistForm />
    </div>
  )
}

function SeekerForm() {
  const [region, setRegion] = useState('')
  const [language, setLanguage] = useState('')
  const [format, setFormat] = useState('Online or in person')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!region.trim()) {
      setError('Please enter your country or city so we know where to prioritise.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    'Therapist Directory interest (looking for a therapist)',
  )}&body=${encodeURIComponent(
    `Country or region: ${region.trim()}\nPreferred language: ${language.trim() || 'English'}\nPreferred format: ${format}\n\nPlease let me know when vetted licensed therapists are available in my region.`,
  )}`

  return (
    <div className="rounded-koos-lg border border-line bg-surface p-6 shadow-koos-card sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
        For individuals and couples
      </p>
      <h2 className="mt-2 font-serif text-2xl font-medium leading-tight text-ink">
        Request vetted therapists in your region
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Tell us where you are based and which language you prefer so we know
        where to verify licensed therapists first.
      </p>

      {submitted ? (
        <div
          role="status"
          className="mt-6 rounded-koos border border-accent/40 bg-accent-soft p-5"
        >
          <p className="text-sm font-semibold text-ink">
            Not sent yet. Open the email and press send.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            To keep personal inquiries off third-party form processors, your
            note is prepared as a direct email to {CONTACT_EMAIL}.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={mailtoHref}
              onClick={() => therapistEmailOpened('seeker')}
              className={ctaClass('primary')}
            >
              Send request via email
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-sm font-semibold text-accent underline underline-offset-4"
            >
              Edit details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="seeker-region"
              className="block text-sm font-medium text-ink"
            >
              Country or city
            </label>
            <input
              id="seeker-region"
              type="text"
              required
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              placeholder="For example: Estonia, United Kingdom, Germany"
              className="mt-1.5 w-full rounded-koos border border-control-line bg-raised px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="seeker-language"
              className="block text-sm font-medium text-ink"
            >
              Preferred language
            </label>
            <input
              id="seeker-language"
              type="text"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              placeholder="For example: English, Estonian, Spanish"
              className="mt-1.5 w-full rounded-koos border border-control-line bg-raised px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="seeker-format"
              className="block text-sm font-medium text-ink"
            >
              Session preference
            </label>
            {/* Same arrow treatment as the safety country field: our chevron,
                and a lane reserved for it so no option label runs under it. */}
            <div className="relative mt-1.5">
              <select
                id="seeker-format"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="w-full appearance-none rounded-koos border border-control-line bg-raised py-2.5 pl-3.5 pr-10 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
              >
                <option value="Online or in person">Online or in person</option>
                <option value="Online video sessions">
                  Online video sessions
                </option>
                <option value="In-person sessions">In-person sessions</option>
              </select>
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                fill="none"
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              >
                <path
                  d="M4 6.25L8 10.25L12 6.25"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {error ? (
            <p role="alert" className="text-sm font-medium text-rose">
              {error}
            </p>
          ) : null}

          <button type="submit" className={ctaClass('primary', 'w-full')}>
            Prepare regional request
          </button>
        </form>
      )}
    </div>
  )
}

function TherapistForm() {
  const [name, setName] = useState('')
  const [credential, setCredential] = useState('')
  const [region, setRegion] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !credential.trim() || !region.trim()) {
      setError('Please fill in your name, licence or accrediting body, and region.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    'Certified Therapist Directory application interest',
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nLicence or accrediting body: ${credential.trim()}\nCountry or region of practice: ${region.trim()}\n\nI am interested in applying when the KooS Certified Therapist Directory opens.`,
  )}`

  return (
    <div className="rounded-koos-lg border border-line bg-surface p-6 shadow-koos-card sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
        For licensed clinicians
      </p>
      <h2 className="mt-2 font-serif text-2xl font-medium leading-tight text-ink">
        Apply for the future therapist directory
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        If you are a licensed relationship therapist, couples counsellor, or
        registered practitioner, share your practice details to hear when
        verification opens.
      </p>

      {submitted ? (
        <div
          role="status"
          className="mt-6 rounded-koos border border-accent/40 bg-accent-soft p-5"
        >
          <p className="text-sm font-semibold text-ink">
            Not sent yet. Open the email to {CONTACT_EMAIL} and press send.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            We review practitioner inquiries directly and verify licensing
            credentials before any directory listing goes live.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={mailtoHref}
              onClick={() => therapistEmailOpened('therapist')}
              className={ctaClass('primary')}
            >
              Send application via email
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-sm font-semibold text-accent underline underline-offset-4"
            >
              Edit details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="therapist-name"
              className="block text-sm font-medium text-ink"
            >
              Full name
            </label>
            <input
              id="therapist-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-koos border border-control-line bg-raised px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="therapist-credential"
              className="block text-sm font-medium text-ink"
            >
              Licence or accrediting body
            </label>
            <input
              id="therapist-credential"
              type="text"
              required
              value={credential}
              onChange={(e) => setCredential(e.target.value)}
              placeholder="For example: BACP, UKCP, LMFT, EFTA, regional register"
              className="mt-1.5 w-full rounded-koos border border-control-line bg-raised px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="therapist-region"
              className="block text-sm font-medium text-ink"
            >
              Country or region where you are licensed
            </label>
            <input
              id="therapist-region"
              type="text"
              required
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              placeholder="Country, state, or region"
              className="mt-1.5 w-full rounded-koos border border-control-line bg-raised px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </div>

          {error ? (
            <p role="alert" className="text-sm font-medium text-rose">
              {error}
            </p>
          ) : null}

          <button type="submit" className={ctaClass('secondary', 'w-full')}>
            Prepare clinician inquiry
          </button>
        </form>
      )}
    </div>
  )
}
