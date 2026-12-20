import { useEffect, useRef, useState } from 'react';
import { APP_URL, WHATSAPP_NUMBER } from './config.js';
import { contactFor, orderChat, priceFor, requestHelp } from './inquiry.js';
import { recordOrderChat } from './publicFunnel.js';
import './guided-invitation.css';

const language = {
  id: {
    couple: 'Untuk pasangan', partner: 'Untuk wedding organizer',
    tag: 'PENDAMPINGAN · 5 PASANGAN', team: 'KERJA SAMA VENDOR',
    title: 'Kami bantu sampai siap sebar.', teamTitle: 'Satu daftar tamu untuk tim kalian.',
    detail: 'Coba desain dengan nama kalian sebelum bayar. Setelah kuota dikonfirmasi dan paket digital dibeli, tim kami bantu pilih desain, isi undangan dan revisi sebelum tayang tanpa biaya tambahan.',
    teamDetail: 'Tawarkan undangan dengan sapaan personal dan RSVP. Jika pasangan memilih Buku Tamu, petugas juga bisa check-in lewat QR atau secara manual dan melihat rekap kehadiran.',
    trial: 'Coba', qr: 'Coba check-in tamu', pricing: 'Lihat harga', per: 'per acara', digital: 'Undangan Digital', book: 'Undangan + Buku Tamu',
    email: 'Email untuk balasan', need: 'Tanggal acara dan gaya yang disukai', agency: 'Nama WO, kota dan kebutuhan tim',
    example: 'Misalnya, 6 Juni 2027, adat Jawa dengan foto prewedding.', teamExample: 'Misalnya, WO di Bekasi ingin mencoba alur check-in sebelum menawarkan paket.',
    consent: 'Tim akan membalas melalui email untuk mengonfirmasi kuota. Permintaan ini belum memesan paket.',
    teamConsent: 'Tim akan membalas melalui email. Tidak perlu menyertakan data klien atau daftar tamu.',
    check: 'Cek kuota pendampingan', ask: 'Minta demo untuk WO', sending: 'Mengirim…',
    sent: 'Permintaan diterima. Tunggu konfirmasi kuota melalui email sebelum membeli paket untuk program ini.',
    partnerSent: 'Permintaan demo sudah masuk. Tim Momento akan menghubungi email yang kamu berikan.',
    invalid: 'Periksa alamat email dan isi pesan minimal 10 karakter.',
    limited: 'Batas pengiriman tercapai. Coba lagi dalam satu jam atau hubungi tim langsung.',
    failed: 'Pengiriman belum terkonfirmasi. Hubungi tim langsung untuk memeriksanya.',
    full: 'Kuota lima pasangan sudah penuh. Kalian masih bisa memilih paket reguler.',
    chat: 'Chat WhatsApp', insta: 'Tanya lewat Instagram', direct: 'Hubungi tim',
  },
  en: {
    couple: 'For couples', partner: 'For wedding organizers',
    tag: 'GUIDED SETUP · 5 COUPLES', team: 'VENDOR PARTNERSHIPS',
    title: 'Let us help you get ready to share.', teamTitle: 'One guest list for your team.',
    detail: 'Preview your names before paying. Once your place is confirmed and you buy a digital invitation, we’ll help you choose a design, fill in the details and make edits before publishing at no extra cost.',
    teamDetail: 'Offer invitations with personal greetings and RSVPs. Add Guestbook for QR and manual check-in and an attendance report for the team.',
    trial: 'Try', qr: 'Try guest check-in', pricing: 'See pricing', per: 'per event', digital: 'Digital Invitation', book: 'Invitation + Guestbook',
    email: 'Contact email', need: 'Wedding date and preferred style', agency: 'Organization, city and what you need',
    example: 'For example, a Javanese wedding on June 6, 2027 with a photo gallery.', teamExample: 'For example, we plan weddings in Bekasi and would like to see guest check-in.',
    consent: 'Our team will confirm availability by email. This request does not place an order.', teamConsent: 'We will reply by email. Please leave out client and guest details.',
    check: 'Check availability', ask: 'Request a team demo', sending: 'Sending…',
    sent: 'Request received. Please wait for email confirmation before purchasing a plan for guided setup.',
    partnerSent: 'Demo request received. Our team will reply to the email you provided.',
    invalid: 'Check your email and enter a message of at least 10 characters.',
    limited: 'Too many requests. Please try in one hour or contact us directly.', failed: 'We could not confirm delivery. Please contact the team to check.',
    full: 'All five places have been filled. Standard plans are still available.',
    chat: 'Chat on WhatsApp', insta: 'Ask on Instagram', direct: 'Contact us',
  },
};

