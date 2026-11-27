import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Mail, Menu, Phone, X } from 'lucide-react'
import { profile, nav, skillGroups, learning, projects, certs, journey, type Project } from './data/content'

const GH = 'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z'
const LI = 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z'
const Brand = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d={d} /></svg>

function Socials({ labels = false }: { labels?: boolean }) {
  const ext = { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <div className="socials">
      <a className="chip" href={profile.github} {...ext} aria-label="GitHub profile"><Brand d={GH} />{labels && 'GitHub'}</a>
      <a className="chip" href={profile.linkedin} {...ext} aria-label="LinkedIn profile"><Brand d={LI} />{labels && 'LinkedIn'}</a>
      <a className="chip" href={`mailto:${profile.email}`} aria-label="Send an email"><Mail size={20} />{labels && 'Email'}</a>
      <a className="chip" href={`tel:${profile.phone}`} aria-label="Call Sumegar"><Phone size={20} />{labels && 'Call'}</a>
    </div>
  )
}

function Network() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0
    const mouse = { x: -999, y: -999 }
    const pts: { x: number; y: number; vx: number; vy: number }[] = []
    const size = () => {
      const r = c.getBoundingClientRect(); const d = Math.min(devicePixelRatio, 2)
      w = r.width; h = r.height; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0)
      pts.length = 0
      for (let i = 0; i < (w < 700 ? 30 : 64); i++) pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 })
    }
    const draw = () => {
      x.clearRect(0, 0, w, h)
      for (const p of pts) {
        if (!still) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1 }
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y)
        if (dm < 120 && !still) { p.x += (p.x - mouse.x) * .01; p.y += (p.y - mouse.y) * .01 }
        x.fillStyle = dm < 140 ? '#ff2bd6' : (pts.indexOf(p) % 5 === 0 ? '#ff2bd6' : '#7c5cff'); x.beginPath(); x.arc(p.x, p.y, dm < 140 ? 2.6 : 1.8, 0, 7); x.fill()
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
        if (d < 120) { x.strokeStyle = `rgba(${(i + j) % 7 === 0 ? '255,43,214' : '124,92,255'},${.35 * (1 - d / 120)})`; x.beginPath(); x.moveTo(pts[i].x, pts[i].y); x.lineTo(pts[j].x, pts[j].y); x.stroke() }
      }
      if (!still) raf = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    size(); draw()
    addEventListener('resize', size); addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} className="network" aria-hidden="true" />
}

function Visual({ p }: { p: Project }) {
  const c = p.hue
  return (
    <svg viewBox="0 0 400 220" className="viz" role="img" aria-label={`Illustration for ${p.title} (not a screenshot)`}>
      <rect width="400" height="220" fill="#10101c" />
      {p.id === 'churn' && <g>
        {[40, 70, 55, 95, 80, 120, 105, 140].map((v, i) => <rect key={i} x={30 + i * 44} y={190 - v} width="26" height={v} rx="4" fill={c} opacity={0.35 + i * 0.08} />)}
        <polyline points="43,150 87,120 131,135 175,95 219,110 263,70 307,85 351,50" fill="none" stroke="#4ad8ff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="351" cy="50" r="6" fill="#4ad8ff" />
      </g>}
      {p.id === 'maintenance' && <g fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round">
        <path d="M20 120 Q50 60 80 120 T140 120 T200 120 T260 120 T320 120 T380 120" />
        <path d="M20 150 L130 150 L150 90 L170 170 L190 150 L380 150" stroke="#7c5cff" opacity=".8" />
        <circle cx="300" cy="55" r="26" strokeWidth="6" opacity=".3" /><path d="M300 55 L314 40" strokeWidth="4" stroke="#fff" />
      </g>}
      {p.id === 'insurance' && <g>
        {[[30, 'customers'], [150, 'policies'], [270, 'transactions']].map(([x, t]) => <g key={t as string}>
          <rect x={x as number} y="50" width="100" height="120" rx="8" fill="#1a1a2c" stroke={c} />
          <rect x={x as number} y="50" width="100" height="26" rx="8" fill={c} opacity=".8" />
          <text x={(x as number) + 50} y="68" textAnchor="middle" fontSize="12" fill="#0a0a12" fontFamily="monospace">{t as string}</text>
          {[95, 115, 135, 155].map(y => <rect key={y} x={(x as number) + 12} y={y - 6} width="76" height="6" rx="3" fill="#fff" opacity=".18" />)}
        </g>)}
        <path d="M130 110 H150 M250 110 H270" stroke="#4ad8ff" strokeWidth="2.5" strokeDasharray="4 4" />
      </g>}
    </svg>
  )
}

