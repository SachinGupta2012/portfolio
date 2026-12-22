import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import { profile } from './data'
import { Heading } from './Projects'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [accessKey, setAccessKey] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'accepted' | 'failed' | 'invalid'>(
    'idle',
  )
  const direct = Boolean(accessKey)
  useEffect(() => {
    // Static hosts can serve the public form key alongside the site.
    // A missing or unavailable config leaves the draft actions usable.
    const controller = new AbortController()
    fetch('./contact.json', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((config) => {
        if (typeof config?.web3formsAccessKey === 'string') {
          setAccessKey(config.web3formsAccessKey.trim())
        }
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.prompt('Copy my email address', profile.email)
    }
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    const data = new FormData(form)
    const field = (key: string) => String(data.get(key) ?? '').trim()
    const name = field('name'),
      email = field('email'),
      subject = field('subject'),
      message = field('message')
    if (!name || !email || !subject || !message || field('website')) {
      setStatus('invalid')
      return
    }
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const action = button?.value || (direct ? 'send' : 'gmail')
    if (action !== 'send') {
      const body = [message, '', name, email].join('\r\n')
      if (action === 'gmail') {
        const params = new URLSearchParams({
          view: 'cm',
          fs: '1',
          to: profile.email,
          su: subject,
          body,
        })
        window.open('https://mail.google.com/mail/?' + params, '_blank', 'noopener,noreferrer')
      } else {
        window.location.href =
          'mailto:' +
          profile.email +
          '?subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(body)
      }
      return
    }

    const payload = new FormData()
    payload.set('access_key', accessKey)
    payload.set('name', name)
    payload.set('email', email)
    payload.set('subject', 'Portfolio · ' + subject)
    payload.set('message', message)
    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
        signal: AbortSignal.timeout(12_000),
        credentials: 'omit',
      })
      if (!response.ok || (await response.json()).success !== true) {
        setStatus('failed')
        return
      }
      setStatus('accepted')
      form.reset()
    } catch {
      setStatus('failed')
    }
  }
  return (
    <section className="section wrap contact-grid" id="contact">
      <div>
        <Heading>Get in Touch</Heading>
        <p className="my-5">
          Have a role in AI, software engineering or data science in mind? Tell me about your team
          or the problem you’re working on.
        </p>
        <div className="flex items-center gap-3">
          <a className="email" href={'mailto:' + profile.email}>
            {profile.email}
            <ArrowUpRight />
          </a>
          <button
            className="copy"
            onClick={copy}
            aria-label={copied ? 'Email copied' : 'Copy email'}
          >
            {copied ? <Check /> : <Copy />}
          </button>
        </div>
        <div className="flex gap-6 mt-8">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </div>
      <form
        className="contact-form"
        method="post"
        onSubmit={submit}
        onChange={() => setStatus('idle')}
      >
        <fieldset disabled={status === 'sending'}>
          <div className="grid sm:grid-cols-2 gap-4">
            <label>
              Name
              <input
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
                maxLength={80}
              />
            </label>
            <label>
              Email
              <input
                name="email"
                autoComplete="email"
                type="email"
                placeholder="you@example.com"
                required
                maxLength={254}
              />
            </label>
          </div>
          <input name="website" hidden tabIndex={-1} autoComplete="off" />
          <label>
            Subject
            <input name="subject" placeholder="What’s this about?" required maxLength={120} />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={4}
              placeholder="Write your message…"
              required
              maxLength={3000}
            />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            {direct && (
              <button type="submit" value="send" className="btn solid">
                {status === 'sending'
                  ? 'Sending…'
                  : status === 'failed'
                    ? 'Retry sending'
                    : 'Send message'}{' '}
                <Send size={16} />
              </button>
            )}
            {(!direct || status === 'failed') && (
              <>
                <button type="submit" value="gmail" className={direct ? 'btn' : 'btn solid'}>
                  Compose in Gmail <ArrowUpRight size={17} />
                </button>
                <button type="submit" value="mail" className="btn">
                  Use email app
                </button>
              </>
            )}
          </div>
        </fieldset>
        <div aria-live="polite" className="feedback">
          {status === 'accepted' && 'Thank you for reaching out. I’ll get back to you as soon as possible.'}
          {status === 'invalid' && 'Please complete all fields.'}
        </div>
      </form>
    </section>
  )
}
