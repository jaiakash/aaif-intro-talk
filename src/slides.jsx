import { QRCodeSVG } from 'qrcode.react'
import { speaker, event } from './speaker.js'

// Public files resolve against the deploy base, so the deck works under a GitHub Pages subpath.
const asset = (path) => `${import.meta.env.BASE_URL}${path}`

/* ---------- shared pieces ---------- */

function Chrome({ dark, index, total, children }) {
  return (
    <section className={`slide ${dark ? 'slide--dark' : 'slide--light'}`}>
      <header className="topbar">
        <img
          className="topbar__logo"
          src={asset(dark ? 'logos/aaif-white.svg' : 'logos/aaif.svg')}
          alt="Agentic AI Foundation"
        />
        <span className="topbar__lf">
          <b>THE LINUX FOUNDATION</b> PROJECTS
        </span>
      </header>
      {children}
      <footer className="footer">
        <span>{event.name}</span>
        <span>
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </footer>
    </section>
  )
}

const Eyebrow = ({ children }) => <div className="eyebrow">{children}</div>
const Arrow = () => (
  <span className="arrow-dot">
    <svg viewBox="0 0 24 24" width="55%" height="55%" aria-hidden="true">
      <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
)

/* ---------- 1. Title ---------- */

function TitleSlide(props) {
  return (
    <Chrome dark {...props}>
      <img className="bg bg--swirl" src={asset('img/swirl.png')} alt="" />
      <div className="title">
        <div className="pill">
          <span className="pill__tag">TODAY</span>
          {event.name}
        </div>
        <h1 className="title__aaif">AAIF</h1>
        <p className="title__sub">Introduction to the Agentic AI Foundation</p>
        <div className="title__speaker">
          <img src={asset(speaker.photo)} alt="" />
          <div>
            <strong>{speaker.name}</strong>
            <span>{speaker.role}</span>
          </div>
        </div>
      </div>
    </Chrome>
  )
}

/* ---------- 2. About me ---------- */

