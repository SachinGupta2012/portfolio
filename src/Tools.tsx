import { useState, type ReactNode } from 'react'
import { Printer, SquareTerminal } from 'lucide-react'
import { profile, sections, projects, skills, work, education } from './data'

export function Terminal({ close, resume }: { close: () => void; resume: () => void }) {
  const [query, setQuery] = useState('')
  const [output, setOutput] = useState<ReactNode>(null)
  const [history, setHistory] = useState<string[]>([])
  const [index, setIndex] = useState(0)
  const commands: Record<string, [string, () => void]> = {}
  for (const name of sections) {
    const slug = name.toLowerCase()
    commands[slug] = [
      'Go to ' + name,
      () => {
        close()
        requestAnimationFrame(() => {
          location.hash = slug
          document.getElementById(slug)?.scrollIntoView()
        })
      },
    ]
  }
  commands.resume = ['View résumé', resume]
  commands.skills = [
    'List technologies',
    () =>
      setOutput(
        skills.map(([k, ...v]) => (
          <div key={k}>
            {k} · {v.join(', ')}
          </div>
        )),
      ),
  ]
  commands.whoami = [
    'Show profile',
    () => setOutput(profile.name + ' · ' + profile.role + ' · ' + profile.city),
  ]
  commands.github = [
    'Open GitHub',
    () => window.open(profile.github, '_blank', 'noopener,noreferrer'),
  ]
  commands.linkedin = [
    'Open LinkedIn',
    () => window.open(profile.linkedin, '_blank', 'noopener,noreferrer'),
  ]
  commands.email = [
    'Show email',
    () => setOutput(<a href={'mailto:' + profile.email}>{profile.email}</a>),
  ]
  commands.help = [
    'Show instructions',
    () =>
      setOutput(
        'Type a command and press Enter, or select one below. Use ↑ and ↓ for history. Esc closes the terminal.',
      ),
  ]
  commands.clear = [
    'Clear terminal',
    () => {
      setOutput(null)
      setHistory([])
      setIndex(0)
    },
  ]
  const input = query.trim().toLowerCase()
  const matches = Object.keys(commands).filter((k) => k.startsWith(input))
  function run(key = matches[0]) {
    if (!key) {
      setOutput('Unknown command. Type help to see commands.')
      setQuery('')
      return
    }
    setHistory([...history, key])
    setIndex(history.length + 1)
    setQuery('')
    commands[key][1]()
  }
  return (
    <div className="terminal">
      <h3 className="flex items-center gap-3" id="dialog-title">
        <SquareTerminal />
        Portfolio terminal
      </h3>
      <label className="flex items-center gap-3">
        ~ $
        <input
          autoComplete="off"
          aria-label="Command"
          placeholder="Type a command or select below"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && input) run()
            if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
              e.preventDefault()
              const pos = Math.min(
                history.length,
                Math.max(0, index + (e.key === 'ArrowUp' ? -1 : 1)),
              )
              setIndex(pos)
              setQuery(history[pos] || '')
            }
          }}
        />
      </label>
      <div role="status">{output}</div>
      <div className="options">
        {matches.map((k) => (
          <button key={k} onClick={() => run(k)}>
            {k}
            <span>{commands[k][0]}</span>
          </button>
        ))}
        {!matches.length && <p>No matching commands</p>}
      </div>
    </div>
  )
}

export function Resume() {
  return (
    <div className="resume">
      <h2 id="dialog-title">{profile.name}</h2>
      <h3>
        {profile.role} · {profile.city}
      </h3>
      <p>
        <a href={'mailto:' + profile.email}>{profile.email}</a> ·{' '}
        <a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a>
      </p>
      <h4>Experience</h4>
      {work.map((job) => (
        <p key={job.company}>
          <b>
            {job.title} · {job.company}
          </b>{' '}
          · {job.period}
          <br />
          {job.points[0]}
        </p>
      ))}
      <h4>Selected projects</h4>
      {projects.map((p) => (
        <p key={p.id}>
          <b>{p.source ? <a href={p.source}>{p.title} ↗</a> : p.title}</b> · {p.summary}{' '}
          {p.metrics[0].join(' ')}.
        </p>
      ))}
      <h4>Technical skills</h4>
      {skills.map(([k, ...v]) => (
        <p key={k}>
          <b>{k}</b> · {v.join(', ')}
        </p>
      ))}
      <h4>Education</h4>
      {education.map((item) => (
        <p key={item.school}>
          {item.course} · {item.school}, {item.location} · {item.year} · {item.score}
        </p>
      ))}
      <button className="btn solid mt-6" onClick={() => window.print()}>
        <Printer size={18} /> Print / Save PDF
      </button>
    </div>
  )
}
