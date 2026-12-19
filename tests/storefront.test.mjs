import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { createServer } from 'vite';

test('prerendered homepage offers immediate viewing, full covers and matching plan links', async () => {
  const server = await createServer({
    mode: 'production', server: { middlewareMode: true, watch: null, ws: false, hmr: false }, appType: 'custom',
  });
  try {
    const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
    const html = render();
    const main = html.match(/class="studio-primary" href="[^"]*\/demo\/([a-z0-9-]+)\?open=1"/)?.[1];
    assert.ok(main);
    assert.ok(html.includes('data-position="0" href="') && html.includes('Lihat contoh undangan'));
    assert.match(html, new RegExp('data-position="0" href="[^"]*/demo/' + main + '"'));
    assert.match(html, /<form class="showroom-search"[^>]*action="[^"]*\/koleksi" method="get"/);
    const cards = [...html.matchAll(/<article class="bl-template" data-template="([^"]+)">([\s\S]*?)<\/article>/g)];
    assert.ok(cards.length >= 4);
    for (const [, id, card] of cards) {
      assert.match(card, new RegExp('href="[^"]*/demo/' + id + '"'));
      assert.match(card, new RegExp('href="[^"]*/paket\\?template=' + id + '"'));
      const file = card.match(/src="(\/assets\/landing\/[^"]+)"/)?.[1];
      assert.ok(file && existsSync('public' + file), id + ' needs its own local sample');
      assert.match(card, /Lihat demo/);
      assert.match(card, /Pakai desain/);
    }
    assert.doesNotMatch(html, /Rp\s?[0-9]/);
    assert.match(html, /id="paket"/);
  } finally { await server.close(); }
});
