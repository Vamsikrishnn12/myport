import { useEffect, useState } from 'react'
import {
  ArrowDownRight, ArrowUpRight, Check, ChevronRight, Code2,
  ContactRound, Database, Download, GitFork, Globe2, Layers3, MapPin, Menu, Smartphone, Sparkles, X,
} from 'lucide-react'
import profilePhoto from './profile-vamsikrishna.jpg'

const profile = {
  name: 'V R Vamsikrishna',
  email: 'vamsikrishna7653@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vamsi-krishnavr-rr',
  github: 'https://github.com/Vamsikrishnn12',
  location: 'India',
  availability: 'Available for freelance projects',
}

const projects = [
  {
    number: '01',
    title: 'Success Tuition Center',
    type: 'Education · Business Website',
    description: 'A professional, responsive website for a tuition center serving students in Classes 6–12, designed to turn local interest into enquiries.',
    impact: ['Responsive experience', 'Enquiry-focused UX', 'Production deployment'],
    tech: ['React', 'Responsive UI', 'SEO'],
    liveUrl: 'https://successtuition.netlify.app/',
    accent: 'lime',
    icon: Globe2,
  },
  {
    number: '02',
    title: 'Connect HR',
    type: 'Human Resource Management System',
    description: 'A centralized HR platform that simplifies employee operations, attendance, access control, and workforce reporting.',
    impact: ['Employee authentication', 'Attendance tracking', 'Role-based workflows', 'Admin dashboards'],
    tech: ['Django', 'REST API', 'PostgreSQL'],
    liveUrl: 'https://hrm-5byz.vercel.app/admin/dashboard',
    accent: 'blue',
    icon: Layers3,
  },
  {
    number: '03',
    title: 'Hyperlocal Delivery',
    type: 'Multi-vendor Commerce Platform',
    description: 'An end-to-end ecosystem connecting customers with nearby stores and delivery partners inside a configurable service radius.',
    impact: ['Multi-vendor operations', 'OTP delivery verification', 'Payments & coupons', 'Location-based delivery'],
    tech: ['React Native', 'Django REST', 'Google Maps', 'PostgreSQL'],
    accent: 'orange',
    icon: MapPin,
  },
  {
    number: '04',
    title: 'Scoofy',
    type: 'Ride-booking Platform',
    description: 'A location-driven ride-hailing application for customers, riders, and administrators, built around reliable real-time ride workflows.',
    impact: ['Route & fare calculation', 'Nearby rider matching', 'Ride status tracking', 'OTP authentication'],
    tech: ['React Native', 'Django', 'Neon', 'Google Maps'],
    accent: 'purple',
    icon: Smartphone,
  },
  {
    number: '05',
    title: 'Business Websites',
    type: 'Corporate Web Experiences',
    description: 'Responsive, conversion-minded websites for businesses across industries—from landing pages to service catalogs and career portals.',
    impact: ['Mobile-first interfaces', 'API & database integration', 'SEO-friendly structure', 'Cloud deployment'],
    tech: ['React', 'JavaScript', 'Bootstrap', 'Vercel'],
    accent: 'pink',
    icon: Code2,
  },
]

