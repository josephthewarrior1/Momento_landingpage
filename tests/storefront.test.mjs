import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { createServer } from 'vite';
import { rememberPublicPrices } from '../src/publicFunnel.js';

test('prerendered homepage offers immediate viewing, full covers and matching plan links', async () => {
  const server = await createServer({
    mode: 'production', server: { middlewareMode: true, watch: null, ws: false, hmr: false }, appType: 'custom',
  });
  try {
    const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
    const html = render();
    const main = html.match(/class="try-open" href="([^"]*\/demo\/astra\?intro=1)"/)?.[1];
    assert.ok(main, 'Open invitation plays the cover animation');
    assert.ok(html.includes('class="try-art" href="' + main + '"'));
    assert.match(html, /Undangan dengan/);
    assert.match(html, /Coba 119 desain/);
    assert.match(html, /Nama pria/);
    assert.match(html, /Nama wanita/);
    assert.match(html, /Buka undangan/);
    assert.deepEqual([...html.matchAll(/data-sample="([a-z-]+)"/g)].map(m => m[1]),
      ['astra', 'opera-rossa', 'airmail', 'kanigara']);
    assert.doesNotMatch(html, /\/demo\/(?:alsa|eloise|sekar-arum|puspa-jawa|serambi-biru|dear-us|heritage)|open=1|data-position=/);
    assert.match(html, /<form class="showroom-search"[^>]*action="[^"]*\/koleksi" method="get"/);
    const cards = [...html.matchAll(/<article class="bl-template" data-template="([^"]+)">([\s\S]*?)<\/article>/g)];
    assert.deepEqual(cards.map(item => item[1]), ['astra', 'opera-rossa', 'airmail', 'kanigara', 'tavola', 'niskala', 'millefleur', 'velluto']);
    assert.match(html, /data-edition="astra"/);
    assert.doesNotMatch(html, /data-sample="(?:puspa-jawa|serambi-biru|dear-us|heritage)"/);
    for (const [, id, card] of cards) {
      assert.match(card, new RegExp('href="[^"]*/demo/' + id + '"'));
      assert.match(card, new RegExp('href="[^"]*/paket\\?template=' + id + '"'));
      const files = [...card.matchAll(/src="(\/assets\/[^"]+)"/g)].map(m => m[1]);
      assert.ok(files.length && files.every(file => existsSync('public' + file)), id + ' needs its own local sample');
      assert.match(card, /Lihat demo/);
      assert.match(card, /Pakai desain/);
    }
    assert.doesNotMatch(html, /Rp\s?[0-9]/);
    assert.match(html, /id="paket"/);
  } finally { await server.close(); }
});

test('demo price hint only contains short-lived active public prices', () => {
  const data = new Map();
  const client = { sessionStorage: {
    removeItem: key => data.delete(key), setItem: (key, value) => data.set(key, value),
  } };
  const catalog = {
    demoPrices: false, payment: { mode: 'production', checkoutReady: true },
    packages: [
      { id: 'digital', active: true, price: 156000, name: 'not stored' },
      { id: 'guestbook', active: false, price: 499000 },
      { id: 'unknown', active: true, price: 99999 },
    ],
  };
  const now = Date.now();
  rememberPublicPrices(catalog, client);
  const saved = JSON.parse(data.get('momento.public-prices.v1'));
  assert.deepEqual(saved, { expires: saved.expires, prices: { digital: 156000 } });
  assert.ok(saved.expires >= now + 120000 && saved.expires <= Date.now() + 120000);
  for (const unavailable of [null, { ...catalog, demoPrices: true },
    { ...catalog, payment: { mode: 'sandbox', checkoutReady: true } }]) {
    rememberPublicPrices(catalog, client);
    rememberPublicPrices(unavailable, client);
    assert.equal(data.size, 0);
  }
  assert.doesNotThrow(() => rememberPublicPrices(catalog, { get sessionStorage() { throw Error('blocked'); } }));
});
