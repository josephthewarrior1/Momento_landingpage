import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { categories, editions, findDesigns, quickChoices, showroom, samples, cleanName, rememberTrial, readTrial, rememberDesign, sampleDay } from '../src/tryInvitation.js';
import { recordNameTrial } from '../src/publicFunnel.js';

const key = 'momento.demo-details.v1';
const origin = 'https://momento.id';
function browser() {
  const data = new Map();
  const requests = [];
  return { requests, data, location: { origin }, navigator: {}, fetch: (...args) => requests.push(args),
    sessionStorage: { setItem: (k,v) => data.set(k,v), getItem: k => data.get(k) ?? null, removeItem: k => data.delete(k) } };
}

test('names round-trip in the demo handoff, changing designs keeps names and date, no unrelated fields', () => {
  const client = browser();
  const pair = { groomName: 'Dimas', brideName: 'Naya', date: '2028-02-29' };
  const start = Date.now();
  assert.ok(rememberTrial({ ...pair, groomName: ' Dimas ', url: 'private', gift: 'ignored' }, client));
  const stored = JSON.parse(client.data.get(key));
  assert.deepEqual(stored, { ...pair, expires: stored.expires });
  assert.ok(stored.expires >= start + 1800000 && stored.expires <= Date.now() + 1800000);
  for (const design of samples) {
    rememberDesign(design.id, client);
    assert.deepEqual(readTrial(client), { ...pair, design: design.id });
  }
  assert.equal(rememberTrial({ ...pair, groomName: '' }, client), false);
  assert.equal(client.data.has(key), false);
  client.data.set(key, JSON.stringify({ ...stored, expires: Date.now() - 1 }));
  assert.equal(readTrial(client).brideName, '');
  assert.equal(client.data.has(key), false);
});

test('a blocked storage API or damaged record cannot break the public preview', () => {
  const client = { get sessionStorage() { throw new Error('blocked'); } };
  assert.equal(rememberTrial({ groomName:'A', brideName:'B' }, client), false);
  assert.doesNotThrow(() => rememberDesign('dear-us', client));
  assert.equal(readTrial(client).design, 'astra');
  const broken = browser();
  broken.data.set(key, 'bad JSON');
  assert.equal(readTrial(broken).groomName, '');
  assert.equal(cleanName('M. Adi'), 'M. Adi');
  for (const v of ['bad<>', 'bad\u0001', 'bad\u202E', 'x'.repeat(33), null, 7]) assert.equal(cleanName(v), '');
});

test('all sample dates stay at least 30 days ahead in WIB without changing the weekday', () => {
  const now = Date.parse('2031-06-21T18:01:00Z');
  for (const sample of samples) {
    const day = sampleDay(sample.day, now);
    assert.equal(new Date(day).getUTCDay(), new Date(sample.day).getUTCDay());
    assert.ok(Date.parse(day) >= Date.parse('2031-07-22'));
  }
});

test('only the chosen design and coarse channel go into the funnel, once per design', async () => {
  const client = browser();
  client.data.set('momento.source.v1', 'threads');
  rememberTrial({ groomName: 'Dimas', brideName: 'Naya' }, client);
  await recordNameTrial(origin, 'serambi-biru', client);
  await recordNameTrial(origin, 'serambi-biru', client);
  await recordNameTrial('https://example.invalid', 'dear-us', client);
  await recordNameTrial(origin, 'bad/value', client);
  client.navigator.globalPrivacyControl = true;
  await recordNameTrial(origin, 'heritage', client);
  assert.equal(client.requests.length, 1);
  const [url, init] = client.requests[0];
  assert.equal(url, '/api/builder/commerce/journey');
  assert.equal(init.referrerPolicy, 'origin');
  assert.equal(init.credentials, 'omit');
  assert.deepEqual(JSON.parse(init.body), { stage: 'personalize', templateId: 'serambi-biru', source: 'threads' });
});

test('campaign links select only supported covers, never names, dates or checkout details', () => {
  const client = browser();
  const names = { groomName: 'Fajar', brideName: 'Laras', date: '2028-09-10' };
  rememberTrial(names, client);
  rememberDesign('dear-us', client);
  for (const sample of samples) {
    client.location.search = '?utm_source=threads&template=' + sample.id + '&groomName=Other&date=2028-02-29&package=guestbook';
    assert.deepEqual(readTrial(client), { ...names, design: sample.id });
  }
  for (const search of ['?template=alsa', '?template=missing', '?template=', '?template=heritage&template=dear-us', '']) {
    client.location.search = search;
    assert.deepEqual(readTrial(client), { ...names, design: 'dear-us' });
  }
});

