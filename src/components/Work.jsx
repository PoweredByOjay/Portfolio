import { useMemo, useState } from 'react';
import { allWork, categories } from '../portfolio.js';
import Lightbox from './Lightbox.jsx';

const PAGE = 12;

export default function Work({ filter, onFilter }) {
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState(null);

  const items = useMemo(
    () => (filter === 'All' ? allWork : allWork.filter((w) => w.category === filter)),
    [filter],
  );

  const select = (name) => {
    onFilter(name);
    setShown(PAGE);
  };

  return (
    <section className="section shell" id="work">
      <div className="section-head reveal">
        <div>
          <p className="label">Selected work</p>
          <h2>Work with a<br /><span className="grad">point of view.</span></h2>
        </div>
        <p className="section-intro">Brand identities, campaigns and digital ideas made to connect clearly and leave a lasting impression.</p>
      </div>

      <div className="filters reveal" role="tablist" aria-label="Filter work">
        {['All', ...categories.map((c) => c.name)].map((name) => (
          <button
            key={name}
            role="tab"
            aria-selected={filter === name}
            className={`chip${filter === name ? ' is-active' : ''}`}
            onClick={() => select(name)}
          >
            {name}
            <sup>{name === 'All' ? allWork.length : categories.find((c) => c.name === name).items.length}</sup>
          </button>
        ))}
      </div>

      <div className="masonry" key={filter}>
        {items.slice(0, shown).map((item, i) => (
          <button
            key={item.src}
            className={`tile${item.isMark ? ' is-mark' : ''}`}
            style={{ animationDelay: `${(i % PAGE) * 40}ms` }}
            onClick={() => setOpen(i)}
            aria-label={`Open ${item.title}`}
          >
            <img src={item.src} alt={item.title} loading="lazy" decoding="async" />
            <span className="tile-info">
              <span>
                <small>{item.category}</small>
                {item.title}
              </span>
              <span className="tile-arrow" aria-hidden="true">↗</span>
            </span>
          </button>
        ))}
      </div>

      {shown < items.length && (
        <div className="more">
          <button className="btn btn-ghost" onClick={() => setShown((n) => n + PAGE)}>
            Show more <span aria-hidden="true">↓</span>
          </button>
        </div>
      )}

      {open !== null && <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
