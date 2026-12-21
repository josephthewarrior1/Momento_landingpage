import { useEffect, useRef, useState } from 'react';
import { APP_URL } from './config.js';
import { priceFor, orderChat } from './inquiry.js';
import { recordOrderChat, recordNameTrial } from './publicFunnel.js';
import EditionArtwork from './editions/EditionArtwork.jsx';
import OpeningLabel from './editions/OpeningLabel.jsx';
import DesignGallery from './DesignGallery.jsx';
import { editions, quickChoices, studioRoot, cleanName, readTrial, rememberTrial, rememberDesign, sampleDay, samples } from './tryInvitation.js';
import './try-invitation.css';

export function useTrial() {
  const [current, setCurrent] = useState({ design: samples[0].id, groomName: '', brideName: '', date: '' });
  const [now, setNow] = useState(null);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    function restore() {
      setCurrent(readTrial());
      setNow(Date.now());
    }
    restore();
    const pageshow = e => { if (e.persisted) restore(); };
    window.addEventListener('pageshow', pageshow);
    return () => window.removeEventListener('pageshow', pageshow);
  }, []);
  const design = samples.find(s => s.id === current.design) || samples[0];
  function choose(id) {
    rememberDesign(id);
    setCurrent(state => ({ ...state, design: id }));
  }
  function change(field, value) {
    const next = field ? { ...current, [field]: value } : { ...current, groomName: '', brideName: '', date: '' };
    if (!next.groomName && !next.brideName) next.date = '';
    setCurrent(next);
    const saved = rememberTrial(next);
    setUnavailable(!saved && Boolean(cleanName(next.groomName) && cleanName(next.brideName)));
  }
  return { ...current, design, now, change, choose, unavailable };
}

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>;
}

export function LiveCover({ design, trial, locale, compact = false }) {
  const id = locale === 'id';
  const names = [cleanName(trial.groomName) || design.names[0], cleanName(trial.brideName) || design.names[1]];
  const day = trial.date || sampleDay(design.day, trial.now);
  if (design.label) {
    const date = new Intl.DateTimeFormat(id ? 'id-ID' : 'en-GB', {
      year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
    }).format(new Date(day));
    return <EditionArtwork key={design.id} look={design.id} studioRoot={studioRoot} names={names} src={design.image}
      second={design.second} seal="/assets/try/editions/velluto-seal.webp"
      date={date} thumbnail={compact} />;
  }
  const [year, month, date] = day.split('-');
  const weekday = new Intl.DateTimeFormat(id ? 'id-ID' : 'en-GB', { weekday: 'long', timeZone: 'UTC' }).format(new Date(day));
  const serambi = design.id === 'serambi-biru';
  const dear = design.id === 'dear-us';
  const [first, second] = dear ? [names[1], names[0]] : names;
  const widest = Math.max(...names.map(v => [...v].length));
  const length = names.join('').length;
  const stacked = serambi || length > 14;
  const size = serambi ? Math.min(16, 98 / widest) :
    stacked ? Math.min(11.4, 138 / widest) : Math.min(15.6, 140 / (length + 1.8));
  const loading = compact ? 'lazy' : 'eager';
  return <div className="try-cover" data-look={design.id} data-stacked={stacked || undefined}
    style={{ '--name-size': size + 'cqi' }} aria-hidden="true">
    {dear ? <span className="try-people">
        <img src="/assets/try/bride.webp" alt="" loading={loading}/>
        <img src={design.image} alt="" loading={loading}/>
        <svg viewBox="0 0 80 70" fill="none" aria-hidden="true"><path d="M38 62C23 43 4 32 7 17c3-14 17-14 29 4C44-3 72 0 72 16c0 17-19 27-34 46Z" stroke="currentColor" strokeLinecap="round" strokeWidth="4.5"/></svg>
      </span> :
      <img className="try-paper" key={design.id} src={design.image} loading={loading} alt=""
        fetchPriority={compact ? 'low' : 'high'} />}
    {design.id === 'puspa-jawa' && <img className="try-envelope" src="/assets/try/envelope.webp" alt="" loading={loading} />}
    <span className="try-invitation-title">
      <span className="try-overline">{dear ? 'Two hearts, one happy day' : id ? 'Pernikahan' : 'The wedding of'}</span>
      <span className="try-pair"><bdi>{first}</bdi> <i>&amp;</i> <bdi>{second}</bdi></span>
    </span>
    <time dateTime={day}><span>{weekday}</span><span>{date}<i/>{month}<i/>{year}</span></time>
  </div>;
}

