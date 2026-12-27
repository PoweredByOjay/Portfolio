import React, { useEffect, useState } from 'react';

const projects = [
  {
    id: 'identity',
    number: '01',
    title: 'A brand built to show up',
    type: 'Identity · QIIT Technologies',
    image: 'portfolio-26.jpg',
    alt: 'QIIT Technologies stationery and brand collateral in blue and yellow',
    className: 'project-card--identity',
    gallery: ['portfolio-21.jpg', 'portfolio-22.jpg', 'portfolio-23.jpg', 'portfolio-24.jpg', 'portfolio-25.jpg', 'portfolio-27.jpg', 'portfolio-28.jpg', 'portfolio-29.jpg', 'portfolio-30.jpg', 'portfolio-31.jpg'],
    description: 'A flexible visual identity for QIIT Technologies, carried across stationery, apparel, accessories and everyday brand touchpoints.',
  },
  {
    id: 'campaigns',
    number: '02',
    title: 'Campaigns with energy',
    type: 'Campaigns · Social & print',
    image: 'portfolio-13.jpg',
    alt: 'Bright Gadget Plug promotional flyer design',
    className: 'project-card--campaigns',
    gallery: ['portfolio-11.jpg', 'portfolio-12.jpg', 'portfolio-13.jpg', 'portfolio-14.jpg', 'portfolio-15.jpg', 'portfolio-16.jpg', 'portfolio-17.jpg', 'portfolio-18.jpg', 'portfolio-19.jpg', 'portfolio-20.jpg'],
    description: 'A selection of promotional artwork made for events, food, education and community campaigns. Each piece is designed to earn attention quickly and keep the message clear.',
  },
  {
    id: 'digital',
    number: '03',
    title: 'Travel, made inviting',
    type: 'Digital · Web & app concepts',
    image: 'portfolio-32.jpg',
    alt: 'Travel booking website concept shown on laptop and mobile screens',
    className: 'project-card--digital',
    gallery: ['portfolio-32.jpg', 'portfolio-35.jpg'],
    description: 'A travel experience concept that brings destination discovery and trip planning into one warm, approachable interface.',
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

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Ojay Graphics home"><span className="wordmark-mark">O</span><span>OJAY<br />GRAPHICS</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work <Arrow diagonal /></a>
          <a href="#about">About <Arrow diagonal /></a>
          <a className="nav-contact" href="#contact">Let’s talk <Arrow diagonal /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero page-shell">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Independent designer · Ojay Graphics</p>
            <h1>Good design<br />makes you <span className="hero-emphasis">feel</span><span className="hero-period">.</span></h1>
            <div className="hero-bottom">
              <p className="hero-intro">I create thoughtful identities, bold campaigns and digital experiences that help ideas stand out.</p>
              <a className="round-link" href="#work" aria-label="Explore selected work"><Arrow /></a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Portrait of the designer">
            <div className="hero-photo-frame"><img src="/work/portfolio-04.jpg" alt="Portrait of Ojay Graphics designer" /></div>
            <div className="hero-stamp"><span>MAKE<br />IT</span><strong>MATTER</strong><i>✳</i></div>
            <div className="hero-note">Curious mind.<br />Careful craft.</div>
            <span className="hero-side-label">DESIGN / DETAIL / IMPACT</span>
          </div>
          <div className="hero-index"><span>PORTFOLIO — 2025/26</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="work-section page-shell" id="work">
          <div className="section-heading">
            <div><p className="eyebrow">A few things I’ve made</p><h2>Selected work<span className="hero-period">.</span></h2></div>
            <p>Different briefs, one goal:<br />make the idea impossible to miss.</p>
          </div>
          <div className="project-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} onOpen={setActiveProject} />)}</div>
          <div className="work-footnote"><span>IDENTITIES / CAMPAIGNS / DIGITAL</span><span>MORE GOOD THINGS IN PROGRESS <i>✳</i></span></div>
        </section>

        <section className="about-section" id="about">
          <div className="about-inner page-shell">
            <p className="eyebrow">A little about how I work</p>
            <div className="about-copy"><h2>Clear idea.<br /><em>Distinct voice.</em><br />Lasting impression.</h2><div className="about-aside"><span className="asterisk">✳</span><p>I’m Ojay, a graphic designer drawn to the details that make a brand feel like itself. From the first sketch to the final rollout, I bring clarity, character and care to every piece.</p><a href="#contact" className="text-link">Have something in mind? <Arrow diagonal /></a></div></div>
            <div className="services-row"><span>WHAT I CAN HELP WITH</span><div><span>Brand identity</span><span>Campaign design</span><span>Digital experiences</span><span>Print & collateral</span></div></div>
          </div>
        </section>

        <section className="contact-section page-shell" id="contact">
          <div className="contact-top"><p className="eyebrow">Have a good one in mind?</p><span className="contact-orbit">✳</span></div>
          <h2>Let’s make<br /><span>it matter.</span></h2>
          <a className="contact-cta" href="mailto:">Start a conversation <Arrow diagonal /></a>
          <footer className="site-footer"><a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">O</span><span>OJAY<br />GRAPHICS</span></a><span>© {new Date().getFullYear()} Ojay Graphics</span><a href="#top">Back to top ↑</a></footer>
        </section>
      </main>
      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}
