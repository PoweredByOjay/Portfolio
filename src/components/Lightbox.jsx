import { useEffect, useRef } from 'react';

export default function Lightbox({ items, index, onChange, onClose }) {
  const touchX = useRef(null);
  const item = items[index];
  const go = (step) => onChange((index + step + items.length) % items.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  });

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="lightbox-bar">
        <span>{item.category} <i>/</i> {item.title}</span>
        <span className="lightbox-count">{String(index + 1).padStart(2, '0')} — {String(items.length).padStart(2, '0')}</span>
        <button className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
      </div>
      <figure className={`lightbox-stage${item.isMark ? ' is-mark' : ''}`} key={item.src}>
        <img src={item.src} alt={item.title} />
      </figure>
      {items.length > 1 && (
        <>
          <button className="icon-btn lightbox-nav prev" onClick={() => go(-1)} aria-label="Previous">←</button>
          <button className="icon-btn lightbox-nav next" onClick={() => go(1)} aria-label="Next">→</button>
        </>
      )}
    </div>
  );
}