export function TryInvitation({ locale, catalog, trial }) {
  const id = locale === 'id';
  const { design, groomName, brideName } = trial;
  const [browsing, setBrowsing] = useState(false);
  const [missing, setMissing] = useState('');
  const artwork = useRef(null);
  const first = useRef(null);
  const second = useRef(null);
  const price = priceFor(catalog, 'digital', design.premium);
  const href = APP_URL + '/demo/' + design.id + '?intro=1' + (price ? '&package=digital' : '');
  const order = APP_URL + (price ? '/portal/beli?template=' + design.id + '&package=digital' : '/paket?template=' + design.id);
  const openLabel = id ? 'Buka undangan' : 'Open invitation';
  const empty = !groomName.trim() && !brideName.trim();
  function choose(sample) {
    trial.choose(sample.id);
    // Typing a name can leave the artwork above the keyboard on a small phone.
    requestAnimationFrame(() => {
      const cover = artwork.current;
      if (cover && cover.getBoundingClientRect().top < 0 && window.innerWidth <= 760) {
        cover.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    });
  }
  function proceed(event) {
    if (empty) return;
    if (!cleanName(groomName) || !cleanName(brideName)) {
      event.preventDefault();
      const target = !cleanName(groomName) ? first : second;
      setMissing(target === first ? 'groomName' : 'brideName');
      target.current?.focus();
      return;
    }
    if (rememberTrial(trial)) recordNameTrial(APP_URL, design.id);
  }
  function enter(event) {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
    event.preventDefault();
    if (event.currentTarget === first.current) second.current?.focus();
    else event.currentTarget.closest('.try-edit')?.querySelector('.try-open')?.click();
  }
  const reset = () => {
    setMissing('');
    trial.change();
  };
  return <div className="try-layout bl-container">
    <div className="try-heading">
      <h1>{id ? 'Undangan dengan' : 'An invitation with'}{' '}<em>{id ? 'nama kalian.' : 'your names.'}</em></h1>
      <p>{id ? 'Coba gratis, tanpa daftar.' : 'Try it free. No sign-up needed.'}</p>
    </div>
    <div className="try-display">
      <a ref={artwork} className="try-art" href={href} onClick={proceed} aria-label={openLabel + ' · ' + design.name}>
        <LiveCover design={design} trial={trial} locale={locale}/>
      </a>
      <div className="try-browse">
        <div className="try-caption" aria-live="polite" aria-atomic="true">
        <span>{design.name}{design.premium && ' · Premium'}</span>
        <span>{design.label?.[id ? 0 : 1] || ({
          'puspa-jawa': id ? 'Adat Jawa' : 'Javanese',
          heritage: id ? 'Klasik' : 'Classic',
          'dear-us': id ? 'Buku kenangan' : 'Scrapbook',
          'serambi-biru': id ? 'Baru · Tanpa foto' : 'New · No photos needed',
        })[design.id]}</span>
        </div>
        <button className="try-gallery-link" type="button" aria-haspopup="dialog" onClick={() => setBrowsing(true)}>
          <svg aria-hidden="true" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4">
            <rect x="1" y="1" width="6" height="6" rx="1"/><rect x="11" y="1" width="6" height="6" rx="1"/>
            <rect x="1" y="11" width="6" height="6" rx="1"/><rect x="11" y="11" width="6" height="6" rx="1"/>
          </svg>
          {id ? 'Coba ' + editions.length + ' desain' : 'Try ' + editions.length + ' designs'}
        </button>
      </div>
    </div>
    <div className="try-edit">
      <div className="try-fields">
        {['groomName', 'brideName'].map((field, index) => <label key={field}>
          {id ? ['Nama pria', 'Nama wanita'][index] : ['Groom’s name', 'Bride’s name'][index]}
          <input ref={index ? second : first} type="text" autoCapitalize="words" autoComplete="off" maxLength={32}
            placeholder={design.names[index]} value={trial[field]} enterKeyHint={index ? 'go' : 'next'}
            aria-invalid={missing === field || undefined} aria-describedby={missing === field ? 'try-note' : undefined}
            onKeyDown={enter} onChange={e => { setMissing(''); trial.change(field, e.target.value); }} />
        </label>)}
      </div>
      {(missing || trial.unavailable) && <p className="try-note" id="try-note" role="status">
        {trial.unavailable ? (id ? 'Penyimpanan tab diblokir. Di halaman demo, ketuk “Coba nama” untuk mengisi ulang.' : 'Tab storage is blocked. Use “Coba nama” inside the demo to re-enter your names.') :
          (id ? 'Lengkapi kedua nama atau kosongkan keduanya untuk melihat contoh.' : 'Fill in both names or clear both to view a sample.')}
        {!empty && <button type="button" onClick={reset}>{id ? 'Hapus nama' : 'Clear names'}</button>}
      </p>}
      <div className="try-switch" role="group" aria-label={id ? 'Ganti desain' : 'Switch design'}>
        {quickChoices(design).map(sample => <button key={sample.id} type="button" data-sample={sample.id}
          aria-pressed={sample === design} onClick={() => choose(sample)}>
          <i aria-hidden="true" style={sample.label ? {backgroundImage: 'url(' + (sample.swatch || sample.image) + ')'} : undefined}/>{sample.name}
        </button>)}
      </div>
      <a className="try-open" href={href} onClick={proceed}>
        <OpeningLabel look={design.id}>{openLabel}</OpeningLabel>
      </a>
      <div className="try-price">
        <a href={order} onClick={proceed}>{price ?
          <>{id ? 'Pesan' : 'Order'} {design.premium ? 'Premium' : id ? 'Standar' : 'Standard'} <strong>{price}</strong> {id ? 'per acara' : 'per event'}</> :
          (id ? 'Lihat paket & harga' : 'View plans & pricing')} <Arrow/></a>
      </div>
      <div className="try-links">
        <a href={APP_URL + '/koleksi'}>{id ? 'Koleksi lengkap' : 'Full collection'}</a>
        <span aria-hidden="true">·</span>
        <a href={orderChat({ design: design.name, plan: price ? (design.premium ? 'Undangan Digital Premium' : 'Undangan Digital Standar') : null })} target="_blank" rel="noopener noreferrer"
          onClick={() => recordOrderChat(APP_URL, design.id)}>{id ? 'Tanya via WhatsApp' : 'Ask on WhatsApp'}</a>
      </div>
    </div>
    {browsing && <DesignGallery locale={locale} trial={trial} Cover={LiveCover} catalog={catalog}
      onClose={() => setBrowsing(false)}
      onChoose={sample => { setBrowsing(false); choose(sample); }} />}
  </div>;
}
