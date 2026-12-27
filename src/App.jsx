import React, { useEffect, useState } from 'react';

const projects = [
  {
    id: 'payswift',
    number: '01',
    title: 'PaySwift',
    type: 'Product design / Fintech app',
    image: 'payswift-ui.jpg',
    alt: 'PaySwift fintech app concept and mobile interface screens',
    className: 'project-card--payswift',
    gallery: ['payswift-ui.jpg'],
    description: 'A clean, fast fintech app concept for everyday payments. The screens bring airtime, data, bills, transfers and transaction history into one straightforward mobile experience.',
  },
  {
    id: 'logos',
    number: '02',
    title: 'Marks with personality',
    type: 'Logo design / Selected identities',
    image: 'logo-folio.jpg',
    alt: 'A collection of logo identities created for ISEC, QIIT Technologies, Chops Thrillz and other brands',
    className: 'project-card--logos',
    gallery: ['logo-folio.jpg', 'logo-isec.png', 'logo-qiit.png', 'logo-abulor.png'],
    description: 'A selection of identity marks created for different businesses and organisations, including ISEC, QIIT Technologies, Chops Thrillz, VerifyBuy and AbuLor Prestige Realty.',
  },
  {
    id: 'identity',
    number: '03',
    title: 'QIIT, across the details',
    type: 'Brand identity / QIIT Technologies',
    image: 'qiit-identity.jpg',
    alt: 'QIIT Technologies identity and brand applications',
    className: 'project-card--identity',
    gallery: ['qiit-identity.jpg', 'portfolio-21.jpg', 'portfolio-22.jpg', 'portfolio-23.jpg', 'portfolio-24.jpg', 'portfolio-25.jpg', 'portfolio-26.jpg', 'portfolio-27.jpg', 'portfolio-28.jpg', 'portfolio-29.jpg', 'portfolio-30.jpg', 'portfolio-31.jpg'],
    description: 'A flexible identity for QIIT Technologies, carried through stationery, apparel, accessories and a wide range of brand touchpoints.',
  },
  {
    id: 'campaigns',
    number: '04',
    title: 'Campaigns that get noticed',
    type: 'Social / Print / Event design',
    image: 'flyer-collection.jpg',
    alt: 'A portfolio spread of campaign flyers for events, food, education and community projects',
    className: 'project-card--campaigns',
    gallery: ['flyer-collection.jpg', 'portfolio-11.jpg', 'portfolio-12.jpg', 'portfolio-13.jpg', 'portfolio-14.jpg', 'portfolio-15.jpg', 'portfolio-16.jpg', 'portfolio-17.jpg', 'portfolio-18.jpg', 'portfolio-19.jpg', 'portfolio-20.jpg'],
    description: 'Promotional work across food, education, events and community campaigns. Each design gives the message a clear hierarchy and a distinct visual voice.',
  },
  {
    id: 'travel',
    number: '05',
    title: 'Hello Sauri',
    type: 'Digital design / Travel platform',
    image: 'portfolio-32.jpg',
    alt: 'Hello Sauri travel platform concept shown on desktop and mobile devices',
    className: 'project-card--travel',
    gallery: ['portfolio-32.jpg', 'portfolio-35.jpg'],
    description: 'Visual design for a travel platform helping people discover affordable bus, train and flight tickets, along with events happening around them.',
  },
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>;
}

function ProjectCard({ project, onOpen }) {
  return (
    <button className={`project-card ${project.className}`} onClick={() => onOpen(project)} aria-label={`View ${project.title} project`}>
      <span className="project-image-wrap">
        <img src={`/work/${project.image}`} alt={project.alt} loading="lazy" />
        <span className="project-open" aria-hidden="true"><Arrow diagonal /></span>
      </span>
      <span className="project-meta">
        <span className="project-title-line"><span className="project-number">{project.number}</span><span className="project-title">{project.title}</span></span>
        <span className="project-type">{project.type}</span>
      </span>
    </button>
  );
}

function ProjectDialog({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.classList.add('dialog-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('dialog-open');
    };
  }, [project, onClose]);

  if (!project) return null;
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button className="dialog-close" onClick={onClose} aria-label="Close project details">×</button>
        <div className="dialog-heading">
          <div><p className="eyebrow">Selected work / {project.number}</p><h2 id="dialog-title">{project.title}</h2></div>
          <p>{project.description}</p>
        </div>
        <div className={`dialog-gallery dialog-gallery--${project.id}`}>
          {project.gallery.map((image, index) => <img key={image} src={`/work/${image}`} alt={`${project.title}, view ${index + 1}`} loading={index > 2 ? 'lazy' : 'eager'} />)}
        </div>
      </section>
    </div>
  );
}

