import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createServer } from 'vite';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { recordLandingVisit, recordOrderChat, startingPrice } from '../src/publicFunnel.js';

const origin = 'https://momento.id';

test('order chat counts taps once per tab and design without storing the message or the phone', async () => {
  const { client, calls } = fixture('?utm_source=ig&guest=private');
  await recordLandingVisit(origin, client);
  await recordOrderChat(origin, 'heritage', client);
  await recordOrderChat(origin, 'heritage', client);
  await recordOrderChat(origin, undefined, client);
  await recordOrderChat(origin, 'private@example.test', client);
  await recordOrderChat('https://another.example', 'eloise', client);
  client.navigator.globalPrivacyControl = true;
  await recordOrderChat(origin, 'eloise', client);
  assert.deepEqual(calls.slice(1).map(([, request]) => JSON.parse(request.body)), [
    { stage: 'whatsapp', source: 'instagram', templateId: 'heritage' },
    { stage: 'whatsapp', source: 'instagram' },
  ]);
});

function fixture(search = '', referrer = '') {
  const values = new Map();
  const calls = [];
  const client = {
    location: { origin, search },
    document: { referrer },
    navigator: {},
    sessionStorage: {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
      removeItem: key => values.delete(key),
    },
    fetch: async (path, request) => { calls.push([path, request]); },
  };
  return { client, values, calls };
}

test('one anonymous visit per tab, with only a coarse source in the request', async () => {
  const { client, values, calls } = fixture('?utm_source=IG&text=private', 'https://google.co.id/?q=private');
  await Promise.all([recordLandingVisit(origin, client), recordLandingVisit(origin, client)]);
  assert.equal(calls.length, 1);
  const [[path, request]] = calls;
  assert.equal(path, '/api/builder/commerce/journey');
  assert.equal(request.method, 'POST');
  assert.equal(request.mode, 'same-origin');
  assert.equal(request.referrerPolicy, 'origin');
  assert.equal(request.credentials, 'omit');
  assert.deepEqual(JSON.parse(request.body), { stage: 'visit', source: 'instagram' });
  assert.equal(values.get('momento.source.v1'), 'instagram');
  assert.equal(values.get('momento.step.v1:visit:'), '1');
});

test('allowlisted sources, safe referral handling and internal navigation', async () => {
  for (const [query, referrer, expected] of [
    ['', 'https://www.threads.com/something', 'threads'],
    ['', 'https://www.google.co.id/search?q=x', 'google'],
    ['', 'https://notinstagram.com/', 'other'],
    ['', 'https://wa.me/path', 'whatsapp'],
    ['?utm_source=unrecognized', '', 'other'],
    ['?ref=not%20valid!', '', 'direct'],
  ]) {
    const { client, values } = fixture(query, referrer);
    await recordLandingVisit(origin, client);
    assert.equal(values.get('momento.source.v1'), expected);
    assert.equal(values.has('momento.ref.v1'), false);
  }
  const { client, values, calls } = fixture('?ref=WO-123&utm_source=ig');
  await recordLandingVisit(origin, client);
  client.location.search = '';
  client.document.referrer = origin + '/koleksi';
  await recordLandingVisit(origin, client);
  assert.equal(values.get('momento.ref.v1'), 'WO-123');
  assert.equal(values.get('momento.source.v1'), 'wo');
  assert.deepEqual(JSON.parse(calls[0][1].body), { stage: 'visit', source: 'wo' });
  client.location.search = '?utm_source=facebook';
  await recordLandingVisit(origin, client);
  assert.equal(values.has('momento.ref.v1'), false);
});

test('opt-outs, other origins and blocked storage skip tracking', async () => {
  const { client, values, calls } = fixture();
  await recordLandingVisit('https://another.example', client);
  client.navigator.doNotTrack = '1';
  await recordLandingVisit(origin, client);
  client.navigator = { globalPrivacyControl: true };
  await recordLandingVisit(origin, client);
  client.navigator = {};
  Object.defineProperty(client, 'sessionStorage', { get() { throw new Error('denied'); } });
  await recordLandingVisit(origin, client);
  assert.equal(calls.length, 0);
  assert.equal(values.size, 0);
});

test('only advertise currently active, official production prices', () => {
  const catalog = {
    demoPrices: false, payment: { mode: 'production', checkoutReady: true },
    packages: [{ active: true, price: 420000 }, { active: true, price: 170000 }, { active: false, price: 1000 }],
  };
  assert.match(startingPrice(catalog), /^Rp\s*170\.000$/);
  for (const invalid of [null, {}, { ...catalog, demoPrices: true }, { ...catalog, packages: [] },
    { ...catalog, payment: { ...catalog.payment, mode: 'sandbox' } },
    { ...catalog, payment: { ...catalog.payment, checkoutReady: false } },
  ]) assert.equal(startingPrice(invalid), null);
});

test('SSR provides login, pricing and working catalog routes without archived Royal Blue or outdated account guidance', async () => {
  const server = await createServer({ mode: 'production', server: { middlewareMode: true, watch: null, ws: false, hmr: false }, appType: 'custom' });
  try {
    const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
    const page = render();
    assert.match(page, /class="bl-nav-login" href="[^"]*\/akses"/);
    assert.match(page, /class="try-price"><a href="[^"]*\/paket\?template=villa-fiore"/);
    assert.match(page, /class="showroom-all" href="[^"]*\/paket"/);
    assert.match(page, /href="https:\/\/wa.me\/6285891828747\?text=[^"]+Villa%20Fiore/);
    assert.match(page, /class="bl-button bl-button--white" href="[^"]*\/koleksi"/);
    assert.doesNotMatch(page, /\/demo\/royal|template=royal|Tidak perlu membuat username|Tautan akses undangan dikirim/);
    assert.match(page, /Masuk atau daftar dengan email/);
    const { Workflow, Faq } = await server.ssrLoadModule('/src/BlueLandingSections.jsx');
    for (const component of [Workflow, Faq]) {
      const english = renderToStaticMarkup(createElement(component, { locale: 'en' }));
      assert.match(english, /email and password/);
      assert.doesNotMatch(english, /No username|sent to your email/);
    }
  } finally {
    await server.close();
  }
});
