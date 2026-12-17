import { useEffect, useRef, useState } from 'react';
import { APP_URL, CONTACT_EMAIL, WHATSAPP_NUMBER } from './config.js';
import { getCustomTemplates } from './customTemplates.js';
import { Brand } from './Brand.jsx';
import { Workflow, Faq, Closing } from './BlueLandingSections.jsx';
import { SEO } from './seo.js';
import { startingPrice } from './publicFunnel.js';
import './blue-landing.css';
import GuidedInvitation from './GuidedInvitation.jsx';

const asset = name => `/assets/landing/${name}`;
const app = path => `${APP_URL}${path}`;
const COPY = {
  id: {
    nav: ['Fitur', 'Desain', 'Cara kerja', 'Paket & harga'], start: 'Pilih desain', login: 'Masuk', from: 'Paket mulai', plans: 'Lihat paket & harga', more: 'Temukan gaya kalian', menu: 'Buka navigasi', close: 'Tutup',
    eyebrow: 'UNTUK CERITA YANG LAYAK DIRAYAKAN', hero: ['Cerita kalian.', 'Undangan yang', 'berkesan.'], intro: 'Lihat nama dan tanggal pernikahan kalian di undangan sebelum bayar. Bagikan link personal dan pantau RSVP di satu tempat.', demo: 'Coba nama kalian',
    sample: 'Contoh tampilan', rsvp: 'Konfirmasi diterima', attending: 'Nadia & keluarga · Akan hadir', personal: 'Personal untuk setiap tamu', recipient: 'Kepada yang tersayang,', guest: 'Nadia & keluarga', invite: 'Buka undangan',
    introEye: 'SATU UNDANGAN, BANYAK KENANGAN', introTitle: ['Indah saat dibuka.', 'Mudah saat disiapkan.'], introText: 'Sebuah ruang kecil untuk cerita besar kalian. Dari pilihan desain hingga konfirmasi tamu, setiap detail punya tempatnya.', editor: 'Ruang cerita kalian', saved: 'Draft tersimpan', photos: 'Foto & cerita', details: 'Detail acara', music: 'Musik pilihan', checks: ['Desain yang bisa dipersonalkan', 'Nyaman dibuka di ponsel', 'Siap dibagikan lewat tautan'], facts: [['Desain', 'Sesuai karakter kalian'], ['Personal', 'Sapaan untuk tiap tamu'], ['RSVP', 'Konfirmasi dalam satu tempat'], ['QR check-in', 'Tersedia di paket Buku Tamu']],
    featuresEye: 'DIRANCANG UNTUK HARI ISTIMEWA', featuresTitle: ['Detail kecil.', 'Kesan yang besar.'], featuresIntro: 'Semua yang kalian perlukan untuk mengundang, bercerita, dan menyambut.',
    features: [['palette', 'Desain yang terasa seperti kalian', 'Pilih gaya, isi nama, dan tambahkan foto. Jadikan setiap halaman bagian dari cerita kalian.'], ['heart', 'Lebih dari sekadar “akan hadir”', 'Kumpulkan konfirmasi dan doa baik dari orang-orang terdekat melalui undangan.'], ['image', 'Cerita, foto & lagu kalian', 'Simpan momen favorit dalam galeri dengan musik yang berarti.'], ['pin', 'Waktu dan tempat yang jelas', 'Bantu tamu menemukan jadwal dan lokasi perayaan dengan mudah.'], ['mail', 'Sapaan yang lebih personal', 'Bagikan tautan undangan dengan nama untuk setiap tamu.']],
    palette: 'Pilihan nuansa', wish: '“Bahagia selalu untuk kalian berdua. Sampai bertemu di hari istimewa!”', wishName: 'Nadia · Contoh ucapan', event: 'Resepsi pernikahan', date: 'Sabtu, 12 Juni 2027', time: '16.00 – 20.00 WIB', copied: 'Dengan hangat, untuk', link: 'Tautan personal',
    collectionEye: 'THE MOMENTO COLLECTION', collectionTitle: ['Beda cerita.', 'Beda cara merayakannya.'], collectionIntro: 'Buka demo lalu pilih “Coba nama”. Kalian bisa membandingkan desain tanpa daftar atau bayar.', all: 'Semua', classic: 'Klasik', floral: 'Floral', editorial: 'Editorial', traditional: 'Adat', exclusive: 'Exclusive Custom', collectionLink: 'Lihat semua desain', preview: 'Lihat demo', choose: 'Pilih desain', customIntro: 'Undangan custom yang dikerjakan khusus bersama tim Momento.', customDescription: 'Nuansa forest green, cincin melayang, dan galeri foto spiral untuk cerita kalian.', customPrice: 'Harga custom melalui konsultasi WhatsApp.', customPreview: 'Lihat Preview', consultPrice: 'Konsultasi Harga',
    hubEye: 'DARI UNDANGAN SAMPAI HARI H', hubTitle: ['Satu tempat.', 'Setiap momen terhubung.'], hubText: 'Siapkan undangan, pantau RSVP, lalu sambut tamu lewat buku tamu digital. Cerita yang indah, persiapan yang tertata.', hubFeatures: [['users', 'Daftar tamu', 'Nama dan tautan personal, tersimpan rapi.'], ['message', 'RSVP & ucapan', 'Lihat jawaban dari undangan kalian.'], ['qr', 'Sambutan tanpa repot', 'Petugas memindai QR atau check-in manual.'], ['chart', 'Rekap kehadiran', 'Pantau siapa yang sudah tiba di acara.']], hubDemo: 'Coba demo buku tamu', hubNote: 'Mulai dari Undangan Digital dulu. Jika opsi upgrade tersedia di portal, kalian bisa menambahkan Buku Tamu dengan membayar selisih harga.', guestbook: 'Buku tamu', search: 'Cari contoh nama tamu', present: 'Sudah hadir', waiting: 'Belum hadir', noGuests: 'Nama tidak ditemukan.', guestList: 'Daftar tamu contoh',
    briefTitle: 'Mulai dari cerita kalian.', briefIntro: 'Unduh rencana kalian. Untuk menghubungi tim, pilih Minta bantuan di halaman utama.', name: 'Nama kalian', eventDate: 'Tanggal acara', concept: 'Ceritakan konsepnya', placeholder: 'Misalnya: nuansa biru, foto prewedding, perayaan di taman…', save: 'Unduh rencana', whatsapp: 'Buka WhatsApp', email: 'Buka email', briefNote: 'Rencana diunduh ke perangkatmu. Tidak ada data yang dikirim otomatis.', success: 'Rencana berhasil diunduh.', skip: 'Langsung ke konten',
  },
  en: {
    nav: ['Features', 'Designs', 'How it works', 'Plans & pricing'], start: 'Browse designs', login: 'Sign in', from: 'Plans from', plans: 'Compare plans & pricing', more: 'Find your style', menu: 'Open navigation', close: 'Close',
    eyebrow: 'FOR STORIES WORTH CELEBRATING', hero: ['Your story.', 'An invitation', 'to remember.'], intro: 'Try a wedding invitation with your names. When you’re ready, send each guest a personal link and keep track of RSVPs.', demo: 'Try your names',
    sample: 'Sample preview', rsvp: 'RSVP received', attending: 'Nadia & family · Attending', personal: 'A personal welcome for every guest', recipient: 'With love, for', guest: 'Nadia & family', invite: 'Open invitation',
    introEye: 'ONE INVITATION, SO MANY MEMORIES', introTitle: ['A joy to open.', 'A breeze to create.'], introText: 'A little space for your biggest story. From choosing a design to receiving RSVPs, every detail has its place.', editor: 'Your story studio', saved: 'Draft saved', photos: 'Photos & story', details: 'Event details', music: 'Your music', checks: ['Make the design your own', 'Made for mobile moments', 'Ready to share with a link'], facts: [['Designs', 'Made to feel like you'], ['Personal', 'A welcome for every guest'], ['RSVP', 'Replies in one place'], ['QR check-in', 'Available with Guestbook']],
    featuresEye: 'MADE FOR YOUR SPECIAL DAY', featuresTitle: ['Little details.', 'Lasting impressions.'], featuresIntro: 'Everything you need to invite, share your story, and welcome your guests.',
    features: [['palette', 'A design that feels like you', 'Choose a style, add your names and favorite photos. Make every page part of your story.'], ['heart', 'More than an “I’ll be there”', 'Collect RSVPs and warm wishes from your favorite people through your invitation.'], ['image', 'Your photos, story & song', 'Keep your favorite moments in a gallery, with music that means something.'], ['pin', 'The right time and place', 'Help guests find the schedule and location of your celebration with ease.'], ['mail', 'A more personal hello', 'Share an invitation link with each guest’s name.']],
    palette: 'Choose a mood', wish: '“Wishing you both a lifetime of happiness. See you on your special day!”', wishName: 'Nadia · Sample wish', event: 'Wedding reception', date: 'Saturday, 12 June 2027', time: '4 – 8 PM · Jakarta time', copied: 'With a warm welcome, for', link: 'Personal link',
    collectionEye: 'THE MOMENTO COLLECTION', collectionTitle: ['Different stories.', 'Beautiful ways to tell them.'], collectionIntro: 'Try your names and date in a standard demo. See prices before you sign up.', all: 'All', classic: 'Classic', floral: 'Floral', editorial: 'Editorial', traditional: 'Traditional', exclusive: 'Exclusive Custom', collectionLink: 'Explore all designs', preview: 'View demo', choose: 'Choose design', customIntro: 'A custom invitation created personally with the Momento team.', customDescription: 'Forest green, floating wedding rings, and a spiral photo gallery for your story.', customPrice: 'Custom pricing through a WhatsApp consultation.', customPreview: 'View Preview', consultPrice: 'Discuss Pricing',
    hubEye: 'FROM THE INVITATION TO THE BIG DAY', hubTitle: ['One place.', 'Every moment connected.'], hubText: 'Create your invitation, follow your RSVPs, then welcome everyone with a digital guestbook. A beautiful story, thoughtfully organized.', hubFeatures: [['users', 'Your guest list', 'Names and personal links, neatly together.'], ['message', 'RSVPs & wishes', 'Keep up with replies to your invitation.'], ['qr', 'A warm, easy welcome', 'Staff scan a QR code or check in manually.'], ['chart', 'Attendance at a glance', 'See who has arrived at your event.']], hubDemo: 'Try the guestbook demo', hubNote: 'Start with a Digital Invitation. If your portal offers an upgrade, add Guestbook by paying the difference.', guestbook: 'Guestbook', search: 'Search sample guests', present: 'Checked in', waiting: 'Not here yet', noGuests: 'No matching names.', guestList: 'Sample guest list',
    briefTitle: 'It starts with your story.', briefIntro: 'Download your plan. To contact the team, choose Get help on the homepage.', name: 'Your names', eventDate: 'Event date', concept: 'Tell us about your idea', placeholder: 'Think blue tones, your favorite photos, a garden celebration…', save: 'Download your plan', whatsapp: 'Open WhatsApp', email: 'Open email', briefNote: 'Your plan downloads to your device. Nothing is sent automatically.', success: 'Your plan has been downloaded.', skip: 'Skip to content',
  },
};

