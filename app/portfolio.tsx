'use client'

import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react'

const projects = [
  { number: '01', title: 'Event Management System', type: 'Software development project', description: 'A software project centered on organizing event information and management workflows.', tags: ['Event management', 'Software development'], category: 'Event management', visual: 'events' ,  liveUrl: 'https://events.com' },
  { number: '02', title: 'Hotel Management System', type: 'Software development project', description: 'A software project focused on supporting hotel management and day-to-day operations.', tags: ['Hotel management', 'Software development'], category: 'Hotel management', visual: 'hotel' ,  liveUrl:'https://theeat.netlify.app' },
  { number: '03', title: 'Campus Connect', type: 'Software development project', description: 'A campus community platform concept for discovering events, forming study groups and sharing resources.', tags: ['Campus community', 'Software development'], category: 'Campus community', visual: 'campus', liveUrl: 'https://campocommunity.netlify.app' },
  { number: '04', title: "COVID-19 Tracker",
  description: "PLP Academy project: a Python script I later deployed as an interactive web dashboard of COVID-19 cases, deaths and vaccinations.",
  tech: ["Python", "pandas", "Plotly", "Streamlit"],
  live: "https://covidtrackerpy-f3xyrttfeyhacjj9a7hk7f.streamlit.app/",
  github: "https://github.com/Mwendwa-codes/covid_tracker.py",
},
]

const filters = ['All projects', 'Event management', 'Hotel management', 'Campus Community']