const skills = [
  { label: 'Frontend', icon: Code2, items: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap'] },
  { label: 'Mobile', icon: Smartphone, items: ['React Native', 'Mobile UI', 'Location services', 'App workflows'] },
  { label: 'Backend', icon: Layers3, items: ['Python', 'Django', 'Django REST Framework', 'Node.js', 'Express'] },
  { label: 'Data & Cloud', icon: Database, items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Neon', 'Firebase', 'Render', 'Vercel'] },
]

const services = [
  'Web application development', 'Mobile app development', 'REST API architecture',
  'Authentication & role-based access', 'Third-party integrations', 'Deployment & enhancements',
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className={scrolled ? 'nav-wrap scrolled' : 'nav-wrap'}>
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#top" onClick={closeMenu} aria-label="Portfolio home">
            <span className="brand-mark">VRV</span>
            <span>vamsi<span className="accent-dot">.</span>dev</span>
          </a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#work" onClick={closeMenu}>Projects</a>
            <a href="#expertise" onClick={closeMenu}>Expertise</a>
            <a href="#contact" onClick={closeMenu} className="nav-cta">Let’s talk <ArrowUpRight size={15} /></a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow hero-enter"><span className="status-dot" /> {profile.name} · {profile.availability}</div>
            <h1 className="hero-enter delay-one">I build digital products that <span>move businesses forward.</span></h1>
            <p className="hero-lead hero-enter delay-two">Full Stack Developer with 1+ years of hands-on experience delivering scalable web and mobile applications—from first idea to production.</p>
            <div className="hero-actions hero-enter delay-three">
              <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={18} /></a>
              <a className="button button-outline" href="/V-R-Vamsikrishna-Resume.pdf" download>Download résumé <Download size={17} /></a>
              <a className="text-link" href="#contact">Start a project <ArrowUpRight size={17} /></a>
            </div>
            <div className="hero-socials hero-enter delay-three" aria-label="Social profiles">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><ContactRound size={16} /> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><GitFork size={16} /> GitHub</a>
            </div>
          </div>
          <div className="hero-visual hero-enter delay-two" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="portrait-frame">
              <img className="portrait-image" src={profilePhoto} alt="V R Vamsikrishna" />
              <div className="portrait-shade" />
              <div className="portrait-caption">
                <span>V R Vamsikrishna</span>
                <small>Full Stack Developer</small>
              </div>
            </div>
            <div className="developer-badge"><Code2 size={18} /><span><small>Current focus</small>Web + Mobile Products</span></div>
            <div className="floating-chip chip-one"><Database size={16} /> PostgreSQL</div>
            <div className="floating-chip chip-two"><Smartphone size={16} /> React Native</div>
          </div>
          <div className="hero-stats hero-enter delay-three">
            <div><strong>1+</strong><span>Year experience</span></div>
            <div><strong>5</strong><span>Project verticals</span></div>
            <div><strong>360°</strong><span>Development lifecycle</span></div>
          </div>
        </section>

        <section id="about" className="section container about reveal">
          <div className="section-label"><span>01</span> About</div>
          <div className="about-content">
            <h2>From business requirement to <em>working software.</em></h2>
            <div className="about-copy">
              <p>I design, develop, integrate, and deploy practical digital products for real-world business needs. My work spans business websites, internal HR platforms, hyperlocal commerce, and location-driven mobile applications.</p>
              <p>I’m comfortable owning the complete development lifecycle: discovery, architecture, interface development, backend systems, databases, third-party integrations, testing, deployment, and ongoing improvement.</p>
              <div className="location"><MapPin size={17} /> Based in {profile.location} · Working remotely</div>
            </div>
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="container">
            <div className="section-label reveal"><span>02</span> Selected work</div>
            <div className="section-heading reveal">
              <h2>Products built around <em>real problems.</em></h2>
              <p>Every project combines business thinking, clean user experience, and reliable engineering.</p>
            </div>
            <div className="project-list">
              {projects.map((project, index) => {
                const Icon = project.icon
                return (
                  <article className={`project-card reveal ${project.accent}`} key={project.title} style={{ '--delay': `${index * 70}ms` }}>
                    <div className="project-top">
                      <span className="project-number">{project.number}</span>
                      <div className="project-icon"><Icon size={25} /></div>
                    </div>
                    <div className="project-title-wrap">
                      <span className="project-type">{project.type}</span>
                      <h3>{project.title}</h3>
                    </div>
                    <p>{project.description}</p>
                    <ul>
                      {project.impact.map((item) => <li key={item}><Check size={14} />{item}</li>)}
                    </ul>
                    <div className="project-footer">
                      {project.liveUrl && (
                        <a className="project-live" href={project.liveUrl} target="_blank" rel="noreferrer">
                          View live project <ArrowUpRight size={16} />
                        </a>
                      )}
                      <div className="tech-row">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="expertise" className="section container expertise">
          <div className="section-label reveal"><span>03</span> Technical expertise</div>
          <div className="section-heading reveal">
            <h2>One developer. <em>Full product stack.</em></h2>
            <p>A versatile toolkit for building cohesive products across web, mobile, backend, and cloud.</p>
          </div>
          <div className="skills-grid">
            {skills.map(({ label, icon: Icon, items }, index) => (
              <div className="skill-card reveal" key={label} style={{ '--delay': `${index * 80}ms` }}>
                <div className="skill-icon"><Icon size={22} /></div>
                <h3>{label}</h3>
                <div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            ))}
          </div>
          <div className="integration-strip reveal">
            <span>Also experienced with</span>
            <div>JWT authentication · OTP services · Google Maps APIs · Payment gateways · Email services · Git/GitHub</div>
          </div>
        </section>

        <section className="section process-section">
          <div className="container process-grid">
            <div className="process-intro reveal">
              <div className="section-label"><span>04</span> How I work</div>
              <h2>A clear path from <em>idea to launch.</em></h2>
              <p>Transparent communication and thoughtful engineering at every stage.</p>
            </div>
            <div className="process-steps">
              {['Understand the requirement', 'Plan the architecture', 'Design & develop', 'Test, deploy & improve'].map((step, index) => (
                <div className="process-step reveal" key={step}>
                  <span>0{index + 1}</span><h3>{step}</h3><ChevronRight size={20} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section container reveal">
          <div className="contact-card">
            <div className="contact-spark"><Sparkles size={28} /></div>
            <div className="eyebrow"><span className="status-dot" /> Open to new opportunities</div>
            <h2>Have a product in mind?<br /><em>Let’s build it well.</em></h2>
            <p>Available for web applications, mobile apps, APIs, integrations, deployment, and ongoing product development.</p>
            <a className="button button-light" href={`mailto:${profile.email}?subject=New project enquiry`}>Start a conversation <ArrowUpRight size={18} /></a>
            <a className="resume-link" href="/V-R-Vamsikrishna-Resume.pdf" download><Download size={15} /> Download my résumé</a>
            <div className="contact-socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><ContactRound size={17} /> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><GitFork size={17} /> GitHub</a>
            </div>
            <div className="service-cloud">
              {services.map((service) => <span key={service}>{service}</span>)}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <a className="brand" href="#top"><span className="brand-mark">VRV</span><span>vamsi<span className="accent-dot">.</span>dev</span></a>
        <p>Building practical software for ambitious businesses.</p>
        <div className="footer-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><ContactRound size={16} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitFork size={16} /></a>
          <a href="#top" className="back-top">Back to top <ArrowUpRight size={15} /></a>
        </div>
      </footer>
    </div>
  )
}

export default App
