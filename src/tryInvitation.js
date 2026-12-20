// Keep sample names and dates aligned with DashboardWedding's public examples.
// Designs without a customer photo still have a complete opening.
export const editions = [
  { id: 'villa-fiore', name: 'Villa Fiore', category: 'floral', image: '/assets/try/editions/villa-fiore.webp', names: ['Adrian', 'Nara'], day: '2027-06-06', label: ['Taman cat air', 'Watercolor'] },
  { id: 'after-hours', name: 'After Hours', category: 'editorial', image: '/assets/try/editions/after-hours.webp', names: ['Arsen', 'Luna'], day: '2027-09-18', label: ['Foto sinematik', 'Cinematic'] },
  { id: 'larasati', name: 'Larasati', category: 'traditional', image: '/assets/try/editions/larasati.webp', names: ['Satria', 'Dyah'], day: '2027-10-16', label: ['Adat Jawa', 'Javanese'] },
  { id: 'velluto', name: 'Velluto', category: 'classic', image: '/assets/try/editions/velluto.webp', names: ['Theo', 'Elise'], day: '2027-11-21', label: ['Surat & foto', 'Photo letter'] },
];

// Previous campaigns keep their original landing destination when explicitly requested.
export const samples = [
  ...editions,
  { id: 'puspa-jawa', name: 'Puspa Jawa', category: 'traditional', image: '/assets/try/garden.webp', names: ['Rama', 'Shinta'], day: '2027-10-10' },
  { id: 'heritage', name: 'Heritage Vows', category: 'classic', image: '/assets/momento-heritage-cover.webp', names: ['Julian', 'Aurelia'], day: '2027-06-20' },
  { id: 'dear-us', name: 'Dear Us', category: 'editorial', image: '/assets/try/groom.webp', names: ['Nino', 'Maya'], day: '2027-09-19' },
  { id: 'serambi-biru', name: 'Serambi Biru', category: 'floral', image: '/assets/try/serambi-biru.webp', names: ['Bima', 'Ayu'], day: '2027-08-08' },
];

export function sampleDay(day, now) {
  if (!now) return day;
  const ms = 86400000;
  const cycle = 364 * ms;
  const first = Date.parse(day);
  const today = Math.floor((now + 7 * 3600000) / ms) * ms;
  const periods = Math.max(0, Math.ceil((today + 30 * ms - first) / cycle));
  return new Date(first + periods * cycle).toISOString().slice(0, 10);
}

// This tab is the entire handoff. Neither URL parameters nor analytics carry names.
const key = 'momento.demo-details.v1';
const designKey = 'momento.home-design.v2';
const lifetime = 30 * 60 * 1000;
const empty = () => ({ groomName: '', brideName: '', date: '' });

export function cleanName(value) {
  return typeof value === 'string' && value.length <= 32 &&
    !/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}<>]/u.test(value) ? value.trim() : '';
}

function details(input) {
  const groomName = cleanName(input?.groomName);
  const brideName = cleanName(input?.brideName);
  if (!groomName || !brideName) return empty();
  const day = input?.date;
  const valid = typeof day === 'string' && /^(19\d{2}|20\d{2}|2100)-\d\d-\d\d$/.test(day)
    && Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0, 10) === day;
  return { groomName, brideName, date: valid ? day : '' };
}

// A campaign can point to one live cover. Names and dates never come from the URL.
const isSample = id => samples.some(sample => sample.id === id);
function linkedDesign(search) {
  const ids = new URLSearchParams(search).getAll('template');
  return ids.length === 1 && isSample(ids[0]) ? ids[0] : '';
}

export function readTrial(client = window) {
  const requested = linkedDesign(client.location?.search);
  const result = { ...empty(), design: requested || samples[0].id };
  try {
    const storage = client.sessionStorage;
    const design = storage.getItem(designKey);
    if (!requested && isSample(design)) result.design = design;
    const stored = JSON.parse(storage.getItem(key));
    if (Number.isFinite(stored?.expires) && stored.expires > Date.now()) {
      return { ...result, ...details(stored) };
    }
    if (stored) storage.removeItem(key);
  } catch { /* Optional on private devices. */ }
  return result;
}

export function rememberDesign(id, client = window) {
  if (!isSample(id)) return;
  try { client.sessionStorage.setItem(designKey, id); }
  catch { /* Switching designs always works. */ }
  // Keep back/reload consistent after switching, without adding a history entry.
  // Leave regular visits, campaign sources, partner codes and anchors alone.
  if (!linkedDesign(client.location?.search)) return;
  try {
    const url = new URL(client.location.href);
    url.searchParams.set('template', id);
    client.history.replaceState(client.history.state, '', url.href);
  } catch { /* Some embedded browsers only allow in-memory switching. */ }
}

export function rememberTrial(input, client = window) {
  const current = details(input);
  try {
    if (!current.groomName) {
      client.sessionStorage.removeItem(key);
      return false;
    }
    client.sessionStorage.setItem(key, JSON.stringify({ ...current, expires: Date.now() + lifetime }));
    return true;
  } catch {
    try { client.sessionStorage.removeItem(key); } catch { /* Storage is optional. */ }
    return false;
  }
}
