import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUp, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import './style.css';
import { profile, skills, experience, education, categories, projects } from './data';

const contacts = [
  { label: 'Email', value: profile.email, href: 'mailto:' + profile.email, copy: profile.email },
  { label: 'Phone', value: profile.phoneDisplay, href: 'tel:' + profile.phoneIntl, copy: profile.phone },
  { label: 'LinkedIn', value: 'linkedin.com/in/walaa-salah-a4720810a', href: profile.linkedIn, external: true },
  { label: 'GitHub', value: 'github.com/walaasalah', href: profile.github, external: true },
];

function Tags({ items }: { items: string[] }) {
  return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function Reveal({ className = '', delay = 0, children }: { className?: string; delay?: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={(className + ' reveal' + (shown ? ' in' : '')).trim()} style={{ '--d': `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

function Section({ id, title, children, reveal = true }: { id: string; title: string; children: ReactNode; reveal?: boolean }) {
  return (
    <section className="section" id={id} aria-labelledby={id + '-title'}>
      <div className="wrap section-grid">
        <h2 id={id + '-title'}>{title}</h2>
        {reveal ? <Reveal className="section-body">{children}</Reveal> : <div className="section-body">{children}</div>}
      </div>
    </section>
  );
}

function ApiPanel() {
  const lines = [
    <><span className="k">"name"</span>: <span className="s">"Walaa Salah"</span>,</>,
    <><span className="k">"role"</span>: <span className="s">"Full Stack Developer"</span>,</>,
    <><span className="k">"backend"</span>: [<span className="s">"C#"</span>, <span className="s">"ASP.NET Core"</span>, <span className="s">"Web Forms"</span>, <span className="s">"SQL Server"</span>],</>,
    <><span className="k">"frontend"</span>: [<span className="s">"React"</span>, <span className="s">"Next.js"</span>]</>,
  ];
  return (
    <div className="api" aria-hidden="true">
      <div className="api-bar">
        <span className="api-method">GET</span>
        <span className="api-path">/developers/walaa-salah</span>
        <span className="api-status">200 OK</span>
      </div>
      <pre className="api-body">
        <span className="line" style={{ '--i': 0 } as CSSProperties}>{'{'}</span>
        {lines.map((line, index) => (
          <span className="line indent" style={{ '--i': index + 1 } as CSSProperties} key={index}>{line}</span>
        ))}
        <span className="line" style={{ '--i': lines.length + 1 } as CSSProperties}>{'}'}</span>
      </pre>
    </div>
  );
}

function Shot({ project }: { project: (typeof projects)[number] }) {
  const [failed, setFailed] = useState(false);
  const src = import.meta.env.BASE_URL + 'projects/' + project.slug + '.webp';
  return (
    <div className="shot">
      {failed ? (
        <span className="shot-fallback" aria-hidden="true">{project.category}</span>
      ) : (
        <img src={src} width="1200" height="600" loading="lazy" decoding="async" alt={'Screenshot of the ' + project.name + ' project'} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  return (
    <Reveal className="cell" delay={(index % 2) * 110}>
    <article className="feature">
      <Shot project={project} />
      <div className="feature-body">
        <p className="stack">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <Tags items={project.tech} />
        <ProjectLink project={project} />
      </div>
    </article>
    </Reveal>
  );
}

function ProjectLink({ project }: { project: (typeof projects)[number] }) {
  return (
    <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
      Live demo<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> of {project.name} (opens in a new tab)</span>
    </a>
  );
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  const [copied, setCopied] = useState('');
  const [filter, setFilter] = useState('All');
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const visible = filter === 'All' ? projects : projects.filter(p => p.category === filter);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // The selected theme still applies for this visit.
    }
  }, [theme]);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['skills', 'experience', 'projects', 'contact'];
    const updateActiveSection = () => {
      const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
      const marker = Math.max(headerHeight + 24, window.innerHeight * 0.4);
      let current = '';
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section) {
          const bounds = section.getBoundingClientRect();
          if (bounds.top <= marker && bounds.bottom > headerHeight) current = id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = 'contact';
      setActiveSection(current);
    };
    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const nextTheme: 'light' | 'dark' = theme === 'dark' ? 'light' : 'dark';

  async function copyText(text: string, label: string) {
    let message = label + ' copied';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      message = 'Copy failed. Select the text and copy it.';
    }
    setCopied(message);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(''), 2600);
  }

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap nav">
          <a className="brand" href="#top" aria-label="Walaa Salah, back to top">Walaa Salah</a>
          <nav id="primary-navigation" className={menuOpen ? 'is-open' : ''} aria-label="Main">
            <a href="#skills" className={activeSection === 'skills' ? 'active' : ''} aria-current={activeSection === 'skills' ? 'location' : undefined} onClick={() => { setActiveSection('skills'); setMenuOpen(false); }}>Skills</a>
            <a href="#experience" className={activeSection === 'experience' ? 'active' : ''} aria-current={activeSection === 'experience' ? 'location' : undefined} onClick={() => { setActiveSection('experience'); setMenuOpen(false); }}>Experience</a>
            <a href="#projects" className={activeSection === 'projects' ? 'active' : ''} aria-current={activeSection === 'projects' ? 'location' : undefined} onClick={() => { setActiveSection('projects'); setMenuOpen(false); }}>Projects</a>
            <a href="#contact" className={activeSection === 'contact' ? 'active' : ''} aria-current={activeSection === 'contact' ? 'location' : undefined} onClick={() => { setActiveSection('contact'); setMenuOpen(false); }}>Contact</a>
          </nav>
          <button className="icon-button theme-toggle" type="button" onClick={() => setTheme(nextTheme)} aria-label={'Switch to ' + nextTheme + ' theme'}>
            {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen(open => !open)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 id="hero-title">{profile.name}</h1>
              <p className="role">{profile.role}</p>
              <p className="lead">
                I design and build web applications end to end, from APIs and databases with ASP.NET Core and SQL Server to user interfaces with React and Next.js.
              </p>
              <div className="actions">
                <a className="button primary" href="#projects">See my projects</a>
                <a className="button" href={import.meta.env.BASE_URL + 'Walaa-Salah-Abbas-CV.pdf'} download>Download CV</a>
                <a className="button" href={'mailto:' + profile.email}>Email me</a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="portrait">
                <img src={import.meta.env.BASE_URL + 'walaa.webp'} width="800" height="1000" alt="Portrait of Walaa Salah" fetchPriority="high" decoding="async" />
              </div>
              <ApiPanel />
            </div>
          </div>
        </section>

        <Section id="skills" title="Skills">
          <div className="skill-list">
            {skills.map(group => (
              <article className="skill" key={group.title}>
                <div>
                  <h3>{group.title}</h3>
                  <p className="note">{group.note}</p>
                </div>
                <Tags items={group.items} />
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="timeline">
            {experience.map(job => (
              <li key={job.title}>
                <p className="period">{job.period}</p>
                <h3>{job.title}</h3>
                <p className="org">{job.org}</p>
                {job.summary && <p className="summary">{job.summary}</p>}
                <Tags items={job.tags} />
              </li>
            ))}
          </ol>
          <h3 className="subhead">Education</h3>
          <ul className="timeline plain">
            {education.map(item => (
              <li key={item.title}>
                <p className="period">{item.period}</p>
                <h4>{item.title}</h4>
                <p className="org">{item.org}</p>
                {item.tags && <Tags items={item.tags} />}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Projects" reveal={false}>
          <p className="section-intro">A selection of web apps and interfaces I’ve built, from full stack products to focused frontend experiences.</p>
          <div className="filters flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {['All', ...categories].map(name => {
              const count = name === 'All' ? projects.length : projects.filter(p => p.category === name).length;
              return (
                <button key={name} type="button" className="chip" aria-pressed={filter === name} onClick={() => setFilter(name)}>
                  {name} <span className="count">{count}</span>
                </button>
              );
            })}
          </div>
          <p className="sr-only" role="status">{'Showing ' + visible.length + ' projects'}</p>
          <div className="cards">
            {visible.map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <p className="section-intro">Email or call me.</p>
          <ul className="contact-list">
            {contacts.map(item => (
              <li key={item.label}>
                <span className="contact-label">{item.label}</span>
                <a className="contact-value" href={item.href} {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {item.value}
                  {item.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
                {item.copy ? (
                  <button className="copy" type="button" onClick={() => copyText(item.copy, item.label)} aria-label={'Copy ' + item.label.toLowerCase()}>Copy</button>
                ) : <span />}
              </li>
            ))}
          </ul>
          <p className="copy-status" role="status">{copied}</p>
        </Section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <p>© {new Date().getFullYear()} Walaa Salah Abbas</p>
        </div>
      </footer>
      <a className={'to-top' + (showTop ? ' visible' : '')} href="#top" aria-label="Back to top">
        <ArrowUp size={22} aria-hidden="true" />
      </a>
    </>
  );
}

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element was not found');
createRoot(rootElement).render(<App />);