const experience = [
  { name: '48 Media', years: '2026 — Present', detail: 'Visual assets, social graphics and promotional materials for brands and agency clients.' },
  { name: 'Kech & Elle', years: '2025 — 2026', detail: 'Custom T-shirt designs for schools and institutions across Nigeria.' },
  { name: 'Hello Sauri', years: '2023 — 2025', detail: 'Visual design for a travel platform and its ticketing and event discovery experience.' },
  { name: 'Ignite Learning', years: '2022 — 2023', detail: 'Promotional and marketing design for education programmes and services.' },
];

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Ojay Graphics home">
          <img className="brand-logo" src="/work/ojay-logo.png" alt="Ojay" />
          <span className="wordmark-copy">DAVID OJONGWA<span>GRAPHIC DESIGNER</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work <Arrow diagonal /></a>
          <a href="#about">About <Arrow diagonal /></a>
          <a className="nav-contact" href="#contact">Let’s talk <Arrow diagonal /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero page-shell">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> David Ojongwa / Ojay Graphics</p>
            <h1>Make a mark.<br /><span className="hero-emphasis">Mean something.</span></h1>
            <div className="hero-bottom">
              <p className="hero-intro">I’m David, a graphic designer with four years of experience building clear, bold visual experiences.</p>
              <a className="round-link" href="#work" aria-label="Explore selected work"><Arrow /></a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Portrait of the designer">
            <div className="hero-photo-frame"><img src="/work/portfolio-04.jpg" alt="Portrait of graphic designer David Ojongwa" /></div>
            <div className="hero-stamp"><span>MAKE<br />IT</span><strong>MATTER</strong><i>✳</i></div>
            <div className="hero-note">Curious mind.<br />Careful craft.</div>
            <span className="hero-side-label">IDENTITY / CAMPAIGNS / DIGITAL</span>
          </div>
          <div className="hero-index"><span>INDEPENDENT DESIGNER / 2026</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="work-section page-shell" id="work">
          <div className="section-heading">
            <div><p className="eyebrow">Selected projects / 2022—2026</p><h2>Work with a point<br className="desktop-break" /> of view<span className="hero-period">.</span></h2></div>
            <p>Brand identities, campaigns and digital ideas made to connect clearly and leave a lasting impression.</p>
          </div>
          <div className="project-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} onOpen={setActiveProject} />)}</div>
          <div className="work-footnote"><span>IDENTITY / CAMPAIGN / PRODUCT / PRINT</span><span>DESIGNED WITH PURPOSE <i>✳</i></span></div>
        </section>

        <section className="about-section" id="about">
          <div className="about-inner page-shell">
            <p className="eyebrow">The person behind the pixels</p>
            <div className="about-copy">
              <h2>Ideas into<br /><em>clear, bold</em><br />visual stories.</h2>
              <div className="about-aside"><span className="asterisk">✳</span><p>I’m David Ojongwa, a graphic designer with four years of experience. I turn ideas into clean, bold and purposeful visual experiences, with care for both the message and the details.</p><a href="#contact" className="text-link">Let’s make something good <Arrow diagonal /></a></div>
            </div>
            <div className="experience-block">
              <div className="experience-label"><p className="eyebrow">Experience</p><span>Selected chapters</span></div>
              <div className="experience-list">{experience.map((item) => <article className="experience-item" key={item.name}><h3>{item.name}</h3><span className="experience-years">{item.years}</span><p>{item.detail}</p></article>)}</div>
            </div>
            <div className="about-bottom">
              <div className="education-line"><span>EDUCATION</span><p>BSc Computer Science <i> / </i> Federal University of Kashere <i> / </i> 2021—2026</p></div>
              <div className="services-row"><span>TOOLS I WORK WITH</span><div><span>CorelDRAW</span><span>Photoshop</span><span>Figma</span><span>Canva</span><span>Illustrator</span></div></div>
            </div>
          </div>
        </section>

        <section className="contact-section page-shell" id="contact">
          <div className="contact-top"><p className="eyebrow">Have a project in mind?</p><span className="contact-orbit">✳</span></div>
          <h2>Let’s make<br /><span>it matter.</span></h2>
          <a className="contact-cta" href="https://wa.me/2347066533073?text=Hello%20David%2C%20I%20have%20a%20design%20project%20in%20mind." target="_blank" rel="noreferrer">Start a WhatsApp conversation <Arrow diagonal /></a>
          <footer className="site-footer"><a className="wordmark footer-wordmark" href="#top"><img className="brand-logo" src="/work/ojay-logo.png" alt="Ojay" /><span className="wordmark-copy">DAVID OJONGWA<span>GRAPHIC DESIGNER</span></span></a><span>© {new Date().getFullYear()} David Ojongwa / Ojay Graphics</span><a href="#top">Back to top ↑</a></footer>
        </section>
      </main>
      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}
