// Network-first: always tries the newest version online, falls back to cache offline.
const CACHE = 'memorise-v133';
// the app's data files (vocabulary, mascots, landmarks, backgrounds, pictures, lessons) – keep in step with the <script src> list in index.html
const DATA = ["vocab/index.js", "vocab/ru.js", "vocab/es.js", "vocab/vi.js", "vocab/zh.js", "vocab/ko.js", "vocab/fr.js", "mascots/ru.js", "mascots/es.js", "mascots/vi.js", "mascots/zh.js", "mascots/fr.js", "mascots/ko.js", "landmarks/vi.js", "landmarks/es.js", "landmarks/ru.js", "landmarks/zh.js", "landmarks/ko.js", "landmarks/fr.js", "landmarks/journey_map.js", "backgrounds/app.js", "backgrounds/journey.js", "backgrounds/journey_ko.js", "pictures/numbers.js", "pictures/fixed.js", "data/ru_grammar.js", "data/ru_dialogues.js", "data/ko_grammar.js", "data/fr_grammar.js", "data/zh_grammar.js", "data/zh_homophones.js", "data/zh_hanzi100.js", "data/grammar_vi.js", "data/abc.js", "logo.png", "favicon-32.png"];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'].concat(DATA))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith(
    fetch(req, { cache: 'no-store' }).then(res => {
      if (res && res.ok && (new URL(req.url).origin === location.origin || req.url.includes('fonts.g'))) {
        const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
