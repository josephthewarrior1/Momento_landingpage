// Use the same verified price guard as the storefront. Never use demo amounts.
import { startingPrice } from './publicFunnel.js';
import { CUSTOM_CONSULTATION_NUMBER } from './customTemplates.js';

// Pass catalog labels only. No names, account data, or referral tags.
export function orderChat({ design, plan } = {}) {
  const message = [
    'Halo Momento, saya tertarik dengan undangan digital.',
    design && 'Desain pilihan saya ' + design + '.',
    plan && 'Paket pilihan saya ' + plan + '.',
    'Bisa bantu jelaskan cara pesan dan ketersediaan bantuan pengisian?',
  ].filter(Boolean).join(' ');
  return 'https://wa.me/' + CUSTOM_CONSULTATION_NUMBER + '?text=' + encodeURIComponent(message);
}

export function priceFor(catalog, packageId, premium = false) {
  if (!['digital', 'guestbook'].includes(packageId) || !Array.isArray(catalog?.packages)) return null;
  const plan = catalog.packages.find(item => item?.id === packageId);
  if (!plan) return null;
  if (packageId !== 'digital' || !premium) return startingPrice({ ...catalog, packages: [plan] });
  if (!Number.isSafeInteger(plan.price) || plan.price < 1000 || !(plan.premiumPrice >= plan.price)) return null;
  return startingPrice({ ...catalog, packages: [{ ...plan, price: plan.premiumPrice }] });
}

export function contactFor(config, fallbackNumber) {
  if (/^https:\/\/wa\.me\/[1-9]\d{7,14}$/.test(config?.whatsappUrl || '')) return config.whatsappUrl;
  if (/^[1-9]\d{7,14}$/.test(fallbackNumber || '')) return 'https://wa.me/' + fallbackNumber;
  return 'https://www.instagram.com/momento.id_studio/';
}

export async function requestHelp({ category, email, message }, send = fetch) {
  if (!['assisted', 'partner'].includes(category) || typeof message !== 'string' ||
    message.trim().length < 10 || message.trim().length > 1000 ||
    typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'invalid';
  try {
    const response = await send('/api/builder/support/requests', {
      method: 'POST', mode: 'same-origin', credentials: 'omit', referrerPolicy: 'origin',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ category, email: email.trim(), message: message.trim() }),
    });
    if (response.status === 429) return 'limited';
    const body = await response.json();
    if (response.status === 409 && body?.code === 'ASSISTANCE_FULL') return 'full';
    if (response.status === 400) return 'invalid';
    return response.status === 202 && body?.accepted === true ? 'sent' : 'failed';
  } catch { return 'failed'; }
}
