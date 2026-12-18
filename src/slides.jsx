import { QRCodeSVG } from 'qrcode.react'
import { speaker, event, coOrganizers } from './speaker.js'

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
        <div className="about__qr">
          <QRCodeSVG value={speaker.website} size={220} level="M" marginSize={0} />
          <span>{speaker.website.replace(/^https?:\/\//, '')}</span>
          <small>Scan to connect</small>
        </div>
      </div>
    </Chrome>
  )
}

/* ---------- 3. Co-organizers ---------- */

const initials = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

function OrganizersSlide(props) {
  return (
    <Chrome {...props}>
      <div className="orgs">
        <Eyebrow>Co-organizers · AAIF Hyderabad</Eyebrow>
        <h2 className="h-lg">
          The people who made <span className="accent">today happen</span>
        </h2>
        <div className="orgs__grid">
          {coOrganizers.map((o) => (
            <div className="org" key={o.name}>
              <div className="org__photo">
                {o.photo ? (
                  <img src={asset(o.photo)} alt={o.name} />
                ) : (
                  <span className="org__initials">{initials(o.name)}</span>
                )}
              </div>
              <div className="org__body">
                <span className="badge badge--orange">Co-organizer</span>
                <h3>{o.name}</h3>
                <p>{o.bio}</p>
                <div className="org__links">
                  {o.links.map((l) => (
                    <span key={l.label}>
                      <em>{l.label}</em> {l.value}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  )
}

/* ---------- 4. Why AAIF ---------- */

// Source: Linux Foundation press release, 9 Dec 2025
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


const AGENTS = ['Coding agent', 'Support bot', 'Your agent']
const TOOLS = ['GitHub', 'Slack', 'Postgres', 'Jira']
const agentY = (i) => 42 + i * 96
const toolY = (i) => 18 + i * 80

// Agents on the left, tools on the right. "mesh" wires every agent to every
// tool; "hub" routes everything through one shared protocol in the middle.
function Wiring({ mode }) {
  const hub = { x: 380, y: 165 }
  return (
    <svg className={`wiring wiring--${mode}`} viewBox="0 0 760 330" aria-hidden="true">
      {mode === 'mesh'
        ? AGENTS.flatMap((_, a) =>
            TOOLS.map((_, t) => (
              <line key={`${a}-${t}`} className="wire" x1="196" y1={agentY(a) + 28} x2="564" y2={toolY(t) + 26} />
            )),
          )
        : [
            ...AGENTS.map((_, a) => (
              <line key={`a${a}`} className="wire" x1="196" y1={agentY(a) + 28} x2={hub.x} y2={hub.y} />
            )),
            ...TOOLS.map((_, t) => (
              <line key={`t${t}`} className="wire" x1={hub.x} y1={hub.y} x2="564" y2={toolY(t) + 26} />
            )),
          ]}

      {AGENTS.map((name, a) => (
        <g key={name}>
          <rect className="node node--agent" x="16" y={agentY(a)} width="180" height="56" rx="12" />
          <text className="node__label node__label--light" x="106" y={agentY(a) + 35}>{name}</text>
        </g>
      ))}
      {TOOLS.map((name, t) => (
        <g key={name}>
          <rect className="node" x="564" y={toolY(t)} width="180" height="52" rx="12" />
          <text className="node__label" x="654" y={toolY(t) + 33}>{name}</text>
        </g>
      ))}

      {mode === 'hub' && (
        <g>
          <circle className="hub" cx={hub.x} cy={hub.y} r="62" />
          <text className="hub__label" x={hub.x} y={hub.y + 12}>MCP</text>
        </g>
      )}
    </svg>
  )
}

function WhySlide(props) {
  return (
    <Chrome {...props}>
      <div className="why">
        <Eyebrow>Why AAIF was formed</Eyebrow>
        <h2 className="h-lg why__title">
          Every agent was wiring up tools <span className="accent">its own way.</span>
        </h2>
        <p className="why__lede">
          So the companies building agents put the shared pieces in one neutral home.
          Think of what CNCF did for Kubernetes, now for agents.
        </p>

        <div className="why__compare">
          <figure className="panel">
            <figcaption>
              <span className="panel__tag">Before</span>
              Custom glue for every agent and tool pair
            </figcaption>
            <Wiring mode="mesh" />
            <div className="panel__math">
              3 agents × 4 tools = <b>12 integrations</b> to build and maintain
            </div>
          </figure>
          <figure className="panel panel--good">
            <figcaption>
              <span className="panel__tag panel__tag--good">With an open standard</span>
              Build it once, it works everywhere
            </figcaption>
            <Wiring mode="hub" />
            <div className="panel__math">
              3 agents + 4 tools = <b>7 connections</b>
            </div>
          </figure>
        </div>

      </div>
    </Chrome>
  )
}

/* ---------- 5. AAIF's first year ---------- */
// Sources: LF press releases (members by quarter, 22 Oct 2026 projects),
// aaif.io/blog join posts, and "AAIF turns one" (9 Dec 2026).

const CHART_W = 1428
// Position on the axis, Dec 2025 (left) to Dec 2026 (right), in px.
const at = (y, m, d) => (((y - 2025) * 12 + (m - 12) + (d - 1) / 31) / 13) * CHART_W

const memberCounts = [
  { x: at(2025, 12, 9), n: 49, note: 'launch' },
  { x: at(2026, 2, 24), n: 146 },
  { x: at(2026, 5, 18), n: 190 },
  { x: at(2026, 8, 13), n: 247 },
  { x: at(2026, 10, 22), n: 305 },
  { x: at(2026, 12, 9), n: 310, note: '1st birthday', key: true },
]

// side: which side of the date line the chips sit; row: vertical offset.
const projectJoins = [
  { x: at(2025, 12, 9), date: '9 Dec', side: 'right', row: 0, items: [['mcp.png', 'MCP'], ['goose.png', 'goose'], ['agents-md.png', 'AGENTS.md']] },
  { x: at(2026, 6, 4), date: '4 Jun', side: 'right', row: 0, items: [['agentgateway.png', 'agentgateway']] },
  { x: at(2026, 8, 17), date: '17 Aug', side: 'right', row: 0, items: [['a2a.png', 'A2A']] },
  { x: at(2026, 9, 9), date: '9 Sep', side: 'left', row: 1.4, items: [['agent-router.png', 'Agent Router']] },
  { x: at(2026, 10, 22), date: '22 Oct', side: 'right', row: 0, items: [['agent-skills.png', 'Agent Skills'], ['open-responses.png', 'Open Responses'], ['openenv.png', 'OpenEnv'], ['opensandbox.png', 'OpenSandbox']] },
]

const months = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const notableJoins = [
  { when: 'Feb', added: '+97', names: 'JPMorganChase, Red Hat, Huawei, ServiceNow, Mistral AI' },
  { when: 'May', added: '+43', names: 'Stripe, Atlassian, F5, U.S. Army' },
  { when: 'Aug', added: '+57', names: 'Alibaba, Visa, Wells Fargo, Postman' },
  { when: 'Oct', added: '+58', names: 'Gates Foundation (first philanthropic member), MongoDB, Dell' },
]

const beforeAaif = [
  { when: 'Nov 2024', what: 'Anthropic open-sources MCP' },
  { when: 'Early 2025', what: 'Block releases goose' },
  { when: 'Aug 2025', what: 'OpenAI releases AGENTS.md' },
]

function YearSlide(props) {
  return (
    <Chrome {...props}>
      <div className="year">
        <Eyebrow>AAIF's first year · 9 Dec 2025 to 9 Dec 2026</Eyebrow>
        <h2 className="h-lg year__title">
          One year in: <span className="accent">3 projects became 10</span>, 49 members became 310.
        </h2>

        <div className="year__body">
          <aside className="before">
            <span className="before__label">Before AAIF</span>
            {beforeAaif.map((b) => (
              <div className="before__item" key={b.when}>
                <span>{b.when}</span>
                {b.what}
              </div>
            ))}
            <div className="before__item before__item--key">
              <span>9 Dec 2025</span>
              All three move to the Linux Foundation as AAIF
            </div>
          </aside>

          <div className="chart" style={{ width: CHART_W }}>
            <span className="chart__label chart__label--top">Members</span>
            {memberCounts.map((m) => (
              <div
                key={m.x}
                className={`bar ${m.key ? 'bar--key' : ''}`}
                style={{ left: m.x, height: (m.n / 310) * 170 }}
              >
                <span className="bar__n">
                  {m.n}
                  {m.note && <small>{m.note}</small>}
                </span>
              </div>
            ))}

            <div className="axis">
              {months.map((mo, i) => (
                <span key={i} className="axis__tick" style={{ left: (i / 13) * CHART_W }}>
                  {mo}
                  {i === 0 && <small>2025</small>}
                  {i === 1 && <small>2026</small>}
                </span>
              ))}
            </div>

            <span className="chart__label chart__label--bottom">Projects joining</span>
            {projectJoins.map((g) => (
              <div
                key={g.date}
                className={`pjoin pjoin--${g.side}`}
                style={{ left: g.x, top: 268 + g.row * 46 }}
              >
                <span className="pjoin__date">{g.date}</span>
                {g.items.map(([logo, name]) => (
                  <span className="pchip" key={name}>
                    <img src={asset(`logos/${logo}`)} alt="" />
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="notables">
          <span className="notables__label">Who joined</span>
          {notableJoins.map((n) => (
            <div className="notable" key={n.when}>
              <b>
                {n.when} <em>{n.added}</em>
              </b>
              <span>{n.names}</span>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  )
}

/* ---------- 6. Projects ---------- */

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

/* ---------- 7. Get involved (for new contributors) ---------- */

const steps = [
  {
    title: 'Try it',
    text: 'Install goose, run an MCP server, or read through the MCP spec.',
    eg: '~30 minutes',
  },
  {
    title: 'Use it for real',
    text: 'Plug the tools into your own work. Add an AGENTS.md, write an Agent Skill.',
    eg: 'Learn by building',
  },
  {
    title: 'Contribute',
    text: 'Join the AAIF Discord or Slack. Every project and working group has a channel there.',
    eg: 'Find your project',
  },
  {
    title: 'Share what you learned',
    text: 'Write a blog or tutorial, record a short video. Someone else is stuck where you were.',
    eg: 'Content counts too',
  },
  {
    title: 'Get involved',
    text: 'Join a local chapter, come to meetups like this one, speak at events.',
    eg: 'Community',
  },
]

const DISCORD_URL = 'https://discord.com/invite/9zTwngHAMy'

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

        <div className="joinrow">
          <div className="joinrow__qr">
            <QRCodeSVG value={DISCORD_URL} size={104} level="M" marginSize={0} />
          </div>
          <div className="joinrow__text">
            <b>Join the AAIF Discord</b>
            <span>Or the aaif-community Slack. Both are linked at the bottom of aaif.io.</span>
          </div>
          <div className="joinrow__stat">
            <b>6,334</b>
            <span>people made their first contribution to an AAIF project in year one</span>
          </div>
        </div>
      </div>
    </Chrome>
  )
}

/* ---------- 8. Upcoming events + blog ---------- */

const alsoUpcoming = [
  { date: 'Apr 28–29', name: 'AGNTCon + MCPCon North America', city: 'San Francisco' },
  { date: 'Sep 15–16', name: 'AGNTCon + MCPCon Europe', city: 'London' },
]

const blogPosts = [
  {
    img: 'img/blog/aaif-turns-one.png',
    tag: 'Year in review',
    title: 'AAIF turns one: the people building the internet of agents',
    by: 'Mazin Gilbert · Dec 9',
  },
  {
    img: 'img/blog/oi-kit.png',
    tag: 'goose',
    title: 'Introducing the Open Intelligence Kit',
    by: 'AAIF · Dec 17',
  },
  {
    img: 'img/blog/agent-skills.png',
    tag: 'Agent Skills · MCP',
    title: 'Agent Skills as a bridge we can ship while agent standards mature',
    by: 'Ayesha Dissanayaka, Ambassador · Dec 16',
  },
  {
    img: 'img/blog/openenv.png',
    tag: 'OpenEnv',
    title: 'OpenEnv v1.0: your agentic data factory toolkit',
    by: 'Ben Burtenshaw · Dec 17',
  },
]

function EventsSlide(props) {
  return (
    <Chrome {...props}>
      <div className="events">
        <div className="events__cols">
          <section className="events__left">
            <Eyebrow>Next big one for us · 2027</Eyebrow>
            <div className="india">
              <img className="india__bg" src={asset('img/swirl.png')} alt="" />
              <div className="india__shade" />
              <div className="india__content">
                <span className="pill">
                  <span className="pill__tag">IN INDIA</span>Closest to us
                </span>
                <img className="india__logo" src={asset('logos/open-nexus-india.svg')} alt="Open Nexus India" />
                <p className="india__feat">
                  featuring <b>AGNTSummit</b> + KubeCon + CloudNativeCon + PyTorch Conference + more
                </p>
                <div className="india__meta">
                  <span>September 9–10, 2027</span>
                  <span className="india__dot" />
                  <span>Bengaluru</span>
                </div>
                <p className="india__note">Save the date. CFP and registration aren't open yet.</p>
              </div>
            </div>

            <div className="also">
              <span className="also__label">Also coming up</span>
              {alsoUpcoming.map((e) => (
                <div className="also__row" key={e.name}>
                  <span className="also__date">{e.date}</span>
                  <span className="also__name">
                    {e.name} <small>{e.city}</small>
                  </span>
                </div>
              ))}
              <div className="also__more">
                + Shanghai, Sydney, New York, Nairobi, Tokyo <Arrow /> <b>aaif.io/events</b>
              </div>
            </div>
          </section>

          <section className="events__right">
            <Eyebrow>Worth reading · aaif.io/blog</Eyebrow>
            <ul className="posts">
              {blogPosts.map((p) => (
                <li className="post" key={p.title}>
                  <img src={asset(p.img)} alt="" />
                  <div>
                    <span className="post__tag">{p.tag}</span>
                    <h3>{p.title}</h3>
                    <span className="post__by">{p.by}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Chrome>
  )
}

/* ---------- 9. Thank you ---------- */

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
          </div>
          <div className="host">
            <span className="host__logo">
              <img src={asset('logos/f5.svg')} alt="F5" />
            </span>
            <div>
              <b>Thank you, F5</b>
              <span>for the venue, and for the lunch coming up later</span>
            </div>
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
  { id: 'organizers', component: OrganizersSlide },
  { id: 'why', component: WhySlide },
  { id: 'year', component: YearSlide },
  { id: 'projects', component: ProjectsSlide },
  { id: 'involved', component: InvolvedSlide },
  { id: 'events', component: EventsSlide },
  { id: 'thanks', component: ThanksSlide },
]
