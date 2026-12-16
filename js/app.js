/* PhysVerse app: renders courses.json and the Markdown modules with KaTeX math. */
(function () {
  'use strict';

  var main = document.getElementById('main');
  var params = new URLSearchParams(location.search);
  var courseId = params.get('c');
  var moduleNo = params.get('m');
  var catalog = null;

  // ---------- small helpers ----------

  function h(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] === null || attrs[k] === undefined) return;
        if (k === 'text') node.textContent = attrs[k];
        else if (k === 'className') node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c === null || c === undefined) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) { return null; }
  }

  function courseLink(c) { return '?c=' + encodeURIComponent(c.id); }
  function moduleLink(c, m) { return '?c=' + encodeURIComponent(c.id) + '&m=' + encodeURIComponent(m.number); }
  function moduleName(m) { return 'Module ' + m.number + (m.comingSoon ? '' : ': ' + m.title); }

  function crumbs(items) {
    var nav = h('nav', { className: 'crumbs', 'aria-label': 'Breadcrumb' });
    items.forEach(function (it, i) {
      if (i) nav.appendChild(h('span', { 'aria-hidden': 'true', text: '›' }));
      nav.appendChild(it.href ? h('a', { href: it.href, text: it.label }) : h('span', { text: it.label }));
    });
    return nav;
  }

  function showError(message) {
    main.textContent = '';
    main.appendChild(h('p', { className: 'notice', text: message }));
    main.appendChild(h('p', {}, [h('a', { href: './', text: 'Back to all courses' })]));
  }

  function findCourse(id) {
    var found = null;
    catalog.levels.forEach(function (lv) {
      (lv.courses || []).forEach(function (c) { if (c.id === id) found = { course: c, level: lv }; });
    });
    return found;
  }

  function readyModules(course) {
    return course.modules.filter(function (m) { return !m.comingSoon && m.file; });
  }

  function slugify(text, used) {
    var base = text.replace(/^[\d.]+\s+/, '').toLowerCase()
      .replace(/[–—]/g, '-')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-') || 'section';
    var slug = base, n = 2;
    while (used[slug]) slug = base + '-' + n++;
    used[slug] = true;
    return slug;
  }

  function parseFrontMatter(src) {
    var meta = {};
    var m = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*\r?\n/.exec(src);
    if (!m) return { meta: meta, body: src };
    m[1].split(/\r?\n/).forEach(function (line) {
      var i = line.indexOf(':');
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
    });
    return { meta: meta, body: src.slice(m[0].length) };
  }

  // ---------- Markdown with math ----------

  var markdownReady = false;
  function renderMarkdown(src) {
    if (!markdownReady) {
      // KaTeX-aware tokenizer: math is taken out before Markdown rules run,
      // so underscores and asterisks inside $...$ are never read as emphasis.
      window.marked.use(window.markedKatex({ throwOnError: false, nonStandard: true }));
      markdownReady = true;
    }
    return window.marked.parse(src);
  }

  // ---------- pages ----------

  // Small line drawings for course cards. A course picks one with "symbol" in courses.json.
  var SYMBOLS = {
    thermometer: '<path d="M14 5a3 3 0 0 1 6 0v13.2a6 6 0 1 1-6 0z"/><circle cx="17" cy="23" r="2.6" fill="currentColor" stroke="none"/><path d="M17 20.5V10"/><path d="M22 8h3M22 12h3M22 16h3"/>',
    atom: '<circle cx="16" cy="16" r="2.4" fill="currentColor" stroke="none"/><ellipse cx="16" cy="16" rx="12" ry="5"/><ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(120 16 16)"/>',
    wave: '<path d="M3 16c3-8 6-8 9 0s6 8 9 0 6-8 8 0"/>',
    magnet: '<path d="M8 5v11a8 8 0 0 0 16 0V5h-5v11a3 3 0 0 1-6 0V5z"/><path d="M8 9h5M19 9h5"/>',
    lens: '<path d="M16 4c4 4 4 20 0 24c-4-4-4-20 0-24z"/><path d="M3 16h26"/>',
    book: '<path d="M5 6h9a3 3 0 0 1 3 3v17a2 2 0 0 0-2-2H5zM27 6h-7a3 3 0 0 0-3 3v17a2 2 0 0 1 2-2h8z"/>'
  };

  function symbol(name) {
    var span = h('span', { className: 'symbol', 'aria-hidden': 'true' });
    span.innerHTML = '<svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      (SYMBOLS[name] || SYMBOLS.atom) + '</svg>';
    return span;
  }

  function levelNumbers(list) {
    var nums = list.map(function (lv) { return lv.title.replace(/^Level\s+/i, ''); });
    if (nums.length === 1) return 'Level ' + nums[0];
    return 'Levels ' + nums.slice(0, -1).join(', ') + ' and ' + nums[nums.length - 1];
  }

  function renderHome() {
    document.title = catalog.appTitle;
    main.textContent = '';
    main.appendChild(h('section', { className: 'band' }, [
      h('img', { src: 'icons/icon-192.png', alt: '', width: '64', height: '64' }),
      h('div', {}, [
        h('h1', { text: catalog.appTitle }),
        catalog.tagline ? h('p', { text: catalog.tagline }) : null
      ])
    ]));

    var last = null;
    try { last = JSON.parse(store('sn-last') || 'null'); } catch (e) { last = null; }
    if (last) {
      var lc = findCourse(last.c);
      var lm = lc && readyModules(lc.course).filter(function (m) { return String(m.number) === String(last.m); })[0];
      if (lm) {
        main.appendChild(h('a', { className: 'card continue', href: moduleLink(lc.course, lm) }, [
          h('div', {}, [
            h('p', { text: 'Continue reading' }),
            h('h3', { text: moduleName(lm) }),
            h('p', { className: 'course-name', text: lc.course.title })
          ]),
          h('span', { className: 'go', 'aria-hidden': 'true', text: '›' })
        ]));
      }
    }

    main.appendChild(h('section', { className: 'install-banner', id: 'install-banner', hidden: 'hidden' }, [
      h('div', {}, [
        h('strong', { text: 'Install this app' }),
        h('p', { text: 'Install ' + catalog.appTitle + ' on your home screen and read every module without internet.' })
      ]),
      h('button', { type: 'button', className: 'primary', id: 'install-main', text: 'Install app' })
    ]));

    var empty = [];
    catalog.levels.forEach(function (lv) {
      var courses = lv.courses || [];
      if (!courses.length) { empty.push(lv); return; }
      var list = h('ul', { className: 'cards' });
      courses.forEach(function (c) {
        var count = (c.modules || []).length;
        list.appendChild(h('li', {}, [
          h('a', { className: 'card course', href: courseLink(c) }, [
            h('div', { className: 'course-head' }, [
              symbol(c.symbol),
              h('div', {}, [
                h('h3', { text: c.title }),
                h('span', { className: 'count', text: count + (count === 1 ? ' module' : ' modules') })
              ])
            ]),
            c.description ? h('p', { text: c.description }) : null,
            h('span', { className: 'action', text: 'See modules' })
          ])
        ]));
      });
      main.appendChild(h('section', { className: 'level-tile lv-' + String(lv.id).replace(/[^a-z0-9-]/gi, ''), 'aria-label': lv.title }, [
        h('h2', { text: lv.title }), list
      ]));
    });
    if (empty.length) {
      main.appendChild(h('p', { className: 'soon', text: levelNumbers(empty) + ': courses coming soon' }));
    }
  }

  function renderCourse(found) {
    var c = found.course;
    document.title = c.title + ' · ' + catalog.appTitle;
    main.textContent = '';
    main.appendChild(crumbs([{ label: 'Home', href: './' }, { label: found.level.title }, { label: c.title }]));
    main.appendChild(h('section', { className: 'hero' }, [
      h('h1', { text: c.title }),
      c.description ? h('p', { text: c.description }) : null
    ]));
    var list = h('ul', { className: 'cards' });
    c.modules.forEach(function (m) {
      var ready = !m.comingSoon && m.file;
      var about = m.summary ? h('p', { text: m.summary })
        : (m.topics && m.topics.length) ? h('ul', { className: 'topics' }, m.topics.map(function (t) { return h('li', { text: t }); })) : null;
      var inner = [
        h('h3', { text: moduleName(m) }),
        about,
        ready ? h('span', { className: 'action', text: 'Read module' }) : h('div', { className: 'meta', text: 'Coming soon' })
      ];
      list.appendChild(h('li', {}, [
        ready ? h('a', { className: 'card', href: moduleLink(c, m) }, inner)
              : h('div', { className: 'card disabled', 'aria-disabled': 'true' }, inner)
      ]));
    });
    main.appendChild(h('section', { className: 'category', 'aria-label': 'Modules' }, [h('h2', { text: 'Modules' }), list]));
  }

  function renderModule(found, m) {
    var c = found.course;
    document.title = moduleName(m) + ' · ' + c.title;
    main.textContent = '';
    main.appendChild(h('p', { className: 'loading', text: 'Loading module…' }));

    return fetch(m.file).then(function (res) {
      if (!res.ok) throw new Error('missing');
      return res.text();
    }).then(function (src) {
      var parsed = parseFrontMatter(src);
      var article = h('article', { className: 'notes', id: 'notes' });
      article.innerHTML = renderMarkdown(parsed.body);

      // The first H1 repeats the module title; subsequent H1s are section headings.
      Array.prototype.forEach.call(article.querySelectorAll('h1'), function (hd) {
        if (hd === article.firstElementChild) return;
        var section = h('h2');
        section.innerHTML = hd.innerHTML;
        hd.parentNode.replaceChild(section, hd);
      });

      // Scrollable wrappers for wide tables.
      Array.prototype.forEach.call(article.querySelectorAll('table'), function (t) {
        var wrap = h('div', { className: 'table-wrap' });
        t.parentNode.insertBefore(wrap, t);
        wrap.appendChild(t);
      });

      // Heading ids and table of contents.
      var used = {};
      var tocList = h('ul');
      Array.prototype.forEach.call(article.querySelectorAll('h2, h3'), function (hd) {
        if (!hd.id) hd.id = slugify(hd.textContent, used);
        var li = h('li', { className: hd.tagName === 'H3' ? 'sub' : null }, [h('a', { href: '#' + hd.id, text: hd.textContent })]);
        tocList.appendChild(li);
      });
      var toc = h('details', { className: 'toc' }, [h('summary', { text: 'Contents' }), tocList]);
      if (window.matchMedia('(min-width: 1100px)').matches) toc.open = true;

      var title = parsed.meta.title || m.title;
      var head = h('header', { className: 'module-head' }, [
        h('h1', { text: 'Module ' + m.number + ': ' + title }),
        h('p', { className: 'sub', text: c.title })
      ]);

      // Previous and next modules that are ready.
      var ready = readyModules(c);
      var idx = ready.indexOf(m);
      var pager = h('nav', { className: 'pager', 'aria-label': 'Other modules' });
      if (idx > 0) pager.appendChild(h('a', { href: moduleLink(c, ready[idx - 1]) }, [h('small', { text: 'Previous' }), moduleName(ready[idx - 1])]));
      if (idx >= 0 && idx < ready.length - 1) pager.appendChild(h('a', { href: moduleLink(c, ready[idx + 1]) }, [h('small', { text: 'Next' }), moduleName(ready[idx + 1])]));
      pager.appendChild(h('a', { href: courseLink(c) }, [h('small', { text: 'Course' }), 'All modules of ' + c.title]));

      main.textContent = '';
      main.classList.add('with-toc');
      main.appendChild(crumbs([{ label: 'Home', href: './' }, { label: c.title, href: courseLink(c) }, { label: 'Module ' + m.number }]));
      main.appendChild(head);
      if (tocList.children.length) main.appendChild(toc);
      main.appendChild(article);
      main.appendChild(pager);

      // Close the contents list on small screens after picking a section.
      toc.addEventListener('click', function (e) {
        if (e.target.tagName === 'A' && !window.matchMedia('(min-width: 1100px)').matches) toc.open = false;
      });

      store('sn-last', JSON.stringify({ c: c.id, m: m.number }));
      restorePosition(c.id + ':' + m.number);
    }).catch(function () {
      showError('This module could not be loaded. If you are offline, open it once while online so it is saved on this device. ' +
        'If this site is on GitHub Pages, check that the file ' + m.file + ' was uploaded, together with the empty file named .nojekyll.');
    });
  }

  // ---------- reading position ----------

  function restorePosition(key) {
    var storeKey = 'sn-pos:' + key;
    if (location.hash) {
      var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView();
    } else {
      var y = parseInt(store(storeKey), 10);
      if (y > 0) window.scrollTo(0, y);
    }
    var timer = null;
    window.addEventListener('scroll', function () {
      if (timer) return;
      timer = setTimeout(function () { timer = null; store(storeKey, String(Math.round(window.scrollY))); }, 400);
    }, { passive: true });
  }

  // ---------- toolbar ----------

  function setupTools() {
    var themeBtn = document.getElementById('theme');
    var root = document.documentElement;
    var themes = ['auto', 'light', 'dark'];
    var labels = { auto: 'Auto', light: 'Light', dark: 'Dark' };
    function current() { return root.getAttribute('data-theme') || 'auto'; }
    function show() {
      themeBtn.textContent = labels[current()];
      themeBtn.setAttribute('aria-label', 'Theme: ' + labels[current()] + '. Change theme');
    }
    themeBtn.addEventListener('click', function () {
      var next = themes[(themes.indexOf(current()) + 1) % themes.length];
      if (next === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', next);
      store('sn-theme', next);
      show();
    });
    show();

    function size(delta) {
      var s = parseFloat(getComputedStyle(root).getPropertyValue('--text-scale')) || 1;
      s = Math.min(1.4, Math.max(0.85, Math.round((s + delta) * 100) / 100));
      root.style.setProperty('--text-scale', s);
      store('sn-size', String(s));
    }
    document.getElementById('size-up').addEventListener('click', function () { size(0.1); });
    document.getElementById('size-down').addEventListener('click', function () { size(-0.1); });

    var topBtn = document.getElementById('to-top');
    window.addEventListener('scroll', function () { topBtn.hidden = window.scrollY < 900; }, { passive: true });
    topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  // ---------- install button ----------

  var installPrompt = null;
  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function isInstalled() {
    return window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      navigator.standalone === true;
  }

  function refreshInstall() {
    var canInstall = !isInstalled() && (installPrompt !== null || isIOS);
    var banner = document.getElementById('install-banner');
    var top = document.getElementById('install-top');
    // The front page shows the large banner; other pages show the button in the top bar.
    if (banner) banner.hidden = !canInstall;
    if (top) top.hidden = !canInstall || !!banner;
  }

  function startInstall() {
    if (installPrompt) {
      var p = installPrompt;
      p.prompt();
      Promise.resolve(p.userChoice).then(function (choice) {
        if (choice && choice.outcome === 'accepted') installPrompt = null;
        refreshInstall();
      });
      return;
    }
    if (isIOS) {
      var dlg = document.getElementById('ios-install');
      if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
      else window.alert('To install: tap Share, then Add to Home Screen.');
    }
  }

  function setupInstall() {
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      installPrompt = e;
      refreshInstall();
    });
    window.addEventListener('appinstalled', function () {
      installPrompt = null;
      refreshInstall();
    });
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t && (t.id === 'install-main' || t.id === 'install-top')) startInstall();
    });
    refreshInstall();
  }

  // ---------- offline support ----------

  function setupServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('sw.js').then(function () {
      return navigator.serviceWorker.ready;
    }).then(function (reg) {
      // Ask the worker to save every module file in the catalog, so modules
      // added later are also available offline without editing sw.js.
      if (!catalog || !reg.active) return;
      var files = ['courses.json'];
      catalog.levels.forEach(function (lv) {
        (lv.courses || []).forEach(function (c) { readyModules(c).forEach(function (m) { files.push(m.file); }); });
      });
      reg.active.postMessage({ type: 'cache-content', files: files });
    }).catch(function () { /* offline support is optional */ });
  }

  // ---------- start ----------

  function start() {
    setupTools();
    setupInstall();
    fetch('courses.json').then(function (res) {
      if (!res.ok) throw new Error('catalog');
      return res.json();
    }).then(function (data) {
      catalog = data;
      catalog.appTitle = catalog.appTitle || 'PhysVerse';
      catalog.levels = catalog.levels || [];
      document.getElementById('brand-title').textContent = catalog.appTitle;

      if (!courseId) return renderHome();
      var found = findCourse(courseId);
      if (!found) return showError('That course was not found.');
      if (!moduleNo) return renderCourse(found);
      var m = found.course.modules.filter(function (x) { return String(x.number) === String(moduleNo); })[0];
      if (!m) return showError('That module was not found.');
      if (m.comingSoon || !m.file) return showError(moduleName(m) + ' of ' + found.course.title + ' is coming soon.');
      return renderModule(found, m);
    }).catch(function () {
      showError('The course list could not be loaded. Check your connection and try again.');
    }).then(function () {
      main.setAttribute('data-ready', 'true');
      refreshInstall();
      setupServiceWorker();
    });
  }

  start();
})();