function ContactForm({ partner, t }) {
  const [status, setStatus] = useState('');
  const lock = useRef(false);
  const pending = status === 'sending';
  async function submit(event) {
    event.preventDefault();
    if (lock.current) return;
    lock.current = true;
    const form = new FormData(event.currentTarget);
    setStatus('sending');
    const result = await requestHelp({ category: partner ? 'partner' : 'assisted', email: form.get('email'), message: form.get('message') });
    lock.current = result === 'sent';
    setStatus(result);
  }
  if (status === 'sent' || status === 'full') return <div className="gi-done" role="status">
    <p>{status === 'full' ? t.full : partner ? t.partnerSent : t.sent}</p>
    <a href={APP_URL + '/paket'}>{t.pricing} →</a>
  </div>;
  return <form onSubmit={submit} method="post" action="#pendampingan" className="gi-form">
    <label>{t.email}<input type="email" autoComplete="email" name="email" maxLength={254} required placeholder="nama@email.com" disabled={pending} /></label>
    <label>{partner ? t.agency : t.need}<textarea name="message" rows={3} minLength={10} maxLength={1000} required
      placeholder={partner ? t.teamExample : t.example} disabled={pending} /></label>
    <small>{partner ? t.teamConsent : t.consent}</small>
    {status && !pending && <p role="alert">{t[status]}</p>}
    <button type="submit" disabled={pending}>{pending ? t.sending : partner ? t.ask : t.check} <span aria-hidden="true">→</span></button>
  </form>;
}

export default function GuidedInvitation({ locale, catalog, design }) {
  const [partner, setPartner] = useState(false);
  const [config, setConfig] = useState(null);
  const t = language[locale];
  useEffect(() => {
    const select = () => {
      if (['#pendampingan', '#mitra'].includes(window.location.hash)) setPartner(window.location.hash === '#mitra');
    };
    select();
    window.addEventListener('hashchange', select);
    const controller = new AbortController();
    if (new URL(APP_URL, window.location.origin).origin === window.location.origin) {
      fetch('/api/builder/support/config', { signal: controller.signal, mode: 'same-origin', credentials: 'omit', referrerPolicy: 'origin' })
        .then(response => response.ok ? response.json() : null)
        .then(data => { if (!controller.signal.aborted) setConfig(data); }).catch(() => {});
    }
    return () => { controller.abort(); window.removeEventListener('hashchange', select); };
  }, []);
  const contact = contactFor(config, WHATSAPP_NUMBER);
  const price = priceFor(catalog, partner ? 'guestbook' : 'digital');
  return <section id="pendampingan" className="gi-section" aria-labelledby="gi-title">
    <div id="mitra" className="gi-wrap bl-container">
      <nav aria-label={t.direct} className="gi-switch">
        <a href="#pendampingan" aria-current={!partner ? 'location' : undefined} onClick={() => setPartner(false)}>{t.couple}</a>
        <a href="#mitra" aria-current={partner ? 'location' : undefined} onClick={() => setPartner(true)}>{t.partner}</a>
      </nav>
      <div className="gi-copy">
        <span className="bl-eyebrow">{partner ? t.team : t.tag}</span>
        <h2 id="gi-title" className="bl-heading">{partner ? t.teamTitle : t.title}</h2>
        <p>{partner ? t.teamDetail : t.detail}</p>
        <a className="gi-price" href={APP_URL + '/paket'}>{price ? <>{partner ? t.book : t.digital} · <strong>{price}</strong> {t.per}</> : t.pricing} ↗</a>
        <div className="gi-actions">
          <a href={APP_URL + (partner ? '/check-in/demo' : '/demo/' + design.id)}>{partner ? t.qr : t.trial + ' ' + design.name} →</a>
          {!partner && !contact.startsWith('https://wa.me/') &&
            <a href={orderChat({ plan: 'Undangan Digital' })} onClick={() => recordOrderChat(APP_URL)} target="_blank" rel="noopener noreferrer">{t.chat} ↗</a>}
          <a href={contact} target="_blank" rel="noopener noreferrer"
            onClick={() => { if (!partner && contact.startsWith('https://wa.me/')) recordOrderChat(APP_URL); }}>
            {contact.startsWith('https://wa.me/') ? t.chat : t.insta} ↗</a>
        </div>
      </div>
      <div className="gi-fields">
        <div hidden={partner}><ContactForm t={t} partner={false} /></div>
        <div hidden={!partner}><ContactForm t={t} partner /></div>
      </div>
    </div>
  </section>;
}