function Head({ no, title, sub }: { no: string; title: string; sub?: string }) {
  return <header className="head rv"><span className="mono">{no}</span><h2>{title}</h2>{sub && <p>{sub}</p>}</header>
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [progress, setProgress] = useState(0)
  const [group, setGroup] = useState('All')
  const [openProj, setOpenProj] = useState<string | null>('churn')

  useEffect(() => {
    const onScroll = () => setProgress(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))
    addEventListener('scroll', onScroll, { passive: true })
    const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('section[id]').forEach(s => spy.observe(s))
    const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target) } }), { threshold: .12 })
    document.querySelectorAll('.rv').forEach(el => rv.observe(el))
    return () => { removeEventListener('scroll', onScroll); spy.disconnect(); rv.disconnect() }
  }, [])

  const go = () => setOpen(false)
  const skillList = group === 'All' ? Object.entries(skillGroups) : Object.entries(skillGroups).filter(([k]) => k === group)

  return (
    <>
      <a href="#about" className="skip">Skip to content</a>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <nav className="nav" aria-label="Main">
        <a href="#home" className="logo" onClick={go}>S<span>.</span>R</a>
        <button className="burger" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <ul className={open ? 'open' : ''}>
          {nav.map(([id, l]) => <li key={id}><a href={`#${id}`} onClick={go} className={active === id ? 'on' : ''} aria-current={active === id ? 'true' : undefined}>{l}</a></li>)}
          {profile.resume && <li><a className="btn sm" href={profile.resume} download="Sumegar_Radhakrishnan_Resume.pdf">Resume</a></li>}
        </ul>
      </nav>

      <main>
        <section id="home" className="hero">
          <Network />
          <div className="wrap hero-in">
            <p className="mono tag">// software engineering · data · machine learning</p>
            <h1>SUMEGAR<br /><em>Curious by nature.</em><br />Building through code.</h1>
            <p className="lead">Software engineering, data, and ideas transformed into practical technology.</p>
            <div className="cta">
              <a className="btn" href="#projects">Explore projects <ArrowUpRight size={18} /></a>
              <a className="btn ghost" href={`mailto:${profile.email}`}><Mail size={18} />Email me</a>
              {profile.resume && <a className="btn ghost" href={profile.resume} download="Sumegar_Radhakrishnan_Resume.pdf">Download resume</a>}
            </div>
            <Socials />
          </div>
          <a href="#about" className="scroll mono" aria-label="Scroll to About">scroll<i /></a>
        </section>

        <section id="about" className="warm">
          <div className="wrap grid2">
            <div>
              <Head no="01" title="About" />
              <p className="big rv">I’m <mark>Sumegar Radhakrishnan</mark>, studying <mark>Integrated M.Tech Software Engineering</mark> at VIT Vellore.</p>
              <p className="rv">My work so far spans academic projects, database-related work, machine learning projects and an internship where I got hands-on with software development. I’m interested in how technology can solve practical problems, and I learn best by building things and seeing them run.</p>
              <p className="rv">My interests sit across software engineering, data analytics, machine learning and database systems. Right now I’m strengthening the data side of that picture: Pandas, NumPy, visualization, PostgreSQL, advanced SQL and statistics, and aiming to turn that into better, more reliable applications.</p>
            </div>
            <aside className="meta rv" aria-label="Quick facts">
              {[['Studying', 'Integrated M.Tech, Software Engineering'], ['University', 'VIT Vellore'], ['Focus', 'Software · Data · ML · Databases'], ['Learning by', 'Building projects'], ['Working on', 'Data analysis & PostgreSQL']].map(([k, v]) => <div key={k}><span className="mono">{k}</span><b>{v}</b></div>)}
            </aside>
          </div>
        </section>

        <section id="journey">
          <div className="wrap">
            <Head no="02" title="Journey" sub="Dates appear only where they are known." />
            <ol className="timeline">
              {journey.map(j => <li key={j.title} className="rv"><span className="mono">{j.when}</span><h3>{j.title}</h3><p>{j.text}</p></li>)}
            </ol>
          </div>
        </section>

        <section id="skills" className="alt">
          <div className="wrap">
            <Head no="03" title="Skill ecosystem" sub="Grouped by what I use. Filter to focus on one area." />
            <div className="filters" role="group" aria-label="Filter skills">
              {['All', ...Object.keys(skillGroups)].map(g => <button key={g} className={group === g ? 'on' : ''} aria-pressed={group === g} onClick={() => setGroup(g)}>{g}</button>)}
            </div>
            <div className="clusters">
              {skillList.map(([g, v]) => <div className="cluster rv" key={g}><h3>{g}</h3><p>{v.note}</p><div className="nodes">{v.items.map(i => <span className="node" key={i}>{i}</span>)}</div></div>)}
            </div>
            <div className="learning rv">
              <h3><span className="pulse" /> Currently learning</h3>
              <p>Not yet claimed as skills. This is what I’m actively working on.</p>
              <div className="nodes">{learning.map(i => <span className="node dashed" key={i}>{i}</span>)}</div>
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="wrap">
            <Head no="04" title="Projects" sub="Three case studies. Covers are illustrations, not screenshots." />
            {projects.map(p => (
              <article className="project rv" key={p.id} style={{ ['--h' as string]: p.hue }}>
                <div className="p-top">
                  <div className="p-art"><Visual p={p} /></div>
                  <div className="p-info">
                    <span className="mono">{p.no} · {p.category}</span>
                    <h3>{p.title}</h3><em>{p.tagline}</em><p>{p.desc}</p>
                    <div className="nodes">{p.tech.map(t => <span className="node" key={t}>{t}</span>)}</div>
                    <div className="cta">
                      <button className="btn sm" aria-expanded={openProj === p.id} onClick={() => setOpenProj(openProj === p.id ? null : p.id)}>{openProj === p.id ? 'Hide case study' : 'Read case study'}</button>
                      <a className="btn sm ghost" href={p.repo} target="_blank" rel="noopener noreferrer"><Brand d={GH} />Repository</a>
                    </div>
                  </div>
                </div>
                {openProj === p.id && <dl className="case">{p.sections.map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>)}</dl>}
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="alt">
          <div className="wrap">
            <Head no="05" title="Experience" />
            <div className="company rv">
              <div><span className="mono">1 Dec 2021 – 31 Dec 2021 · Internship</span><h3>Caption Software Solutions Pvt. Ltd.</h3></div>
              <p><b>Internship Portal Management System using PHP.</b> Worked on an Internship Portal Management System as part of the internship, gaining practical exposure to software development and application implementation.</p>
              <div className="nodes"><span className="node">PHP</span><span className="node">Performance: Good</span></div>
            </div>
          </div>
        </section>

        <section id="education">
          <div className="wrap grid2">
            <div><Head no="06" title="Education" /></div>
            <div className="degree rv"><span className="mono">Degree</span><h3>Integrated M.Tech, Software Engineering</h3><p>VIT Vellore</p></div>
          </div>
        </section>

        <section id="certs" className="alt">
          <div className="wrap">
            <Head no="07" title="Certifications" />
            <div className="certs">
              {certs.map(c => <div className="cert rv" key={c.title}><span className="mono">{c.issuer}</span><h3>{c.title}</h3><p>Completed {c.date}</p></div>)}
            </div>
          </div>
        </section>

        <section id="beyond" className="warm">
          <div className="wrap">
            <Head no="08" title="Beyond the screen" sub="Football, strategy and a habit of exploring new technology." />
            <div className="trio">
              <div className="rv"><svg viewBox="0 0 200 120" className="viz2" aria-hidden="true"><rect x="4" y="4" width="192" height="112" rx="4" fill="none" stroke="currentColor" strokeWidth="2" /><line x1="100" y1="4" x2="100" y2="116" stroke="currentColor" strokeWidth="2" /><circle cx="100" cy="60" r="18" fill="none" stroke="currentColor" strokeWidth="2" /><rect x="4" y="38" width="28" height="44" fill="none" stroke="currentColor" strokeWidth="2" /><rect x="168" y="38" width="28" height="44" fill="none" stroke="currentColor" strokeWidth="2" /><circle className="ball" cx="100" cy="60" r="5" fill="currentColor" /></svg><h3>Football</h3><p>Following and enjoying the game.</p></div>
              <div className="rv"><svg viewBox="0 0 200 120" className="viz2" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M100 20 L50 60 M100 20 L150 60 M50 60 L25 100 M50 60 L75 100 M150 60 L125 100 M150 60 L175 100" /></g>{[[100, 20], [50, 60], [150, 60], [25, 100], [75, 100], [125, 100], [175, 100]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r="7" className={i === 2 ? 'dot on' : 'dot'} />)}</svg><h3>Strategic games</h3><p>Weighing options and thinking a few moves ahead.</p></div>
              <div className="rv"><svg viewBox="0 0 200 120" className="viz2" aria-hidden="true"><path d="M20 90 Q60 10 100 60 T180 30" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" /><circle cx="180" cy="30" r="7" className="dot on" /></svg><h3>Emerging tech</h3><p>Curious about new technology, and trying it out hands-on.</p></div>
            </div>
          </div>
        </section>

        <section id="lab">
          <div className="wrap">
            <Head no="09" title="The Lab" sub="What I’m exploring right now." />
            <div className="term rv" role="region" aria-label="Terminal listing current learning">
              <div className="bar"><i /><i /><i /><span className="mono">sumegar@lab ~ learning</span></div>
              <pre className="mono"><span className="g">$</span> ls ./currently-learning{'\n'}{learning.map((l, i) => <span key={l} className="line" style={{ animationDelay: `${i * .12}s` }}>  → {l}{'\n'}</span>)}<span className="g">$</span> <span className="caret" /></pre>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <p className="mono tag">// 10 — contact</p>
            <h2 className="rv">Have a problem worth solving?<br /><em>Let’s build something useful.</em></h2>
            <p className="lead rv">Open to conversations about software engineering, data and machine learning. The quickest ways to reach me:</p>
            <div className="contact-grid rv">
              <a className="big-link" href={`mailto:${profile.email}`}><Mail /><span><small className="mono">Email</small>{profile.email}</span><ArrowUpRight /></a>
              <a className="big-link" href={`tel:${profile.phone}`}><Phone /><span><small className="mono">Phone</small>{profile.phoneDisplay}</span><ArrowUpRight /></a>
              <a className="big-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Brand d={LI} /><span><small className="mono">LinkedIn</small>Sumegar Radhakrishnan</span><ArrowUpRight /></a>
              <a className="big-link" href={profile.github} target="_blank" rel="noopener noreferrer"><Brand d={GH} /><span><small className="mono">GitHub</small>Sumegar12</span><ArrowUpRight /></a>
            </div>
            {profile.resume && <a className="btn" href={profile.resume} download="Sumegar_Radhakrishnan_Resume.pdf">Download resume</a>}
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p className="mono"><span className="g">$</span> echo "thanks for visiting" <span className="caret" /></p>
          <div className="foot-row">
            <div><b>Sumegar Radhakrishnan</b><p>Made with curiosity.</p></div>
            <Socials labels />
            <button className="btn sm ghost" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={16} />Back to top</button>
          </div>
          <p className="mono small">© {new Date().getFullYear()} Sumegar Radhakrishnan</p>
        </div>
      </footer>
    </>
  )
}
