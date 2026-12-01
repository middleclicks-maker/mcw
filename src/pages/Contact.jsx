import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Send,
  Youtube,
} from 'lucide-react'

import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { Section } from '../components/ui'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { contactInterests, contactRoles, site } from '../data/site'

const emptyForm = {
  name: '',
  email: '',
  role: '',
  interest: '',
  message: '',
}

export default function Contact() {
  useDocumentTitle(
    'Contact',
    'Invite MiddleClick to your school, explore learning hub admissions, or start a conversation about a college programme. We respond within 24 hours.',
  )

  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.'
    if (!form.role) next.role = 'Please select your role.'
    if (!form.interest) next.interest = 'Please select an interest.'
    if (form.message.trim().length < 10)
      next.message = 'A little more detail helps us respond usefully.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      document.querySelector('[data-error="true"]')?.focus?.()
      return
    }

    const subject = `MiddleClick enquiry — ${form.interest}`
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Role: ${form.role}`,
      `Interested in: ${form.interest}`,
      '',
      form.message,
    ].join('\n')

    // Frontend-only build: hand the enquiry to the visitor's mail client.
    // Swap this for Formspree / Netlify Forms / an API route when a backend exists.
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s bring future technology into every{' '}
            <span className="grad-text">classroom.</span>
          </>
        }
        description="Invite MiddleClick to your school, explore our learning hub, or start a conversation about a college programme."
        meta={
          <>
            <span className="chip">
              <Clock size={13} /> Response within 24 hours
            </span>
            <span className="chip">
              <MapPin size={13} /> Bhubaneswar, Odisha
            </span>
          </>
        }
      />

      <Section>
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            {/* Details */}
            <div>
              <h2 className="display text-2xl text-fg sm:text-3xl">
                Talk to the MiddleClick team
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                For partnerships, admissions and general enquiries. If you need an urgent
                school seminar, mention it in your message.
              </p>

              <div className="mt-7 space-y-3">
                <a
                  href={`mailto:${site.email}`}
                  className="card card-hover flex items-center gap-3 p-4"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-2 text-cyan-brand">
                    <Mail size={17} />
                  </span>
                  <span>
                    <span className="block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted">
                      Email
                    </span>
                    <span className="text-sm font-medium text-fg">{site.email}</span>
                  </span>
                </a>

                <div className="card flex items-center gap-3 p-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-2 text-cyan-brand">
                    <MapPin size={17} />
                  </span>
                  <span>
                    <span className="block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted">
                      Hub location
                    </span>
                    <span className="text-sm font-medium text-fg">{site.location}</span>
                  </span>
                </div>

                <a
                  href={site.channelUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="card card-hover flex items-center gap-3 p-4"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-2 text-red-500">
                    <Youtube size={17} />
                  </span>
                  <span>
                    <span className="block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted">
                      Learning channel
                    </span>
                    <span className="text-sm font-medium text-fg">
                      {site.channelName} · {site.channelHandle}
                    </span>
                  </span>
                </a>
              </div>

              <div className="mt-6 rounded-xl border border-line bg-surface-2 p-4">
                <p className="flex items-center gap-2 text-xs font-medium text-emerald-brand">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-brand" />
                  {site.responseTime}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Expanding from Bhubaneswar to Cuttack, Puri, Khordha and beyond.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/schools" className="btn btn-outline btn-sm">
                  For schools
                  <ArrowRight size={14} />
                </Link>
                <Link to="/colleges" className="btn btn-outline btn-sm">
                  For colleges
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Form */}
            <Reveal delay={80}>
              <div className="card p-6 sm:p-8">
                {sent ? (
                  <div className="flex min-h-[26rem] flex-col items-center justify-center text-center">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-brand/10 text-emerald-brand">
                      <CheckCircle2 size={28} />
                    </span>
                    <h3 className="display mt-5 text-2xl text-fg">Enquiry ready to send</h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                      Your email app should have opened with the message prepared. If it
                      didn&apos;t, email us directly at{' '}
                      <a
                        href={`mailto:${site.email}`}
                        className="font-medium text-cyan-brand underline decoration-cyan-brand/40 underline-offset-2"
                      >
                        {site.email}
                      </a>
                      .
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a href={`mailto:${site.email}`} className="btn btn-primary btn-sm">
                        <Mail size={14} />
                        Email us directly
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setForm(emptyForm)
                          setSent(false)
                        }}
                        className="btn btn-outline btn-sm"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <h3 className="font-display text-xl font-semibold text-fg">
                      Send us a message
                    </h3>
                    <p className="mt-1.5 text-sm text-muted">
                      Tell us what you&apos;re interested in — we&apos;ll take it from there.
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-fg">
                          Name <span className="text-cyan-brand">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          className="field"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={update('name')}
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                          data-error={!!errors.name}
                          autoComplete="name"
                        />
                        {errors.name && (
                          <p id="name-error" className="mt-1.5 text-[0.7rem] text-red-400">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-fg">
                          Email <span className="text-cyan-brand">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          className="field"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={update('email')}
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          data-error={!!errors.email}
                          autoComplete="email"
                        />
                        {errors.email && (
                          <p id="email-error" className="mt-1.5 text-[0.7rem] text-red-400">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="role" className="mb-1.5 block text-xs font-medium text-fg">
                          I am a <span className="text-cyan-brand">*</span>
                        </label>
                        <select
                          id="role"
                          name="role"
                          className="field"
                          value={form.role}
                          onChange={update('role')}
                          aria-invalid={!!errors.role}
                          aria-describedby={errors.role ? 'role-error' : undefined}
                          data-error={!!errors.role}
                        >
                          <option value="">Select your role</option>
                          {contactRoles.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                        {errors.role && (
                          <p id="role-error" className="mt-1.5 text-[0.7rem] text-red-400">
                            {errors.role}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="interest"
                          className="mb-1.5 block text-xs font-medium text-fg"
                        >
                          I&apos;m interested in <span className="text-cyan-brand">*</span>
                        </label>
                        <select
                          id="interest"
                          name="interest"
                          className="field"
                          value={form.interest}
                          onChange={update('interest')}
                          aria-invalid={!!errors.interest}
                          aria-describedby={errors.interest ? 'interest-error' : undefined}
                          data-error={!!errors.interest}
                        >
                          <option value="">Select your interest</option>
                          {contactInterests.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                        {errors.interest && (
                          <p id="interest-error" className="mt-1.5 text-[0.7rem] text-red-400">
                            {errors.interest}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4">
                      <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-fg">
                        Message <span className="text-cyan-brand">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        className="field resize-y"
                        placeholder="Tell us about your school, college, or the student's class and interests…"
                        value={form.message}
                        onChange={update('message')}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        data-error={!!errors.message}
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-1.5 text-[0.7rem] text-red-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button type="submit" className="btn btn-primary mt-5 w-full sm:w-auto">
                      <Send size={15} />
                      Send Enquiry
                    </button>

                    <p className="mt-4 text-[0.68rem] leading-relaxed text-muted">
                      By submitting, you agree to be contacted by the MiddleClick team. This
                      site is frontend-only — your enquiry opens in your email client.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  )
}