test('changing a campaign cover survives Back and reload even without web storage', () => {
  const initial = new URL('https://momento.id/?template=serambi-biru&utm_source=threads&ref=WO778#top');
  const client = {
    location: initial, get sessionStorage() { throw Error('blocked'); },
    history: { state: { untouched: 1 }, replaceState(state, title, href) {
      assert.deepEqual(state, { untouched: 1 });
      client.location = new URL(href);
    } },
  };
  assert.equal(readTrial(client).design, 'serambi-biru');
  rememberDesign('heritage', client);
  assert.equal(client.location.href, 'https://momento.id/?template=heritage&utm_source=threads&ref=WO778#top');
  assert.equal(readTrial(client).design, 'heritage');
  rememberDesign('not-a-template', client);
  assert.equal(readTrial(client).design, 'heritage');
  client.location = new URL('https://momento.id/?utm_source=instagram');
  rememberDesign('serambi-biru', client);
  assert.equal(client.location.href, 'https://momento.id/?utm_source=instagram');
});

test('113 live designs have local covers and working quick choices in both languages', () => {
  assert.equal(editions.length, 113);
  assert.equal(new Set(editions.map(d => d.id)).size, editions.length);
  assert.equal(new Set(editions.map(d => d.name)).size, editions.length);
  for (const design of editions) {
    assert.ok(design.label[0] && design.label[1]);
    assert.ok(categories[design.category]);
    for (const url of [design.image, design.swatch, design.second].filter(Boolean)) {
      assert.match(url, /^\/assets\/try\/[a-z0-9/-]+\.webp$/);
      assert.ok(existsSync('public' + url), url);
    }
    const choices = quickChoices(design);
    assert.equal(new Set(choices).size, 4);
    assert.ok(choices.includes(design));
    assert.ok(findDesigns('all', design.name, false).includes(design));
  }
});

test('the 70 photo previews open on distinct local WebP photographs', () => {
  const portraits = editions.filter(design => !design.noPhoto);
  assert.equal(portraits.length, 70);
  const seen = new Set();
  for (const design of portraits) {
    const image = readFileSync('public' + design.image);
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.ok(image.length <= 216000, design.image);
    const digest = createHash('sha256').update(image).digest('hex');
    assert.ok(!seen.has(digest), design.id);
    seen.add(digest);
    if (design.second) assert.notDeepEqual(image, readFileSync('public' + design.second));
  }
});

test('the gallery filters by both tradition and photo preference', () => {
  const ids = (...params) => findDesigns(...params).map(d => d.id).sort();
  assert.equal(ids('all', '', true).length, 43);
  assert.deepEqual(ids('traditional', 'Minang', true), ['ranah']);
  assert.deepEqual(ids('traditional', 'Yue', true), ['yue']);
  assert.deepEqual(ids('traditional', 'Bali', false), ['puri-senja', 'purisari']);
  assert.deepEqual(ids('traditional', 'Bali', true), []);
  assert.deepEqual(ids('all', 'airmail', true), []);
  assert.deepEqual(ids('all', '  OPera  rossa ', false), ['opera-rossa']);
  assert.deepEqual(ids('all', 'kebaya hijau', false), ['kembang-teh']);
  for (const key of Object.keys(categories)) {
    const cards = showroom(key);
    assert.ok(cards.length && cards.length < 9);
    assert.ok(cards.every(card => card.category === key));
  }
});

test('retired covers stay out of the shop, including stale campaign and session choices', () => {
  const retired = ['taru', 'garis', 'elips', 'pijar', 'blok-m', 'pop-date', 'haluan', 'benang',
    'milieu', 'kelabu', 'montagne', 'bara', 'hortensia', 'carmine', 'sinema-kota', 'persik'];
  const client = browser();
  for (const id of retired) {
    assert.ok(!samples.some(sample => sample.id === id), id);
    client.location.search = '?template=' + id;
    client.data.set('momento.home-design.v2', id);
    assert.equal(readTrial(client).design, samples[0].id);
  }
});

test('the four new gate invitations can be found, personalized and ordered as Premium', () => {
  for (const id of ['gerbang-kencana', 'puri-senja', 'puspa-parahyangan', 'janji-giok']) {
    const design = editions.find(item => item.id === id);
    assert.ok(design?.premium && !design.noPhoto, id);
    assert.ok(showroom('traditional').includes(design) && showroom('premium').includes(design));
    assert.ok(findDesigns('traditional', design.name, false).includes(design));
    assert.equal(design.image, '/assets/try/' + id + '/hero.webp');
    assert.equal(design.swatch, '/assets/try/' + id + '/cover.webp');
  }
});