function Icon({ name = 'spark', size = 22, ...props }) {
  const paths = {
    arrow: 'M5 12h14m-6-6 6 6-6 6', check: 'm5 12 4 4L19 6', play: 'm9 5 10 7-10 7Z', menu: 'M4 7h16M4 12h16M4 17h16', close: 'm6 6 12 12M6 18 18 6', heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',
    palette: 'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-3.7 1.4 1.4 0 0 1 .8-2.6h2.5A3.7 3.7 0 0 0 21 11c0-4.4-4-8-9-8ZM7 9h.01M10 6h.01M15 6h.01M18 9h.01', image: 'M3 3h18v18H3ZM3 16l5-5 5 5 3-3 5 5M15 8h.01', pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z', mail: 'M3 5h18v14H3ZM3 5l9 8 9-8', users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM17 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-4', message: 'M21 3H3v14h4v4l5-4h9ZM7 8h10M7 12h6', qr: 'M3 3h6v6H3ZM15 3h6v6h-6ZM3 15h6v6H3ZM15 15h2v2h4v4h-6ZM21 13v1M12 3v6M3 12h6M12 12v9', chart: 'M4 3v18h17M8 16v-5M13 16V7M18 16v-8', music: 'M9 18V5l11-2v12M9 5v4l11-2M9 18c0 4-7 4-7 0s7-4 7 0ZM20 15c0 4-7 4-7 0s7-4 7 0Z', spark: 'm12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z', search: 'M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm6 14 4 4', globe: 'M21 12a9 9 0 1 0-18 0 9 9 0 0 0 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z',
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d={paths[name] || paths.spark} /></svg>;
}

function Header({ locale, setLocale, t }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const header = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') { setOpen(false); trigger.current?.focus(); } };
    const onPointer = e => { if (!header.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('keydown', onKey); document.addEventListener('pointerdown', onPointer);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onPointer); };
  }, [open]);
  return <header ref={header} className="bl-nav-shell bl-container"><a href="#top" className="bl-brand" aria-label="Momento"><Brand /></a><nav id="bl-navigation" aria-label={locale === 'id' ? 'Navigasi utama' : 'Main navigation'} className={`bl-nav ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)}>{['#web-invitation', '#designs', '#how-it-works', app('/paket')].map((href, i) => <a key={href} href={href}>{t.nav[i]}</a>)}<a className="bl-mobile-login" href={app('/akses')}>{t.login}</a></nav><div className="bl-nav-actions"><button className="bl-language" type="button" aria-label={locale === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'} onClick={() => setLocale(locale === 'id' ? 'en' : 'id')}><Icon name="globe" size={15} />{locale.toUpperCase()}</button><a className="bl-nav-login" href={app('/akses')}>{t.login}<Icon name="arrow" size={16} /></a><button type="button" ref={trigger} className="bl-menu" aria-label={open ? t.close : t.menu} aria-expanded={open} aria-controls="bl-navigation" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button></div></header>;
}

function useStorefrontCatalog() {
  const [catalog, setCatalog] = useState(null);
  useEffect(() => {
    if (new URL(APP_URL, window.location.origin).origin !== window.location.origin) return;
    const controller = new AbortController();
    fetch('/api/builder/commerce/catalog', {
      signal: controller.signal, credentials: 'omit', mode: 'same-origin',
      referrerPolicy: 'no-referrer', headers: { Accept: 'application/json' },
    })
      .then(response => response.ok ? response.json() : null)
      .then(catalog => { if (!controller.signal.aborted) setCatalog(catalog); })
      .catch(() => { /* The pricing page remains accessible when offline. */ });
    return () => controller.abort();
  }, []);
  return catalog;
}

function PlanLink({ t, catalog, locale }) {
  const price = startingPrice(catalog);
  return <div className="bl-hero-note">
    <a className="bl-price-link" href={app('/paket')}>
      {price ? [t.from, price, locale === 'id' ? '/ acara' : '/ event'].join(' ') : t.plans}
      <Icon name="arrow" size={15} />
    </a>
    <a className="bl-guide-link" href="#pendampingan">{locale === 'id' ? 'Minta bantuan' : 'Get help'} ↗</a>
  </div>;
}

function Hero({ t, locale, setLocale, catalog }) {
  return <section className="bl-hero" id="top"><div className="bl-hero-orb bl-hero-orb--one" /><div className="bl-hero-orb bl-hero-orb--two" /><Header t={t} locale={locale} setLocale={setLocale} /><div className="bl-container bl-hero-grid"><div className="bl-hero-copy"><span className="bl-hero-eyebrow"><Icon name="spark" size={15} />{t.eyebrow}</span><h1>{t.hero[0]}<br />{t.hero[1]}<br /><em>{t.hero[2]}</em></h1><p>{t.intro}</p><div className="bl-hero-actions"><a className="bl-button bl-button--white" href={app('/koleksi')}>{t.start}<Icon name="arrow" size={18} /></a><a className="bl-demo-link" href={app('/demo/eloise')}><span><Icon name="play" size={15} /></span>{t.demo}</a></div><PlanLink t={t} catalog={catalog} locale={locale} /></div>
    <div className="bl-hero-art"><div className="bl-arch" /><div className="bl-orbit" /><div className="bl-invitation-sheet" aria-hidden="true"><span>WITH LOVE</span><div>A <i>&</i> K</div><p>Arga & Kirana</p><small>12 · 06 · 2027</small><img src={asset('atelier-couple-2.webp')} alt="" /><span>THE BEGINNING OF FOREVER</span></div><a className="bl-phone" href={app('/demo/eloise')} aria-label={`${t.demo} Eloise`}><div className="bl-phone-speaker" /><img src={asset('atelier-couple-1.webp')} alt={locale === 'id' ? 'Contoh foto pernikahan dalam undangan Momento' : 'A wedding photo in a sample Momento invitation'} fetchPriority="high" width="1400" height="934" /><div className="bl-phone-shade" /><div className="bl-phone-heading"><span>THE WEDDING OF</span><strong>Arga <i>&</i><br />Kirana</strong><small>12 JUNE 2027</small></div><div className="bl-phone-bottom"><small>{t.recipient}</small><b>{t.guest}</b><span>{t.invite}<Icon name="arrow" size={14} /></span></div></a><div className="bl-float bl-rsvp"><span className="bl-float-icon"><Icon name="check" /></span><div><small>{t.sample} · RSVP</small><strong>{t.rsvp}</strong><span>{t.attending}</span></div><i aria-hidden="true" /></div><div className="bl-float bl-personal"><div className="bl-avatar-stack"><img src={asset('atelier-couple-3.webp')} alt="" /><img src={asset('atelier-couple-4.webp')} alt="" /><span><Icon name="heart" size={16} /></span></div><span>{t.personal}</span></div><span className="bl-art-star bl-art-star--one">✧</span><span className="bl-art-star bl-art-star--two">✦</span></div>
    </div><div className="bl-hero-bottom"><span>MOMENTO INVITATION STUDIO</span><a href="#introduction" aria-label={locale === 'id' ? 'Jelajahi Momento' : 'Explore Momento'}>↓</a><span>MADE PERSONAL. REMEMBERED ALWAYS.</span></div></section>;
}

function Introduction({ t, locale }) {
  return <section className="bl-section bl-introduction" id="introduction"><div className="bl-container"><div className="bl-section-heading"><span className="bl-eyebrow">{t.introEye}</span><h2 className="bl-heading">{t.introTitle[0]}<br />{t.introTitle[1]}</h2><p>{t.introText}</p></div><div className="bl-intro-scenes"><div className="bl-editor-scene"><div className="bl-editor-circle" /><div className="bl-editor"><div className="bl-editor-bar"><Brand /><span><i />{t.saved}</span></div><div className="bl-editor-body"><aside><strong>{t.editor}</strong>{[[t.photos, 'image'], [t.details, 'pin'], [t.music, 'music']].map(([text, icon]) => <span key={icon}><Icon name={icon} size={15} />{text}</span>)}<div className="bl-palette-dots"><i /><i /><i /><i /></div></aside><div className="bl-editor-canvas"><img src={asset('atelier-couple-1.webp')} alt="" loading="lazy" /><span>THE WEDDING OF</span><strong>Arga & Kirana</strong></div></div></div><span className="bl-editor-tag"><Icon name="palette" size={17} />{t.palette}</span><span className="bl-scene-caption">{t.sample} · MOMENTO STUDIO</span></div><div className="bl-photo-scene"><img src={asset('atelier-couple-2.webp')} alt={locale === 'id' ? 'Detail janji pernikahan pasangan' : 'A couple reading their wedding vows'} loading="lazy" width="1400" height="940" /><div className="bl-checklist">{t.checks.map(text => <span key={text}><i><Icon name="check" size={13} /></i>{text}</span>)}</div><div className="bl-photo-stamp"><Icon name="heart" size={23} /><span>Made with love,<br /><b>made for you.</b></span></div></div></div><div className="bl-facts">{t.facts.map(([title, desc]) => <div key={title}><strong>{title}</strong><span>{desc}</span></div>)}</div></div></section>;
}

function Features({ t }) {
  const [mood, setMood] = useState(0);
  const colors = ['#245bff', '#477368', '#9b4960'];
  return <section className="bl-section bl-features" id="web-invitation"><div className="bl-container"><div className="bl-section-heading"><span className="bl-eyebrow">{t.featuresEye}</span><h2 className="bl-heading">{t.featuresTitle.join(' ')}</h2><p>{t.featuresIntro}</p></div><div className="bl-feature-grid">{t.features.map(([icon, title, description], index) => <article className={`bl-feature bl-feature--${index}`} key={icon}><div className="bl-feature-copy"><span className="bl-feature-icon"><Icon name={icon} /></span><h3>{title}</h3><p>{description}</p></div>
      {index === 0 && <div className="bl-design-mini"><div className="bl-design-colors"><span>{t.palette}</span><div role="group" aria-label={t.palette}>{colors.map((color, i) => <button key={color} type="button" style={{ background: color }} aria-label={['Blue', 'Sage', 'Rose'][i]} aria-pressed={mood === i} onClick={() => setMood(i)}>{mood === i && <Icon name="check" size={16} />}</button>)}</div><span className="bl-mini-font">Aa <i>Aa</i></span></div><div className="bl-design-sample" style={{ '--mood': colors[mood] }}><small>THE WEDDING OF</small><strong>Arga <i>&</i> Kirana</strong><span>12 . 06 . 2027</span></div></div>}
      {index === 1 && <div className="bl-wish-mini"><span><Icon name="heart" size={15} /> {t.sample}</span><p>{t.wish}</p><div><span>N</span><small>{t.wishName}</small><Icon name="check" size={16} /></div></div>}
      {index === 2 && <div className="bl-photo-mini"><img src={asset('atelier-couple-3.webp')} alt="" loading="lazy" /><img src={asset('atelier-couple-4.webp')} alt="" loading="lazy" /><span><Icon name="music" size={15} /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><Icon name="heart" size={13} /></span></div>}
      {index === 3 && <div className="bl-event-mini"><span className="bl-calendar"><small>JUN</small><b>12</b></span><div><strong>{t.event}</strong><span>{t.date}</span><small>{t.time}</small></div><span className="bl-event-location"><Icon name="pin" size={16} />The Garden</span></div>}
      {index === 4 && <div className="bl-letter-mini"><Icon name="mail" size={26} /><small>{t.copied}</small><strong>{t.guest}</strong><span><Icon name="check" size={13} />{t.link}</span></div>}
    </article>)}</div></div></section>;
}

const DESIGNS = [
  { id: 'eloise', name: 'Eloise', category: 'classic', note: 'OLIVE ROMANCE', image: 'eloise-opening.webp' },
  { id: 'puspa-jawa', name: 'Puspa Jawa', category: 'traditional', note: 'JAVANESE GARDEN', image: 'puspa-jawa-opening.webp' },
  { id: 'jade-dragon', name: 'Jade Dragon', category: 'traditional', note: 'CHINESE HERITAGE', image: 'jade-dragon-opening.webp' },
  { id: 'sekar-arum', name: 'Sekar Arum', category: 'traditional', note: 'A CELEBRATION OF ROOTS' },
  { id: 'paradise', name: 'Paradise', category: 'editorial', note: 'COASTAL ROMANCE' },
  { id: 'alma', name: 'Alma', category: 'editorial', note: 'CLASSIC PORTRAIT' },
  { id: 'heritage', name: 'Heritage Vows', category: 'classic', note: 'A PORTRAIT OF FOREVER' },
];

function Collection({ t }) {
  const [category, setCategory] = useState('all');
  const visible = category === 'all' ? DESIGNS : DESIGNS.filter(d => d.category === category);
  const customTemplates = getCustomTemplates(category);
  return <section className="bl-section bl-collection" id="designs">
    <div className="bl-container">
      <div className="bl-section-heading"><span className="bl-eyebrow">{t.collectionEye}</span><h2 className="bl-heading">{t.collectionTitle[0]}<br />{t.collectionTitle[1]}</h2><p>{t.collectionIntro}</p></div>
      <div className="bl-filters" role="group" aria-label={t.collectionLink}>{['all', 'classic', 'floral', 'editorial', 'traditional', 'exclusive'].filter(key => key === 'all' || key === 'exclusive' || DESIGNS.some(design => design.category === key)).map(key => <button key={key} aria-pressed={category === key} onClick={() => setCategory(key)}>{t[key]}</button>)}</div>
      {!!visible.length && <div className="bl-designs" aria-live="polite">
        {visible.map(design => <article className="bl-template" key={design.id}>
          <a className="bl-template-cover" href={app(`/demo/${design.id}`)} aria-label={`${t.preview} ${design.name}`}>
            <img src={asset(design.image || `${design.id}-opening.png`)} alt={`${design.name} — ${t[design.category]}`} loading="lazy" width="390" height="780" />
          </a>
          <div className="bl-template-info">
            <div className="bl-template-title"><div className="bl-template-metadata"><span className="bl-template-category">{t[design.category]}</span><span className="bl-template-note">{design.note}</span></div><h3>{design.name}</h3></div>
            <div className="bl-template-actions">
              <a className="bl-template-preview" href={app(`/demo/${design.id}`)} aria-label={`${t.preview} ${design.name}`}>{t.preview}</a>
              <a className="bl-template-choose" href={app(`/paket?template=${design.id}`)} aria-label={`${t.choose} ${design.name}`}>{t.choose}</a>
            </div>
          </div>
        </article>)}
        {category === 'all' && <a className="bl-catalog-tile" href={app('/koleksi')}>
          <img src={asset('atelier-couple-3.webp')} alt="" loading="lazy" />
          <strong>{t.more}</strong>
          <span>{t.collectionLink}<Icon name="arrow" size={16} /></span>
        </a>}
      </div>}
      {!!customTemplates.length && <section className="bl-exclusive-collection" aria-labelledby="exclusive-collection-title">
        <div className="bl-exclusive-heading"><h3 id="exclusive-collection-title">{t.exclusive}</h3><p>{t.customIntro}</p></div>
        <div className="bl-designs">
          {customTemplates.map(design => <article className="bl-template bl-template--exclusive" data-template={design.id} key={design.id}>
            <a className="bl-template-cover" href={app(design.previewPath)} target="_blank" rel="noreferrer" aria-label={`${t.customPreview} ${design.name}`}>
              <img src={asset(design.image)} alt={`${design.name} — ${t.exclusive}`} loading="lazy" width="390" height="780" />
            </a>
            <div className="bl-template-info">
              <div className="bl-template-title"><div className="bl-template-metadata"><span className="bl-template-category">{t.exclusive}</span><span className="bl-template-note">{design.note}</span></div><h3>{design.name}</h3></div>
              <p className="bl-exclusive-description">{t.customDescription}</p>
              <p className="bl-exclusive-price">{t.customPrice}</p>
              <div className="bl-template-actions">
                <a className="bl-template-preview" href={app(design.previewPath)} target="_blank" rel="noreferrer" aria-label={`${t.customPreview} ${design.name}`}>{t.customPreview}</a>
                <a className="bl-template-choose" href={design.consultationUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.consultPrice} ${design.name} via WhatsApp`}>{t.consultPrice}</a>
              </div>
            </div>
          </article>)}
        </div>
      </section>}
      {category !== 'all' && <a className="bl-button bl-button--outline bl-all-designs" href={app('/koleksi')}>{t.collectionLink}<Icon name="arrow" size={18} /></a>}
    </div>
  </section>;
}

