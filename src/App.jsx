import { useEffect, useState } from 'react';
import logo from './assets/logo.png';
import portrait from './assets/portrait.jpg';
import Work from './components/Work.jsx';
import { allWork, categories } from './portfolio.js';
import { WHATSAPP_URL, categoryBlurbs, clients, experience, tools } from './content.js';

const NAV = [
  ['Work', '#work'],
  ['Services', '#services'],
  ['About', '#about'],
];

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
  }, [open]);

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)} aria-label="Ojay Graphics home">
          <img src={logo} alt="" />
          <span>David Ojongwa<small>Graphic designer</small></span>
        </a>
        <nav className="nav" aria-label="Main">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn btn-primary nav-cta" href="#contact" onClick={() => setOpen(false)}>
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}

function RotatingBadge() {
  return (
    <svg className="badge-rotate" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path id="circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
      </defs>
      <text>
        <textPath href="#circle">MAKE IT MATTER • OJAY GRAPHICS • </textPath>
      </text>
      <text x="60" y="70" textAnchor="middle" className="badge-star">✳</text>
    </svg>
  );
}

function Hero() {
  const stats = [
    ['4+', 'Years designing'],
    [`${allWork.length}+`, 'Pieces shipped'],
    [`${clients.length}+`, 'Brands served'],
  ];
  return (
    <section className="hero shell" id="top">
      <div className="hero-copy">
        <p className="pill reveal"><span className="dot" /> Open for projects</p>
        <h1 className="reveal">
          Make a mark.<br />
          <span className="grad">Mean something.</span>
        </h1>
        <p className="hero-intro reveal">
          I’m David, a graphic designer turning ideas into bold brand identities, campaigns and digital experiences
          under <strong>Ojay Graphics</strong>.
        </p>
        <div className="hero-actions reveal">
          <a className="btn btn-primary" href="#work">View work <span aria-hidden="true">↓</span></a>
          <a className="btn btn-ghost" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Start a project <span aria-hidden="true">↗</span></a>
        </div>
        <dl className="stats reveal">
          {stats.map(([n, l]) => (
            <div key={l}><dt>{n}</dt><dd>{l}</dd></div>
          ))}
        </dl>
      </div>
      <div className="hero-visual reveal">
        <div className="portrait">
          <img src={portrait} alt="Portrait of graphic designer David Ojongwa" />
          <span className="portrait-tag">Identity · Campaigns · Digital</span>
        </div>
        <RotatingBadge />
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...clients, ...clients];
  return (
    <div className="marquee" aria-label="Brands I have worked with">
      <div className="marquee-track">
        {row.map((c, i) => (
          <span key={i} aria-hidden={i >= clients.length}>{c}<i>✳</i></span>
        ))}
      </div>
    </div>
  );
}

function Services({ onPick }) {
  return (
    <section className="section shell" id="services">
      <div className="section-head reveal">
        <div>
          <p className="label">Services</p>
          <h2>What I<br /><span className="grad">do best.</span></h2>
        </div>
        <p className="section-intro">Every category below opens its own collection in the gallery.</p>
      </div>
      <div className="services-carousel" role="region" aria-label="Portfolio category carousel">
        <div className="services-track">
          {[false, true].map((duplicate) => (
            <div className="services-group" key={duplicate ? 'duplicate' : 'original'} aria-hidden={duplicate || undefined}>
              {categories.map((c, i) => (
                <a key={c.id} href="#work" className="service" tabIndex={duplicate ? -1 : undefined} onClick={() => onPick(c.name)}>
                  <span className={`service-img ${['02 Logos', '03 Flyers', '05 T-Shirts'].includes(c.id) ? 'service-img--contain' : ''}`}><img src={c.cover} alt="" loading="lazy" /></span>
                  <span className="service-body">
                    <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="service-name">{c.name}</span>
                    {categoryBlurbs[c.name] && <span className="service-blurb">{categoryBlurbs[c.name]}</span>}
                    <span className="service-foot">
                      <span>{c.items.length} pieces</span>
                      <span className="service-arrow" aria-hidden="true">&#8599;</span>
                    </span>
                  </span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="shell">
        <div className="about-grid">
          <div className="reveal">
            <p className="label">About me</p>
            <h2>Ideas into <span className="grad">clear, bold</span> visual stories.</h2>
          </div>
          <div className="about-text reveal">
            <p>
              I’m David Ojongwa, a graphic designer with four years of experience. I turn ideas into clean, bold and
              purposeful visuals, from logos and full brand identities to campaign flyers and app interfaces, with care
              for both the message and the details.
            </p>
            <p className="edu"><span>Education</span>BSc Computer Science, Federal University of Kashere, 2021 — 2026</p>
            <div className="tools">
              {tools.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
          </div>
        </div>
        <div className="experience">
          {experience.map((e) => (
            <article key={e.name} className="exp reveal">
              <span className="exp-years">{e.years}</span>
              <h3>{e.name}</h3>
              <p>{e.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact shell" id="contact">
      <div className="contact-card reveal">
        <p className="pill"><span className="dot" /> Available for new projects</p>
        <h2>Let’s make<br /><span className="grad">it matter.</span></h2>
        <p>Have a brand, campaign or product that needs a strong visual voice? Tell me about it.</p>
        <a className="btn btn-primary btn-lg" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          Chat on WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
      <footer className="footer">
        <a href="#top" className="brand"><img src={logo} alt="" /><span>Ojay Graphics</span></a>
        <span>© {new Date().getFullYear()} David Ojongwa. All rights reserved.</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}

export default function App() {
  const [filter, setFilter] = useState('All');
  useReveal();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services onPick={setFilter} />
        <Work filter={filter} onFilter={setFilter} />
        <About />
        <Contact />
      </main>
    </>
  );
}
