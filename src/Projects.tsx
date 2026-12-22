import { useState } from 'react'
import { ArrowRight, ArrowUpRight, ExternalLink, Github, ChevronRight } from 'lucide-react'
import { projects, profile, type Project } from './data'

function StackArt() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={'translate(280 ' + (150 - i * 38) + ')'}>
          <path d="M-104 0v9L0 60 104 9V0" fill="#09292d" stroke="#3aedca" />
          <path d="M-104 0 0 -51 104 0 0 51Z" fill="url(#glass)" stroke="#6bffdf" />
          <g transform="matrix(1 .49 -1 .49 0 -51)">
            {Array.from({ length: 11 }, (_, j) => (
              <path
                key={j}
                d={'M0 ' + j * 10 + 'h100 M' + j * 10 + ' 0v100'}
                stroke="#65ffe0"
                opacity=".25"
                strokeWidth=".6"
              />
            ))}
            {i === 2 && (
              <g fill="#52fbe0" stroke="#abfff1" strokeWidth=".4">
                {Array.from({ length: 9 }, (_, j) => (
                  <rect
                    key={j}
                    x={28 + (j % 3) * 16}
                    y={28 + Math.floor(j / 3) * 16}
                    width="12"
                    height="12"
                    rx="2"
                    opacity={j % 4 === 0 ? 1 : 0.52}
                  />
                ))}
              </g>
            )}
          </g>
          <path
            d="M-98 7 0 55 98 7"
            stroke="#1dfadc"
            fill="none"
            opacity=".7"
            filter="url(#shine)"
            strokeWidth="4"
          />
        </g>
      ))}
      {[-1, 1].map((k) => (
        <g key={k} transform={'translate(280 100) scale(' + k + ' 1)'} stroke="#49fadd" fill="none">
          {[0, 1, 2, 3, 4].map((j) => (
            <g key={j} transform={'translate(0 ' + (j * 17 - 33) + ')'}>
              <path
                d="M65 0H128L172 -25H290"
                opacity=".46"
                strokeDasharray={j % 2 ? '3 4' : 'none'}
              />
              <circle cx={128 + j * 22} cy={j === 0 ? 0 : -25} r="2" fill="#66fede" />
            </g>
          ))}
        </g>
      ))}
    </>
  )
}

function NetworkArt() {
  const layers = [4, 6, 9, 6, 4].map((n, i) =>
    Array.from({ length: n }, (_, j) => [92 + i * 94, 115 + (j - (n - 1) / 2) * 23]),
  )
  return (
    <>
      {layers
        .slice(1)
        .map((layer, i) =>
          layer.map(([x, y]) =>
            layers[i].map(([a, b]) => (
              <line
                key={a + '-' + b + '-' + y}
                x1={a}
                x2={x}
                y1={b}
                y2={y}
                stroke="#bc89ff"
                opacity={Math.abs(y - b) < 36 ? 0.55 : 0.2}
                strokeWidth=".9"
              />
            )),
          ),
        )}
      {layers.flat().map(([x, y], i) => (
        <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
          <circle r="10" fill="#a561ff" filter="url(#shine)" />
          <circle r="5" fill="#c195ff" stroke="#e2d3ff" />
          <circle r="2.2" fill="white" />
        </g>
      ))}
    </>
  )
}
function DocumentArt() {
  return (
    <g fill="#0d1b2c" stroke="currentColor" strokeWidth="1.3">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={'translate(' + (130 + i * 86) + ' ' + (48 - i * 5) + ')'}>
          <rect width="108" height="142" rx="8" />
          <path
            d="M16 24H64M16 47H88M16 61H78M16 75H88M16 89H70M16 103H88M16 117H48"
            opacity=".75"
            strokeWidth="4"
          />
        </g>
      ))}
      <path d="M247 164h95a25 25 0 0 0 0-50 44 44 0 0 0-85-8 30 30 0 1 0-10 58Z" strokeWidth="3" />
    </g>
  )
}
function StockArt() {
  const prices = [
    174, 161, 171, 150, 158, 142, 105, 126, 112, 139, 110, 125, 133, 113, 129, 111, 98, 107, 74, 83,
    60, 94, 80, 92, 104, 83, 75, 91, 75, 82, 47, 68, 39, 51,
  ]
  const points = prices.map((y, i) => 32 + i * 15 + ',' + y).join(' ')
  return (
    <g>
      {prices.map((y, i) => (
        <rect
          key={i}
          x={28 + i * 15}
          y={160 + y * 0.25}
          height={54 - y * 0.25}
          width="8"
          fill="currentColor"
          opacity=".28"
        />
      ))}
      <polyline
        points={points}
        stroke="currentColor"
        fill="none"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <polyline
        points={points}
        stroke="currentColor"
        fill="none"
        strokeWidth="6"
        filter="url(#shine)"
      />
      <path
        d="M32 182Q145 100 207 132T340 95 437 89 527 44"
        stroke="#82c6ff"
        strokeWidth="2"
        fill="none"
        strokeDasharray="6 5"
      />
    </g>
  )
}
function VoiceArt() {
  return (
    <g stroke="currentColor">
      {Array.from({ length: 81 }, (_, i) => {
        const x = i - 40,
          h = 3 + Math.abs(Math.sin(x * 0.42) * Math.cos(x * 0.12)) * 75
        return (
          <path
            key={i}
            d={'M' + (280 + 6 * x) + ' ' + (115 - h) + 'v' + h * 2}
            strokeWidth="3"
            strokeLinecap="round"
          />
        )
      })}
      <circle cx="280" cy="115" r="50" fill="#261728" strokeWidth="2" />
      <path d="M254 115h52M280 89v52" strokeWidth="14" strokeLinecap="round" />
    </g>
  )
}
function Art({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 560 230" className={'art ' + id} aria-hidden="true">
      {id === 'rag' && (
        <defs>
          <linearGradient id="glass" x2="1" y2="1">
            <stop stopColor="#11aa99" />
            <stop offset=".45" stopColor="#09383d" />
            <stop offset="1" stopColor="#16cfb5" />
          </linearGradient>
          <filter id="shine" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
      )}
      {id === 'rag' ? (
        <StackArt />
      ) : id === 'web' ? (
        <NetworkArt />
      ) : id === 'docs' ? (
        <DocumentArt />
      ) : id === 'stocks' ? (
        <StockArt />
      ) : (
        <VoiceArt />
      )}
    </svg>
  )
}
export function Heading({ children }: { children: string }) {
  return (
    <h2>
      <span aria-hidden="true">//</span> {children}
    </h2>
  )
}

