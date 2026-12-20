import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { contactFor, priceFor, requestHelp } from '../src/inquiry.js';

const input = { email: ' test@example.test ', message: 'Acara bulan Juni, ingin desain klasik', category: 'assisted' };
const reply = (status, body) => async () => ({ status, json: async () => body });

test('only show the official price for the matching plan, excluding demo and inactive prices', () => {
  const catalog = { demoPrices: false, payment: { mode: 'production', checkoutReady: true },
    packages: [{ id: 'digital', active: true, price: 150000 }, { id: 'guestbook', active: true, price: 500000 }] };
  assert.match(priceFor(catalog, 'digital'), /^Rp\s*150\.000$/);
  assert.match(priceFor(catalog, 'guestbook'), /^Rp\s*500\.000$/);
  assert.equal(priceFor({ ...catalog, demoPrices: true }, 'digital'), null);
  assert.equal(priceFor(catalog, 'other'), null);
  catalog.packages[0].active = false;
  assert.equal(priceFor(catalog, 'digital'), null);
  assert.equal(priceFor(null, 'digital'), null);
});

test('direct contact accepts general business numbers only, with the studio profile as fallback', () => {
  assert.equal(contactFor({ whatsappUrl: 'https://wa.me/628123456789' }), 'https://wa.me/628123456789');
  assert.equal(contactFor({ whatsappUrl: 'https://wa.me/628123456789?redirect=test' }), 'https://www.instagram.com/momento.id_studio/');
  assert.equal(contactFor(null, '62899999999'), 'https://wa.me/62899999999');
});

test('couples and WO can submit privately, with no credentials or additional form values', async () => {
  for (const category of ['assisted', 'partner']) {
    const result = await requestHelp({ ...input, category, password: 'ignore', reserved: true }, async (path, options) => {
      assert.equal(path, '/api/builder/support/requests');
      assert.equal(options.method, 'POST');
      assert.equal(options.mode, 'same-origin');
      assert.equal(options.credentials, 'omit');
      assert.equal(options.referrerPolicy, 'origin');
      assert.deepEqual(JSON.parse(options.body), { category, email: 'test@example.test', message: input.message });
      return { status: 202, json: async () => ({ accepted: true }) };
    });
    assert.equal(result, 'sent');
  }
});
test('only confirmed requests succeed and no automatic retries are made', async () => {
  assert.equal(await requestHelp(input, reply(202, {})), 'failed');
  assert.equal(await requestHelp(input, reply(409, { code: 'ASSISTANCE_FULL' })), 'full');
  assert.equal(await requestHelp(input, reply(429)), 'limited');
  assert.equal(await requestHelp(input, reply(400)), 'invalid');
  let attempts = 0;
  const offline = async () => { attempts++; throw new Error('offline'); };
  for (const invalid of [{ category: 'review' }, { message: ' ' }, { email: 'oops' }]) {
    assert.equal(await requestHelp({ ...input, ...invalid }, offline), 'invalid');
  }
  assert.equal(await requestHelp(input, offline), 'failed');
  assert.equal(attempts, 1);
});

test('home shows the collection, both direct entry points and a demo without invented proof', async () => {
  const server = await createServer({ mode: 'production', server: { middlewareMode: true, watch: null, ws: false, hmr: false }, appType: 'custom' });
  try {
    const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
    const page = render();
    for (const id of ['mitra', 'pendampingan']) {
      assert.ok(page.includes('id="' + id + '"'));
      assert.ok(page.includes('href="#' + id + '"'));
    }
    assert.ok(page.indexOf('id="designs"') < page.indexOf('id="introduction"'));
    assert.match(page, /nama kalian/);
    assert.match(page, /Coba gratis, tanpa daftar/);
    assert.match(page, /Cek kuota pendampingan/);
    assert.match(page, /Minta demo untuk WO/);
    assert.doesNotMatch(page, /Rp\s*150\.000|sisa [1-5] slot/i);
  } finally { await server.close(); }
});