export default function Portfolio() {
  const [filter, setFilter] = useState('All projects')
  const [menuOpen, setMenuOpen] = useState(false)
  const visibleProjects = filter === 'All projects' ? projects : projects.filter((project) => project.category === filter)

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Philemon Mwendwa home">pm<span>.</span></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'navigation navigation-open' : 'navigation'} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>Projects <span>01</span></a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About <span>02</span></a>
          <a href="#journey" onClick={() => setMenuOpen(false)}>Education <span>03</span></a>
          <a className="availability" href="#contact"><i /> Software developer in training</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-topline"><span>Software development · Computer science</span><span>LEARNING / BUILDING / GROWING</span></div>
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> DEVELOPER · COMPUTER SCIENCE STUDENT</p>
            <h1>Curious mind.<br />Building <em>what&apos;s next.</em></h1>
            <div className="hero-bottom">
              <p className="hero-description">I&apos;m Philemon Mwendwa, a software development graduate and computer science student, building practical skills one project at a time.</p>
              <a className="round-link" href="#work" aria-label="Explore projects"><ArrowDownRight /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative code terminal illustration">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="terminal-card">
              <div className="terminal-bar"><div className="traffic"><i /><i /><i /></div><span>~/philemon/learning.ts</span><span className="terminal-lock">●</span></div>
              <div className="terminal-code"><span className="line-num">01</span><span><b>const</b> developer = {'{'}</span><span className="line-num">02</span><span>&nbsp; curiosity: <strong>true</strong>,</span><span className="line-num">03</span><span>&nbsp; learning: <strong>&quot;always&quot;</strong>,</span><span className="line-num">04</span><span>&nbsp; building: <strong>every day</strong></span><span className="line-num">05</span><span>{'}'}<i className="cursor" /></span></div>
              <div className="terminal-foot"><span>● READY TO LEARN</span><span>PHILEMON MWENDWA</span></div>
            </div>
            <div className="art-coordinate">SOFTWARE<br />DEVELOPMENT</div>
            <span className="art-index">FIG. 001 / LEARNING IN PUBLIC</span>
          </div>
        </div>
        <div className="hero-marquee" aria-hidden="true"><span>LEARN BY DOING</span><b>✳</b><span>BUILD WITH PURPOSE</span><b>✳</b><span>KEEP GETTING BETTER</span><b>✳</b><span>LEARN BY DOING</span></div>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-heading"><div><p className="eyebrow">01 / PROJECTS</p><h2>Learning through building<span>.</span></h2></div><p className="section-note">Coursework and personal projects<br />that put ideas into practice.</p></div>
        <div className="filter-row" role="group" aria-label="Filter projects">
          {filters.map((item) => <button key={item} className={filter === item ? 'filter-chip active' : 'filter-chip'} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}
          <span className="project-count">{String(visibleProjects.length).padStart(2, '0')} PROJECTS</span>
        </div>
        <div className="project-grid">
          {visibleProjects.map((project) => <article className="project-card" key={project.number}>
            <div className={`project-visual ${project.visual}`} aria-label={`Illustration for ${project.title}`}>
              <div className="visual-top"><span>PHILEMON MWENDWA / PROJECT</span><span>{project.number} — LEARNING</span></div>
              {project.visual === 'events' && <div className="project-concept event-concept"><div className="concept-sidebar"><b>EM.</b><i /><i /><i /><i /></div><div className="concept-main"><div className="concept-heading"><span>Event management</span><b>PROJECT OVERVIEW</b></div><div className="concept-highlight"><small>PLAN · ORGANIZE · MANAGE</small><strong>Events, made<br />easier to manage.</strong><span>Concept interface · Event Management System</span></div><div className="concept-tiles"><span>EVENT DETAILS</span><span>ATTENDEE INFO</span><span>PLANNING</span></div></div></div>}
              {project.visual === 'hotel' && <div className="hotel-concept"><div className="hotel-sidebar"><span>HM</span><i /><i /><i /></div><div className="hotel-main"><div className="hotel-heading"><span>Hotel management</span><small>PROJECT CONCEPT</small></div><div className="hotel-banner"><span>HOSPITALITY / OPERATIONS</span><strong>Thoughtful tools<br />for hotel teams.</strong><i /></div><div className="hotel-cards"><div><b>01</b><span>Guest information</span></div><div><b>02</b><span>Room operations</span></div><div><b>03</b><span>Daily management</span></div></div></div></div>}
{project.visual === 'campus' && <div className="project-concept campus-concept"><div className="campus-nav"><b>Campus Connect</b><span>Join</span></div><div className="campus-banner"><strong>Connect, learn, and<br />grow together.</strong></div><div className="campus-tiles"><span>EVENTS</span><span>STUDY GROUPS</span><span>RESOURCES</span></div></div>}
              {project.liveUrl && (
  <a
    className="project-open"
    href={project.liveUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Open ${project.title} live demo`}
  >
    <ArrowUpRight />
  </a>
)}
            </div>
            <div className="project-meta"><div><p className="project-type">{project.type}</p><h3>{project.title}</h3></div><p className="project-description">{project.description}</p></div>
            <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </article>)}
        </div>
      </section>

      <section className="about-section" id="about"><div className="section-wrap about-inner"><div className="about-label"><p className="eyebrow">02 / ABOUT ME</p><span className="about-stamp">CURIOUS<br />BY NATURE</span></div><div className="about-copy"><h2>Building a strong foundation in <em>software</em> and security.</h2><p>I&apos;m Philemon Mwendwa, a graduate of Power Learn Academy and a current Diploma in Computer Science student at Rift Valley National Polytechnic.</p><p>I&apos;m interested in creating useful software and growing my understanding of cybersecurity. I bring a curious mindset, a willingness to learn, and a practical approach to every project.</p><div className="stack-block"><span className="eyebrow">AREAS I&apos;M EXPLORING</span><div className="stack-tags"><span>Software development</span><span>Computer science</span><span>Introduction to cybersecurity</span></div></div></div></div></section>

      <section className="experience section-wrap" id="journey"><div className="section-heading"><div><p className="eyebrow">03 / EDUCATION & CERTIFICATES</p><h2>My learning journey<span>.</span></h2></div><p className="section-note">Learning the fundamentals.<br />Putting them to work.</p></div><div className="experience-list"><div className="experience-row"><span className="experience-years">CURRENT</span><div><h3>Diploma in Computer Science</h3><p>Rift Valley National Polytechnic</p></div><span className="experience-location">In progress <ArrowUpRight /></span></div><div className="experience-row"><span className="experience-years">GRADUATE</span><div><h3>Certificate of Achievement in Software Development</h3><p>Power Learn Academy (PLP)</p></div><span className="experience-location">Completed <ArrowUpRight /></span></div><div className="experience-row"><span className="experience-years">CERTIFICATE</span><div><h3>Introduction to Cybersecurity</h3><p>Cisco Networking Academy</p></div><span className="experience-location">Completed <ArrowUpRight /></span></div></div></section>

      <footer className="contact-section" id="contact"><div className="section-wrap"><div className="contact-top"><p className="eyebrow">04 / LET&apos;S CONNECT</p><span>PHILEMON MWENDWA · SOFTWARE DEVELOPMENT</span></div><h2>Good ideas<br />start with a <em>hello.</em></h2><div className="contact-bottom"><p className="contact-note">Interested in my work or have a project in mind? I&apos;d be glad to connect.</p><a className="contact-cta" href="mailto:mwendwaphilemon84@gmail.com" target="_blank" rel="noreferrer">mwendwaphilemon84@gmail.com <ArrowUpRight /></a></div><div className="footer-rule" /><div className="footer-bottom"><span>© 2026 PHILEMON MWENDWA · BUILT WITH CARE</span><nav className="footer-focus footer-socials" aria-label="Professional profiles"><a href="https://www.linkedin.com/in/philemonmwendwamaithya" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/Mwendwa-codes" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.credly.com/users/philemon-maithya" target="_blank" rel="noreferrer">Credly</a></nav><a className="back-top" href="#top">BACK TO TOP ↑</a></div></div></footer>
    </main>
  )
}
