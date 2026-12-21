import { useEffect, useRef, useState } from 'react';
import { categories, findDesigns, tierFor, tiers } from './tryInvitation.js';
import { priceFor } from './inquiry.js';
import './DesignGallery.css';

const batchSize = 12;

export default function DesignGallery({ locale, trial, onChoose, onClose, Cover, catalog }) {
  const id = locale === 'id';
  const dialog = useRef(null);
  const dismiss = useRef(null);
  const scroll = useRef(null);
  const more = useRef(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [noPhoto, setNoPhoto] = useState(false);
  const [limit, setLimit] = useState(batchSize);
  const available = filters => Object.keys(filters).filter(key =>
    !noPhoto || findDesigns(key, '', true).length);
  const results = findDesigns(category, query, noPhoto);
  const hasMore = results.length > limit;

  useEffect(() => {
    const el = dialog.current;
    const previousFocus = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    el.showModal();
    dismiss.current.focus({ preventScroll: true });
    return () => {
      el.close();
      document.body.style.overflow = overflow;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  // Only mount more covers as the visitor approaches the bottom of this list.
  useEffect(() => {
    if (!hasMore || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setLimit(old => old + batchSize);
    }, { root: scroll.current, rootMargin: '240px' });
    observer.observe(more.current);
    return () => observer.disconnect();
  }, [hasMore]);

  function startOver() {
    setLimit(batchSize);
    scroll.current.scrollTop = 0;
  }

  function toggle(checked) {
    setNoPhoto(checked);
    if (checked && !findDesigns(category, '', true).length) setCategory('all');
    startOver();
  }

  return <dialog className="try-gallery" aria-labelledby="try-gallery-title" ref={dialog}
    onCancel={event => { event.preventDefault(); onClose(); }}
    onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="tg-inner">
      <header>
        <h2 id="try-gallery-title">{id ? 'Pilih desain' : 'Pick a design'}</h2>
        <span className="tg-count" role="status">{results.length} {id ? 'desain' : 'designs'}</span>
        <button type="button" className="tg-dismiss" ref={dismiss} aria-label={id ? 'Tutup pilihan desain' : 'Close designs'} onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5"/></svg>
        </button>
      </header>
      <div className="tg-tools">
        <div className="tg-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>
          <input type="search" value={query} maxLength={80} autoComplete="off"
            placeholder={id ? 'Cari nama, suasana, atau adat' : 'Search by name or style'}
            aria-label={id ? 'Cari desain pilihan' : 'Find a design'} onChange={e => { setQuery(e.target.value); startOver(); }} />
        </div>
        <select aria-label={id ? 'Kategori desain' : 'Design category'} value={category}
          onChange={e => { setCategory(e.target.value); startOver(); }}>
          <option value="all">{id ? 'Semua gaya' : 'All styles'}</option>
          <optgroup label={id ? 'Paket' : 'Plans'}>
            {available(tiers).map(key => <option key={key} value={key}>{tiers[key][id ? 0 : 1]}</option>)}
          </optgroup>
          <optgroup label={id ? 'Gaya' : 'Styles'}>
            {available(categories).map(key => <option key={key} value={key}>{categories[key][id ? 0 : 1]}</option>)}
          </optgroup>
        </select>
        <label className="tg-no-photo"><input type="checkbox" checked={noPhoto} onChange={e => toggle(e.target.checked)}/>
          {id ? 'Tanpa foto' : 'No photo'}</label>
      </div>
      <div className="tg-scroll" ref={scroll}>
        <div className="tg-list">
          {results.slice(0, limit).map(design =>
            <button key={design.id} type="button" className="tg-option" aria-pressed={design.id === trial.design.id}
              aria-label={(id ? 'Coba ' : 'Try ') + design.name} onClick={() => onChoose(design)}>
              <span className="tg-cover" aria-hidden="true"><Cover design={design} trial={trial} locale={locale} compact /></span>
              <span className="tg-name">{design.name}</span>
              <span className="tg-price">{tiers[tierFor(design)][id ? 0 : 1]} {priceFor(catalog, 'digital', design.premium)}</span>
              <span className="tg-tag">{categories[design.category][id ? 0 : 1]}{design.noPhoto ? (id ? ' · Tanpa foto' : ' · No photo') : ''}</span>
            </button>)}
        </div>
        {hasMore && <button type="button" ref={more} className="tg-more" onClick={() => setLimit(old => old + batchSize)}>
          {id ? 'Lihat lebih banyak' : 'Show more'}</button>}
        {!results.length && <div className="tg-empty">
          <p>{id ? 'Belum ada desain yang cocok.' : 'No designs matched your search.'}</p>
          <button type="button" className="tg-more" onClick={() => {
            setCategory('all'); setQuery(''); setNoPhoto(false); startOver();
          }}>{id ? 'Lihat semua desain' : 'View all designs'}</button>
        </div>}
      </div>
    </div>
  </dialog>;
}