function AboutSlide(props) {
  return (
    <Chrome {...props}>
      <div className="about">
        <div className="about__photo">
          <img src={asset(speaker.photo)} alt={speaker.name} />
        </div>
        <div className="about__body">
          <Eyebrow>About me</Eyebrow>
          <h2 className="h-xl">{speaker.name}</h2>
          <div className="about__role">
            <span className="badge badge--orange">{speaker.role}</span>
            <span className="muted">{speaker.handle}</span>
          </div>
          <ul className="highlights">
            {speaker.highlights.map((h) => (
              <li key={h.text}>
                {h.logo ? (
                  <img src={asset(`logos/${h.logo}`)} alt="" />
                ) : (
                  <span className="highlights__dot" />
                )}
                {h.text}
              </li>
            ))}
          </ul>
          <div className="about__links">
            {speaker.links.map((l) => (
              <span key={l.label}>
                <em>{l.label}</em> {l.value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Chrome>
  )
}

/* ---------- 3. Why AAIF ---------- */

const founders = [
  { name: 'AWS', logo: 'org-aws.png' },
  { name: 'Anthropic', logo: 'org-anthropics.png' },
  { name: 'Block', logo: 'org-block.png' },
  { name: 'Bloomberg', logo: 'org-bloomberg.png' },
  { name: 'Cloudflare', logo: 'org-cloudflare.png' },
  { name: 'Google', logo: 'org-google.png' },
  { name: 'Microsoft', logo: 'org-microsoft.png' },
  { name: 'OpenAI', logo: 'org-openai.png' },
]

function WhySlide(props) {
  return (
    <Chrome {...props}>
      <div className="why">
        <Eyebrow>Why AAIF exists</Eyebrow>
        <h2 className="h-lg">
          The internet runs on open protocols and open source.
          <br />
          <span className="accent">So will agentic AI.</span>
        </h2>

        <div className="why__cards">
          <div className="card">
            <div className="card__num">01</div>
            <h3>Fragmentation</h3>
            <p>
              Every vendor was shipping its own way for agents to reach tools, models and
              each other. Builders paid for it in glue code and lock-in.
            </p>
          </div>
          <div className="card">
            <div className="card__num">02</div>
            <h3>A neutral home</h3>
            <p>
              Hosted by the Linux Foundation, so no single company owns the standards
              the whole ecosystem depends on.
            </p>
          </div>
          <div className="card card--black">
            <div className="card__num">03</div>
            <h3>Open standards, built together</h3>
            <p>
              Interoperable protocols and open source projects, governed in the open by
              the people who use them.
            </p>
          </div>
        </div>

        <div className="why__strip">
          <div className="why__launch">
            <span className="badge badge--orange">Dec 2025</span>
            Launched with founding projects <b>MCP</b> (Anthropic), <b>goose</b> (Block)
            and <b>AGENTS.md</b> (OpenAI)
          </div>
          <div className="why__members">
            <span className="muted">Founding platinum members</span>
            <div className="why__chips">
              {founders.map((f) => (
                <span key={f.name} className="chip chip--logo">
                  <img src={asset(`logos/${f.logo}`)} alt="" />
                  {f.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  )
}

/* ---------- 4. Projects ---------- */

const projects = [
  { name: 'Model Context Protocol', logo: 'mcp.png', tag: 'Protocol', desc: 'Connects LLM apps to tools and data' },
  { name: 'Agent2Agent (A2A)', logo: 'a2a.png', tag: 'Protocol', desc: 'Agents talk to and hand tasks to other agents' },
  { name: 'AGENTS.md', logo: 'agents-md.png', tag: 'Format', desc: 'A simple, open format for guiding coding agents' },
  { name: 'Agent Skills', logo: 'agent-skills.png', tag: 'Format', desc: 'An open format for reusable agent expertise' },
  { name: 'Open Responses', logo: 'open-responses.png', tag: 'API', desc: 'One LLM API format for agents across providers' },
  { name: 'Goose', logo: 'goose.png', tag: 'Agent', desc: 'Open source, extensible agent that works with any LLM' },
  { name: 'agentgateway', logo: 'agentgateway.png', tag: 'Infra', desc: 'Secure connections between agents, models, tools and APIs' },
  { name: 'Agent Router', logo: 'agent-router.png', tag: 'Infra', desc: 'Envoy-based AI gateway to models and MCP tools' },
  { name: 'OpenSandbox', logo: 'opensandbox.png', tag: 'Runtime', desc: 'General-purpose sandbox platform for AI apps' },
  { name: 'OpenEnv', logo: 'openenv.png', tag: 'Training', desc: 'Open environments for training AI agents' },
]

function ProjectsSlide(props) {
  return (
    <Chrome {...props}>
      <div className="projects">
        <div className="projects__head">
          <div>
            <Eyebrow>Projects</Eyebrow>
            <h2 className="h-lg">
              {projects.length} projects. <span className="accent">One open agentic stack.</span>
            </h2>
          </div>
          <span className="muted projects__url">aaif.io/projects</span>
        </div>
        <div className="projects__grid">
          {projects.map((p) => (
            <div className="proj" key={p.name}>
              <div className="proj__top">
                <img src={asset(`logos/${p.logo}`)} alt="" />
                <span className="chip chip--sm">{p.tag}</span>
              </div>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  )
}

/* ---------- 5. Get involved (for new contributors) ---------- */

const steps = [
  {
    title: 'Try it',
    text: 'Install Goose, connect an MCP server, add an AGENTS.md to your own repo.',
    eg: '~30 minutes',
  },
  {
    title: 'Fix what tripped you up',
    text: 'A confusing quickstart step or a broken example? That is your first PR.',
    eg: 'Docs count',
  },
  {
    title: 'Build something small',
    text: 'Your own MCP server, an Agent Skill, or a Goose recipe. Put it on GitHub.',
    eg: 'Learn by shipping',
  },
  {
    title: 'Share what you learned',
    text: 'A blog, a tutorial, a short video, or a lightning talk at the next meetup.',
    eg: 'Content counts too',
  },
  {
    title: 'Help the next person',
    text: 'Answer questions in GitHub Discussions and community channels.',
    eg: 'Community',
  },
]

const nextUp = [
  { label: 'good first issue', text: 'on the MCP SDKs' },
  { label: 'AAIF Ambassador', text: 'program' },
  { label: 'Working Groups', text: 'open to all' },
]

function InvolvedSlide(props) {
  return (
    <Chrome {...props}>
      <img className="bg bg--soft" src={asset('img/hero-bg.jpg')} alt="" />
      <div className="involved">
        <Eyebrow>Get involved · new contributors welcome</Eyebrow>
        <h2 className="h-lg">
          Your first contribution <span className="accent">starts here</span>
        </h2>
        <p className="involved__lede">
          You don't need to be an expert. Every maintainer started by using the project and
          fixing one small thing.
        </p>

        <ol className="path">
          {steps.map((s, i) => (
            <li className={`step ${i === 0 ? 'step--black' : ''}`} key={s.title}>
              <span className="step__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="step__tag">{s.eg}</span>
            </li>
          ))}
        </ol>

        <div className="nextup">
          <span className="nextup__label">
            Ready for more <Arrow />
          </span>
          {nextUp.map((n) => (
            <span className="nextup__item" key={n.label}>
              <b>{n.label}</b> {n.text}
            </span>
          ))}
        </div>
      </div>
    </Chrome>
  )
}

/* ---------- 6. Upcoming events ---------- */

const events = [
  { date: 'May 12–13', city: 'Shanghai, China', name: 'Open Nexus China, featuring AGNTSummit' },
  { date: 'Jun 16–17', city: 'Sydney, Australia', name: 'AGNTSummit Sydney' },
  { date: 'Sep 9–10', city: 'Bengaluru, India', name: 'Open Nexus India, featuring AGNTSummit', near: true },
  { date: 'Sep 15–16', city: 'London, England', name: 'AGNTCon + MCPCon Europe' },
  { date: 'Nov 1–2', city: 'New York, USA', name: 'AGNTSummit New York City' },
  { date: 'Nov 17–18', city: 'Nairobi, Kenya', name: 'AGNTSummit Nairobi' },
  { date: 'Dec 9–10', city: 'Tokyo, Japan', name: 'AGNTSummit Tokyo' },
]

function EventsSlide(props) {
  return (
    <Chrome {...props}>
      <div className="events">
        <div className="events__head">
          <div>
            <Eyebrow>Upcoming events · 2027</Eyebrow>
            <h2 className="h-lg">
              Meet the people building <span className="accent">the agentic stack</span>
            </h2>
          </div>
          <span className="muted projects__url">aaif.io/events</span>
        </div>

        <div className="events__body">
          <div className="feature">
            <img className="feature__img" src={asset('img/agntcon-sf.png')} alt="" />
            <div className="feature__shade" />
            <div className="feature__content">
              <span className="pill pill--dark">
                <span className="pill__tag">FLAGSHIP</span>AAIF presents
              </span>
              <img className="feature__logo" src={asset('logos/agntcon.svg')} alt="AGNTCon + MCPCon" />
              <div className="feature__title">North America</div>
              <div className="feature__meta">April 28–29, 2027 · San Francisco</div>
            </div>
          </div>

          <ul className="elist">
            {events.map((e) => (
              <li key={e.name} className={e.near ? 'elist__near' : ''}>
                <span className="elist__date">{e.date}</span>
                <span className="elist__name">
                  {e.name}
                  <small>{e.city}</small>
                </span>
                {e.near && <span className="badge badge--orange">Closest to us</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Chrome>
  )
}

/* ---------- 7. Thank you ---------- */

function ThanksSlide(props) {
  return (
    <Chrome dark {...props}>
      <img className="bg bg--swirl" src={asset('img/swirl.png')} alt="" />
      <div className="thanks">
        <div>
          <h2 className="thanks__big">Thank you</h2>
          <p className="thanks__sub">Let's build the open agentic stack, together.</p>
          <div className="thanks__links">
            <span>
              <Arrow /> aaif.io/projects
            </span>
            <span>
              <Arrow /> aaif.io/events
            </span>
            <span>
              <Arrow /> {speaker.links[1].value}
            </span>
          </div>
        </div>
        <div className="qr">
          <QRCodeSVG value="https://aaif.io" size={300} level="M" marginSize={0} />
          <span>aaif.io</span>
        </div>
      </div>
    </Chrome>
  )
}

export const slides = [
  { id: 'title', component: TitleSlide },
  { id: 'about', component: AboutSlide },
  { id: 'why', component: WhySlide },
  { id: 'projects', component: ProjectsSlide },
  { id: 'involved', component: InvolvedSlide },
  { id: 'events', component: EventsSlide },
  { id: 'thanks', component: ThanksSlide },
]
