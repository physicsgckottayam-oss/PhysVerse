/* PhysVerse service worker: works offline after the first visit.
   Change VERSION whenever you change the app's files (not needed for module files). */
const VERSION = 'v5';
const CACHE = 'study-notes-' + VERSION;

const SHELL = [
  './',
  'index.html',
  'courses.json',
  'css/app.css',
  'js/app.js',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png',
  'vendor/katex/katex.min.js',
  'vendor/katex/katex.min.css',
  'vendor/marked/marked.umd.js',
  'vendor/marked-katex-extension/index.umd.js',
  'vendor/katex/fonts/KaTeX_AMS-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2',
  'vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2',
  'vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Main-Bold.woff2',
  'vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2',
  'vendor/katex/fonts/KaTeX_Main-Italic.woff2',
  'vendor/katex/fonts/KaTeX_Main-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2',
  'vendor/katex/fonts/KaTeX_Math-Italic.woff2',
  'vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2',
  'vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2',
  'vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Script-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Size1-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Size2-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Size3-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Size4-Regular.woff2',
  'vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2',
  'content/thermal-statistical-physics/module-1.md',
  'content/thermal-statistical-physics/module-2.md',
  'content/thermal-statistical-physics/module-3.md',
];

// Every module file listed in courses.json is saved too.
async function noteFiles() {
  try {
    const res = await fetch('courses.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('Course catalog unavailable');
    const data = await res.json();
    const files = [];
    (data.levels || []).forEach(lv => (lv.courses || []).forEach(c =>
      (c.modules || []).forEach(m => { if (m.file && !m.comingSoon) files.push(m.file); })));
    return files;
  } catch (e) {
    throw e;
  }
}

async function cacheEach(cache, urls) {
  await Promise.all(urls.map(u => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })));
    await cache.addAll((await noteFiles()).filter(u => !SHELL.includes(u)).map(u => new Request(u, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('study-notes-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// The page asks for every module file in the catalog to be saved.
self.addEventListener('message', event => {
  const data = event.data || {};
  if (data.type !== 'cache-content' || !Array.isArray(data.files)) return;
  const files = data.files.filter(f => typeof f === 'string' && !/^[a-z]+:|^\/\//i.test(f));
  event.waitUntil(caches.open(CACHE).then(cache => cacheEach(cache, files)));
});

function isContent(url) {
  return url.pathname.endsWith('/courses.json') || /\/content\/.+\.md$/.test(url.pathname);
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Pages: the app is one page, so serve the saved index.html for any address.
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match('index.html');
      if (cached) return cached;
      return fetch(req);
    })());
    return;
  }

  // Modules and the course list: newest copy when online, saved copy when offline.
  if (isContent(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(req, { cache: 'no-cache' });
        if (fresh.ok) await cache.put(req, fresh.clone());
        return fresh;
      } catch (e) {
        const cached = await cache.match(req, { ignoreSearch: true });
        if (cached) return cached;
        throw e;
      }
    })());
    return;
  }

  // App files and libraries: saved copy first.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    const res = await fetch(req);
    if (res.ok) await cache.put(req, res.clone());
    return res;
  })());
});
