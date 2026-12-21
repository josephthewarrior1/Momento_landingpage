// Keep the coarse channel names and tab keys in sync with DashboardWedding.
const SOURCE_KEY = 'momento.source.v1';
const PARTNER_KEY = 'momento.ref.v1';
const VISIT_KEY = 'momento.step.v1:visit:';
const aliases = new Map([
  ['threads', 'threads'], ['thread', 'threads'], ['ig', 'instagram'], ['instagram', 'instagram'],
  ['google', 'google'], ['whatsapp', 'whatsapp'], ['wa', 'whatsapp'],
  ['facebook', 'facebook'], ['fb', 'facebook'], ['tiktok', 'tiktok'],
  ['wo', 'wo'], ['direct', 'direct'], ['other', 'other'],
]);

function sourceFromReferrer(referrer, origin) {
  if (!referrer) return 'direct';
  try {
    const url = new URL(referrer);
    if (url.origin === origin) return 'direct';
    const domain = url.hostname;
    if (/(^|\.)threads\.(net|com)$/.test(domain)) return 'threads';
    if (/(^|\.)instagram\.com$/.test(domain)) return 'instagram';
    if (/(^|\.)google\.(com|co\.id)$/.test(domain)) return 'google';
    if (/(^|\.)(whatsapp\.com|wa\.me)$/.test(domain)) return 'whatsapp';
    if (/(^|\.)(facebook\.com|fb\.com)$/.test(domain)) return 'facebook';
    if (/(^|\.)tiktok\.com$/.test(domain)) return 'tiktok';
  } catch {
    // Never send a raw referrer or unrecognized query value to the server.
  }
  return 'other';
}

export async function recordLandingVisit(appUrl, client = window) {
  try {
    if (client.navigator.doNotTrack === '1' || client.doNotTrack === '1' || client.navigator.globalPrivacyControl) return;
    const { origin, search } = client.location;
    if (new URL(appUrl, origin).origin !== origin) return;
    const storage = client.sessionStorage;
    const params = new URLSearchParams(search);
    const ref = params.get('ref') || '';
    const campaign = params.get('utm_source')?.trim().toLowerCase();
    const previous = aliases.get(storage.getItem(SOURCE_KEY));
    const partner = /^[A-Za-z0-9_-]{3,32}$/.test(ref);
    const source = partner ? 'wo'
      : campaign ? aliases.get(campaign) || 'other'
      : previous || sourceFromReferrer(client.document.referrer, origin);
    if (partner) storage.setItem(PARTNER_KEY, ref);
    else if (campaign || source !== 'wo') storage.removeItem(PARTNER_KEY);
    storage.setItem(SOURCE_KEY, source);
    if (storage.getItem(VISIT_KEY) === '1') return;
    storage.setItem(VISIT_KEY, '1');
    await client.fetch('/api/builder/commerce/journey', {
      method: 'POST', mode: 'same-origin', credentials: 'omit', referrerPolicy: 'origin',
      keepalive: true, headers: { 'Content-Type': 'application/json', 'X-Momento-Request': '1' },
      body: JSON.stringify({ stage: 'visit', source }),
    });
  } catch {
    // Storage and analytics are optional, including in private browsing.
  }
}

// A tap opens a composer. Never count it as a sent message or paid order.
export function recordOrderChat(appUrl, templateId, client = window) {
  return recordDesignAction('whatsapp', appUrl, templateId, client);
}

export function recordNameTrial(appUrl, templateId, client = window) {
  return recordDesignAction('personalize', appUrl, templateId, client);
}

async function recordDesignAction(stage, appUrl, templateId, client) {
  try {
    if (client.navigator.doNotTrack === '1' || client.doNotTrack === '1' || client.navigator.globalPrivacyControl) return;
    if (new URL(appUrl, client.location.origin).origin !== client.location.origin) return;
    if (templateId != null && !/^[a-z0-9-]{1,80}$/.test(templateId)) return;
    const store = client.sessionStorage;
    const key = 'momento.step.v1:' + stage + ':' + (templateId || '');
    if (store.getItem(key)) return;
    store.setItem(key, '1');
    const source = aliases.get(store.getItem(SOURCE_KEY)) || 'direct';
    await client.fetch('/api/builder/commerce/journey', {
      method: 'POST', mode: 'same-origin', credentials: 'omit', referrerPolicy: 'origin',
      keepalive: true, headers: { 'Content-Type': 'application/json', 'X-Momento-Request': '1' },
      body: JSON.stringify({ stage, source, ...(templateId ? { templateId } : {}) }),
    });
  } catch { /* Optional. Navigation never depends on the report. */ }
}

// Never advertise a sandbox, placeholder or disabled price on the public site.
export function startingPrice(catalog) {
  if (catalog?.demoPrices !== false || catalog.payment?.mode !== 'production' ||
      catalog.payment.checkoutReady !== true || !Array.isArray(catalog.packages)) return null;
  const prices = catalog.packages
    .filter(plan => plan?.active === true && Number.isSafeInteger(plan.price) && plan.price >= 1000)
    .map(plan => plan.price);
  return prices.length ? new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
  }).format(Math.min(...prices)) : null;
}

// A public invitation demo must work without a catalog or session request.
// Share only recent public amounts with it in this tab. Checkout always reloads
// the authoritative catalog. Keep the format aligned with DashboardWedding.
export function rememberPublicPrices(catalog, client = window) {
  const key = 'momento.public-prices.v2';
  try {
    const store = client.sessionStorage;
    store.removeItem(key);
    if (!startingPrice(catalog)) return;
    const prices = {};
    let premiumPrice;
    for (const plan of catalog.packages) {
      if (['digital', 'guestbook'].includes(plan?.id) && plan.active === true &&
          Number.isSafeInteger(plan.price) && plan.price >= 1000) {
        prices[plan.id] = plan.price;
        if (plan.id === 'digital' && Number.isSafeInteger(plan.premiumPrice) && plan.premiumPrice >= plan.price)
          premiumPrice = plan.premiumPrice;
      }
    }
    if (Object.keys(prices).length) {
      store.setItem(key, JSON.stringify({ expires: Date.now() + 120000, prices, ...(premiumPrice && { premiumPrice }) }));
    }
  } catch { /* The demo also has a pricing link when storage is unavailable. */ }
}