export function Projects({ open }: { open: (project: Project) => void }) {
  return (
    <section id="projects" className="section wrap">
      <div className="section-title flex items-center justify-between">
        <Heading>Selected Projects</Heading>
        <a
          className="all-link flex items-center gap-2"
          href={profile.github + '?tab=repositories'}
          target="_blank"
          rel="noreferrer"
        >
          View all on GitHub <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article key={p.id} className="project flex flex-col">
            <Art id={p.id} />
            <div className="card-body flex flex-col grow">
              <div className="project-top flex flex-wrap items-center justify-between gap-3">
                <div className="meta">{p.category}</div>
                <div className="repo-links flex items-center gap-3">
                  {p.demo && (
                    <>
                      <a href={p.demo} target="_blank" rel="noreferrer">
                        Live <ArrowUpRight size={14} />
                      </a>
                      <span aria-hidden="true">|</span>
                    </>
                  )}
                  <a href={p.source} target="_blank" rel="noreferrer">
                    <Github size={15} /> GitHub
                  </a>
                </div>
              </div>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <div className="tags flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-bottom mt-auto flex items-center justify-between">
                <span>{p.metrics[0].join(' ')}</span>
                <button onClick={() => open(p)} aria-label={'Explore ' + p.title}>
                  Explore <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function CaseStudy({ project: p }: { project: Project }) {
  const [stage, setStage] = useState(0)
  return (
    <div className="study">
      <p className="meta">{p.category}</p>
      <h2 id="dialog-title">{p.title}</h2>
      <p>{p.summary}</p>
      <div className="metrics flex flex-wrap gap-6">
        {p.metrics.map(([n, label]) => (
          <div key={n}>
            <b>{n}</b>
            {label}
          </div>
        ))}
      </div>
      <h3>{p.id === 'stocks' ? 'Training workflow' : 'System architecture'}</h3>
      <div className="stages flex flex-wrap items-center gap-1">
        {p.stages.map(([name], i) => (
          <div key={name} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} />}
            <button aria-pressed={stage === i} onClick={() => setStage(i)}>
              {name}
            </button>
          </div>
        ))}
      </div>
      <p className="detail" aria-live="polite">
        {p.stages[stage][1]}
      </p>
      <h3>Engineering notes</h3>
      <p>{p.insight}</p>
      {p.demo && (
        <div className="flex flex-wrap gap-3 mt-6">
          <a className="btn solid" href={p.demo} target="_blank" rel="noreferrer">
            Live demo <ExternalLink size={16} />
          </a>
          <a className="btn" href={p.source} target="_blank" rel="noreferrer">
            <Github size={16} /> Source code
          </a>
        </div>
      )}
      {!p.demo && p.source && (
        <a className="btn mt-6" href={p.source} target="_blank" rel="noreferrer">
          <Github size={16} /> Source code
        </a>
      )}
    </div>
  )
}
