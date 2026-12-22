import { Contact } from './Contact'
import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  SquareTerminal,
  Terminal as Prompt,
  X,
} from 'lucide-react'
import { profile, sections, skills, work, education, type Project } from './data'
import { NeuralField } from './NeuralField'
import { CaseStudy, Heading, Projects } from './Projects'
import { Terminal, Resume } from './Tools'
import './style.css'

function Brand() {
  return (
    <a href="#home" className="brand flex items-center" aria-label="Sachin home">
      <Prompt strokeWidth={2.8} />
      sachin<span>.dev</span>
    </a>
  )
}

function Header({ terminal }: { terminal: () => void }) {
  const [active, setActive] = useState('Home')
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    function update() {
      const bottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 3
      const current = sections.filter(
        (s) =>
          document.getElementById(s.toLowerCase())!.getBoundingClientRect().top <
          innerHeight * 0.32,
      )
      setActive(bottom ? 'Contact' : current.at(-1) || 'Home')
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('keydown', escape)
    }
  }, [])
  return (
    <header>
      <div
        className="wrap flex justify-between items-center"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setMenu(false)
        }}
      >
        <Brand />
        <nav id="nav" className={menu ? 'open' : ''}>
          {sections.map((s) => (
            <a
              key={s}
              href={'#' + s.toLowerCase()}
              aria-current={active === s ? 'location' : undefined}
            >
              {s}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button
            className="terminal-trigger"
            onClick={() => {
              setMenu(false)
              terminal()
            }}
          >
            <SquareTerminal size={17} /> Terminal{' '}
            <kbd>{/Mac/.test(navigator.platform) ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <button
            className="hamburger"
            aria-label="Toggle navigation"
            aria-expanded={menu}
            aria-controls="nav"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
function Social() {
  return (
    <div className="social flex items-center gap-5">
      <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer">
        <Github />
      </a>
      <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer">
        <Linkedin />
      </a>
      <a aria-label="Email Sachin" href={'mailto:' + profile.email}>
        <Mail />
      </a>
    </div>
  )
}

function Hero() {
  return (
    <section id="home">
      <div className="hero wrap grid items-center">
        <div className="intro">
          <div className="available flex items-center gap-3">
            <i />
            Available for full-time roles
          </div>
          <h1>
            {profile.name}
            <span>.</span>
          </h1>
          <div className="role">
            {profile.role.split(' | ').map((label, i) => (
              <span key={label}>
                {i > 0 && <b> | </b>}
                {label}
              </span>
            ))}
          </div>
          <p>
            I build and deploy AI applications, from search tools that cite their sources to models
            that forecast trends in time series.
          </p>
          <div className="details flex items-center">
            <Social />
            <span className="location flex gap-2 items-center">
              <MapPin size={16} />
              {profile.city}
            </span>
          </div>
        </div>
        <NeuralField />
      </div>
    </section>
  )
}

function Editor() {
  const [tab, setTab] = useState(0)
  const lines =
    tab === 0
      ? [
          'class Sachin:',
          '    degree = "B.Tech in Computer Science"',
          '    focus = "AI & Data Science"',
          '    based_in = "Jaipur, India"',
          '    languages = ["Python", "SQL"]',
          '',
          '    def build(self, data):',
          '        model = self.train(data)',
          '        return self.deploy(model)',
        ]
      : JSON.stringify(
          Object.fromEntries(skills.map(([key, ...items]) => [key, items])),
          null,
          2,
        ).split('\n')
  return (
    <div className="editor">
      <div className="flex items-center">
        <i />
        <i />
        <i />
        {['sachin.py', 'stack.json'].map((t, i) => (
          <button key={t} aria-pressed={i === tab} onClick={() => setTab(i)}>
            {t}
          </button>
        ))}
      </div>
      <pre
        key={tab}
        tabIndex={0}
        aria-label={tab === 0 ? 'Python profile' : 'Technology stack JSON'}
      >
        {lines.map((line, i) => (
          <div key={i}>
            <span aria-hidden="true">{i + 1}</span>
            {line
              .split(/("[^"]*"|\b(?:class|def|return|self|Sachin|build|train|deploy)\b)/g)
              .map((word, k) => (
                <code
                  key={k}
                  className={
                    k % 2 === 0
                      ? ''
                      : word.startsWith('"')
                        ? 'string'
                        : /^(class|def|return|self)$/.test(word)
                          ? 'keyword'
                          : 'method'
                  }
                >
                  {word}
                </code>
              ))}
          </div>
        ))}
      </pre>
    </div>
  )
}

function About() {
  return (
    <section className="section wrap" id="about">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <Heading>About Me</Heading>
          <p className="mt-5">
            Hi, I’m Sachin. I studied Computer Science at Poornima University, specializing in AI
            and Data Science. I’m especially interested in deep learning, large language models and
            what it takes to get a model working in a real application.
          </p>
          <p className="mt-4">
            I build full-stack applications, design APIs and optimize databases. I also set up CI/CD
            pipelines to test and deploy the systems I build.
          </p>
        </div>
        <Editor />
      </div>
      <div className="stack grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map(([name, ...tools]) => (
          <div key={name}>
            <h3>{name}</h3>
            <p>{tools.join(' · ')}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section wrap" id="experience">
      <Heading>Experience & Education</Heading>
      <div className="timeline">
        {work.map((job) => (
          <article key={job.company}>
            <div>
              <h3>{job.title}</h3>
              <p className="employer">{job.company}</p>
              <span>{job.period}</span>
              {job.location && <p className="city">{job.location}</p>}
            </div>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="schools grid md:grid-cols-2 gap-6">
        {education.map((item) => (
          <article key={item.school}>
            <div className="meta">
              {item.year} · {item.location}
            </div>
            <h3>{item.school}</h3>
            <p>{item.course}</p>
            <strong>{item.score}</strong>
          </article>
        ))}
      </div>
    </section>
  )
}

type Panel = 'resume' | 'terminal' | Project
function App() {
  const [panel, setPanel] = useState<Panel | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPanel((p) => (p === 'terminal' ? null : 'terminal'))
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])
  useEffect(() => {
    const el = dialog.current!
    if (panel) {
      if (!el.open) el.showModal()
      el.scrollTop = 0
      el.querySelector('input')?.focus()
    } else el.close()
  }, [panel])
  const resume = () => setPanel('resume')
  return (
    <>
      <Header terminal={() => setPanel('terminal')} />
      <main>
        <Hero />
        <Projects open={setPanel} />
        <About />
        <Experience />
        <Contact />
      </main>
      <footer className="wrap flex justify-between items-center">
        <span>© {new Date().getFullYear()} Sachin Gupta</span>
        <a href="#home" className="flex gap-2 items-center">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
      <dialog
        ref={dialog}
        aria-labelledby="dialog-title"
        onCancel={() => setPanel(null)}
        onClick={(e) => {
          if (e.target === dialog.current) setPanel(null)
        }}
      >
        <div className="panel">
          <button className="close" aria-label="Close" onClick={() => setPanel(null)}>
            <X size={20} />
          </button>
          {panel === 'terminal' ? (
            <Terminal close={() => setPanel(null)} resume={resume} />
          ) : panel === 'resume' ? (
            <Resume />
          ) : (
            panel && <CaseStudy project={panel} />
          )}
        </div>
      </dialog>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