const GUESTS = [{ name: 'Nadia & keluarga', present: true, initials: 'NA' }, { name: 'Aditya Putra', present: true, initials: 'AP' }, { name: 'Sarah & Daniel', present: false, initials: 'SD' }];
function Guestbook({ t }) {
  const [query, setQuery] = useState('');
  const guests = GUESTS.filter(g => g.name.toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="bl-guestbook" id="digital-guestbook"><div className="bl-container"><div className="bl-section-heading"><span className="bl-eyebrow">{t.hubEye}</span><h2 className="bl-heading">{t.hubTitle[0]}<br />{t.hubTitle[1]}</h2><p>{t.hubText}</p></div><div className="bl-hub"><div className="bl-hub-features">{t.hubFeatures.slice(0, 2).map(([icon, title, text]) => <article key={icon}><span><Icon name={icon} /></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="bl-hub-demo"><div className="bl-dashboard"><div className="bl-dashboard-head"><Brand /><span><i />{t.sample}</span></div><span className="bl-dashboard-event">ARGA & KIRANA · 12.06.2027</span><h3>{t.guestbook}</h3><div className="bl-dashboard-stats"><div><strong>2<span>/3</span></strong><small>{t.present}</small></div><div className="bl-progress-ring"><Icon name="users" size={24} /></div><div><strong>1</strong><small>{t.waiting}</small></div></div><label className="bl-guest-search"><Icon name="search" size={15} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search} type="search" /></label><ul aria-label={t.guestList}>{guests.map(g => <li key={g.name}><span>{g.initials}</span><div><b>{g.name}</b><small>{g.present ? t.present : t.waiting}</small></div><i className={g.present ? 'is-present' : ''}>{g.present ? <Icon name="check" size={14} /> : '—'}</i></li>)}</ul>{!guests.length && <p className="bl-no-guests" role="status">{t.noGuests}</p>}</div><div className="bl-scan-tag"><Icon name="qr" size={25} /><div><strong>Check-in</strong><span>QR + manual</span></div><i><Icon name="check" size={15} /></i></div></div><div className="bl-hub-features">{t.hubFeatures.slice(2).map(([icon, title, text]) => <article key={icon}><span><Icon name={icon} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></div><div className="bl-hub-bottom"><a className="bl-button bl-button--blue" href={app('/check-in/demo')} target="_blank" rel="noreferrer">{t.hubDemo}<Icon name="arrow" size={18} /></a><p>{t.hubNote}</p><a className="bl-hub-pricing" href={app('/paket')}>{t.plans}<Icon name="arrow" size={16} /></a></div></div></section>;
}

function BriefDialog({ dialogRef, t, onClose }) {
  const [saved, setSaved] = useState(false);
  function briefText(form) { const data = new FormData(form); return `MOMENTO · ${t.briefTitle}\n\n${t.name}: ${data.get('name')}\n${t.eventDate}: ${data.get('date') || '—'}\n${t.concept}: ${data.get('concept') || '—'}`; }
  function save(e) {
    e.preventDefault();
    const text = briefText(e.currentTarget);
    const mode = e.nativeEvent.submitter?.value;
    if (mode === 'whatsapp') { window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer'); return; }
    if (mode === 'email') { window.location.href = `mailto:${encodeURIComponent(CONTACT_EMAIL)}?subject=${encodeURIComponent('Momento — ' + t.briefTitle)}&body=${encodeURIComponent(text)}`; return; }
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'rencana-undangan-momento.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); setSaved(true);
  }
  return <dialog ref={dialogRef} className="bl-brief-dialog" aria-labelledby="bl-brief-title" onClose={() => { setSaved(false); onClose(); }} onClick={e => { if (e.target === dialogRef.current) { const r = dialogRef.current.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialogRef.current.close(); } }}><button className="bl-dialog-close" aria-label={t.close} onClick={() => dialogRef.current.close()}><Icon name="close" /></button><span className="bl-eyebrow">YOUR NEXT CHAPTER</span><h2 id="bl-brief-title">{t.briefTitle}</h2><p>{t.briefIntro}</p><form onSubmit={save}><label>{t.name}<input name="name" required maxLength={100} autoComplete="name" placeholder="Arga & Kirana" /></label><label>{t.eventDate}<input name="date" type="date" /></label><label>{t.concept}<textarea name="concept" maxLength={2000} rows={3} placeholder={t.placeholder} /></label><button className="bl-button bl-button--blue" type="submit" value="download">{t.save}<Icon name="arrow" size={17} /></button>{WHATSAPP_NUMBER && <button className="bl-button bl-button--outline" type="submit" value="whatsapp">{t.whatsapp}</button>}{CONTACT_EMAIL && <button className="bl-button bl-button--outline" type="submit" value="email">{t.email}</button>}<small>{t.briefNote}</small>{saved && <p role="status" className="bl-download-success"><Icon name="check" size={16} />{t.success}</p>}</form></dialog>;
}

export default function BlueLandingPage() {
  const [locale, setLocale] = useState('id');
  const catalog = useStorefrontCatalog();
  const dialogRef = useRef(null);
  const dialogTrigger = useRef(null);
  const t = COPY[locale];
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = SEO[locale].title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', SEO[locale].description);
  }, [locale]);
  function openBrief(e) { dialogTrigger.current = e.currentTarget; dialogRef.current?.showModal(); }
  return <div className="bl-page"><a className="bl-skip" href="#designs">{t.skip}</a><main><Hero t={t} locale={locale} setLocale={setLocale} catalog={catalog} />
    <Collection t={t} />
    <GuidedInvitation locale={locale} catalog={catalog} />
    <Workflow locale={locale} /><Introduction t={t} locale={locale} /><Features t={t} /><Guestbook t={t} /><Faq locale={locale} /><Closing locale={locale} onBrief={openBrief} /></main><BriefDialog dialogRef={dialogRef} t={t} onClose={() => dialogTrigger.current?.focus()} /></div>;
}
