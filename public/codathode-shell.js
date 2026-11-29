/* CODATHODE SHARED SHELL — THEME PERSISTENCE, CTRL+K PALETTE & PWA */
(function () {
  var THEME_KEY = 'codathode_theme';
  var VALID_THEMES = ['green', 'dark', 'light'];
  var THEME_COLORS = {
    green: '#041E1D',
    dark: '#050505',
    light: '#F3F6F4'
  };

  var CATEGORIES = [
    {
      id: 'text',
      num: '01',
      title: 'Text & Writing',
      tools: [
        { num: '003', name: 'Case Converter', href: 'case-converter.html', keywords: 'uppercase lowercase title camel snake kebab text format' },
        { num: '004', name: 'Word Counter', href: 'word-counter.html', keywords: 'character sentence paragraph reading time count metrics' },
        { num: '010', name: 'Lorem Ipsum', href: 'lorem-ipsum.html', keywords: 'placeholder dummy text paragraphs words sentences generator' },
        { num: '026', name: 'Reverse Text', href: 'reverse-text.html', keywords: 'flip backwards mirror string reverse lines words' },
        { num: '027', name: 'Remove Duplicates', href: 'remove-duplicates.html', keywords: 'unique lines deduplicate clean list sort trim' },
        { num: '013', name: 'Text Diff Checker', href: 'diff-checker.html', keywords: 'compare difference merge changes side by side' },
        { num: '051', name: 'Reading Level Analyzer', href: 'reading-level.html', keywords: 'flesch kincaid readability fog smog syllables grade' },
        { num: '052', name: 'Extractive Summarizer', href: 'extractive-summarizer.html', keywords: 'summarize summary bullets key sentences frequency' },
        { num: '053', name: 'Anagram Solver', href: 'anagram-solver.html', keywords: 'unscramble letters word finder dictionary puzzle' },
        { num: '054', name: 'Script Formatter', href: 'script-formatter.html', keywords: 'screenplay dialogue int ext cue print pdf' },
        { num: '055', name: 'Confusable Words', href: 'confusable-words.html', keywords: 'homophones spelling grammar their there affect effect' }
      ]
    },
    {
      id: 'calc',
      num: '02',
      title: 'Calculators & Finance',
      tools: [
        { num: '018', name: 'Percentage Calc', href: 'percentage-calculator.html', keywords: 'percent change increase decrease ratio math' },
        { num: '017', name: 'Age Calculator', href: 'age-calculator.html', keywords: 'birthday dob years months days exact age' },
        { num: '019', name: 'BMI Calculator', href: 'bmi-calculator.html', keywords: 'body mass index health weight height metric imperial' },
        { num: '014', name: 'Compound Interest', href: 'compound-interest.html', keywords: 'savings investment wealth apr yield apy finance' },
        { num: '020', name: 'EMI Calculator', href: 'emi-calculator.html', keywords: 'loan mortgage amortization monthly payment interest' },
        { num: '021', name: 'Discount Calc', href: 'discount-calculator.html', keywords: 'sale price tax savings off markdown retail' },
        { num: '035', name: 'Roman Numerals', href: 'roman-numeral.html', keywords: 'latin numbers I V X L C D M convert' },
        { num: '036', name: 'Temperature', href: 'temperature-converter.html', keywords: 'celsius fahrenheit kelvin weather heat units' },
        { num: '043', name: 'Unit Converter', href: 'unit-converter.html', keywords: 'length weight volume speed data bytes metric imperial' },
        { num: '048', name: 'Tip & Split Calc', href: 'tip-calculator.html', keywords: 'bill split restaurant gratuity people per person' }
      ]
    },
    {
      id: 'dev',
      num: '03',
      title: 'Developer & Code',
      tools: [
        { num: '009', name: 'JSON Formatter', href: 'json-formatter.html', keywords: 'json pretty print beautify minify validate lint parse' },
        { num: '012', name: 'Markdown Preview', href: 'markdown-previewer.html', keywords: 'md readme html live render headings syntax' },
        { num: '005', name: 'Base64 Codec', href: 'base64.html', keywords: 'encode decode utf8 ascii string binary transfer' },
        { num: '029', name: 'Text to Binary', href: 'text-to-binary.html', keywords: 'bits 0101 ascii utf8 binary encoder decoder' },
        { num: '031', name: 'HTML Entities', href: 'html-entity.html', keywords: 'escape unescape tags xss lt gt amp quotes' },
        { num: '032', name: 'Unix Timestamp', href: 'timestamp-converter.html', keywords: 'epoch date iso utc milliseconds seconds unix time' },
        { num: '033', name: 'JWT Decoder', href: 'jwt-decoder.html', keywords: 'json web token header payload claims auth bearer' },
        { num: '034', name: 'Hash Generator', href: 'hash-generator.html', keywords: 'md5 sha1 sha256 sha512 checksum crypto digest' },
        { num: '041', name: 'CSS Minifier', href: 'css-minifier.html', keywords: 'compress stylesheet strip comments whitespace optimize' },
        { num: '042', name: 'URL Encoder', href: 'url-encoder.html', keywords: 'percent encode decode query string uri component' },
        { num: '044', name: 'Regex Tester', href: 'regex-tester.html', keywords: 'regular expression match groups flags pattern' },
        { num: '050', name: 'CSV ↔ JSON', href: 'csv-json.html', keywords: 'spreadsheet table delimiter json convert export' },
        { num: '061', name: 'Git Commit Builder', href: 'git-commit.html', keywords: 'conventional commits feat fix scope breaking message' },
        { num: '062', name: 'robots.txt / .gitignore', href: 'robots-gitignore.html', keywords: 'seo crawler disallow gitignore node python ignore' },
        { num: '065', name: 'XML Sitemap Gen', href: 'xml-sitemap.html', keywords: 'xml sitemap auto crawl spider seo urlset lastmod changefreq priority indexeddb browser storage' }
      ]
    },
    {
      id: 'design',
      num: '04',
      title: 'Design & Color',
      tools: [
        { num: '006', name: 'Color Picker', href: 'color-picker.html', keywords: 'hex rgb hsl swatch eyedropper colour' },
        { num: '011', name: 'Palette Generator', href: 'palette-generator.html', keywords: 'color scheme harmony complementary shades themes' },
        { num: '022', name: 'Text Shadow', href: 'text-shadow.html', keywords: 'css typography glow blur offset shadow' },
        { num: '024', name: 'Favicon Maker', href: 'favicon-maker.html', keywords: 'icon 64x64 png browser tab resize' },
        { num: '038', name: 'Color Contrast', href: 'color-contrast.html', keywords: 'wcag aa aaa accessibility ratio foreground background' },
        { num: '045', name: 'Aspect Ratio', href: 'aspect-ratio.html', keywords: '16:9 4:3 screen dimensions video scale resize' },
        { num: '046', name: 'CSS Box Shadow', href: 'box-shadow.html', keywords: 'elevation blur spread rgba inset css generator' },
        { num: '056', name: 'CSS Gradient Studio', href: 'css-gradient.html', keywords: 'linear radial conic stops angle color css background' },
        { num: '057', name: 'Flexbox Playground', href: 'flexbox-playground.html', keywords: 'css flex justify align direction wrap gap layout' },
        { num: '058', name: 'CSS Grid Builder', href: 'css-grid.html', keywords: 'css grid columns rows span template gap layout' },
        { num: '059', name: 'Easing Visualizer', href: 'easing-visualizer.html', keywords: 'cubic bezier transition timing animation curve motion' },
        { num: '060', name: 'SVG Wave / Blob', href: 'svg-wave-blob.html', keywords: 'vector shape path section divider organic svg' }
      ]
    },
    {
      id: 'media',
      num: '05',
      title: 'Image, Audio & PDF',
      tools: [
        { num: '001', name: 'QR Generator', href: 'qr-generator.html', keywords: 'qr code barcode url link scan png svg' },
        { num: '008', name: 'Image to Base64', href: 'image-to-base64.html', keywords: 'data uri png jpg webp encode inline css' },
        { num: '023', name: 'Base64 to Image', href: 'base64-to-image.html', keywords: 'decode data url preview png jpg image' },
        { num: '037', name: 'Image Compressor', href: 'image-compressor.html', keywords: 'shrink optimize resize quality jpeg webp canvas' },
        { num: '025', name: 'Text to Speech', href: 'text-to-speech.html', keywords: 'tts voice speak read aloud synthesis audio' },
        { num: '030', name: 'Text to PDF', href: 'text-to-pdf.html', keywords: 'print document save pdf notes plain text' },
        { num: '063', name: 'Canvas Image Studio', href: 'canvas-image-studio.html', keywords: 'meme caption privacy pixelate censor pixel art png' }
      ]
    },
    {
      id: 'everyday',
      num: '06',
      title: 'Security & Everyday',
      tools: [
        { num: '007', name: 'Password Gen', href: 'password-generator.html', keywords: 'password strong random passphrase entropy security symbols' },
        { num: '028', name: 'Random Number', href: 'random-number.html', keywords: 'rng dice roll integer min max lottery' },
        { num: '015', name: 'Name Picker', href: 'name-picker.html', keywords: 'wheel raffle winner random selection list' },
        { num: '016', name: 'Typing Test', href: 'typing-test.html', keywords: 'wpm speed accuracy keyboard practice' },
        { num: '002', name: 'IGCSE Calculator', href: 'igcse-calculator.html', keywords: 'grades cambridge exam score percentage' },
        { num: '039', name: 'Pomodoro Timer', href: 'pomodoro-timer.html', keywords: 'focus 25 minutes countdown alarm beep study' },
        { num: '040', name: 'Stopwatch', href: 'stopwatch.html', keywords: 'lap timer milliseconds track time' },
        { num: '047', name: 'UUID v4 Gen', href: 'uuid-generator.html', keywords: 'guid unique id v4 crypto random' },
        { num: '049', name: 'World Timezones', href: 'timezone-converter.html', keywords: 'utc gmt est pst ist clock meeting time' },
        { num: '064', name: 'Cornell & Meeting Notes', href: 'notes-builder.html', keywords: 'study cues summary agenda markdown print pdf' }
      ]
    }
  ];

  // Build flat searchable list for Command Palette
  var ALL_SEARCH_ITEMS = [];
  for (var ci = 0; ci < CATEGORIES.length; ci++) {
    var category = CATEGORIES[ci];
    for (var ti = 0; ti < category.tools.length; ti++) {
      var item = category.tools[ti];
      ALL_SEARCH_ITEMS.push({
        num: item.num,
        name: item.name,
        href: item.href,
        category: category.title,
        keywords: item.keywords || '',
        searchBlob: (item.num + ' ' + item.name + ' ' + category.title + ' ' + (item.keywords || '')).toLowerCase()
      });
    }
  }
  ALL_SEARCH_ITEMS.push(
    { num: 'CFG', name: 'Settings & Themes', href: 'settings.html', category: 'Workspace', keywords: 'green dark black light theme sidebar install pwa offline', searchBlob: 'cfg settings themes green dark black light sidebar install pwa offline' },
    { num: 'DOC', name: 'About Codathode', href: 'about.html', category: 'Workspace', keywords: 'info offline architecture zero telemetry', searchBlob: 'doc about codathode info offline architecture zero telemetry' },
    { num: 'SEC', name: 'Privacy Policy', href: 'privacy.html', category: 'Workspace', keywords: 'privacy local storage cookies tracking security', searchBlob: 'sec privacy policy local storage cookies tracking security' }
  );

  // PWA State
  var deferredInstallPrompt = null;
  var isInstalledApp =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
  var isIOSDevice = /iphone|ipad|ipod/i.test(window.navigator.userAgent || '');

  function notifyPWAState() {
    try {
      window.dispatchEvent(new CustomEvent('codathode:pwastatechange', {
        detail: {
          isInstallable: !!deferredInstallPrompt,
          isInstalled: !!isInstalledApp,
          isIOS: !!isIOSDevice
        }
      }));
    } catch (e) {}
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstallPrompt = e;
    notifyPWAState();
  });

  window.addEventListener('appinstalled', function () {
    isInstalledApp = true;
    deferredInstallPrompt = null;
    notifyPWAState();
  });

  function openIOSGuide() {
    var modal = document.getElementById('ct-ios-modal');
    if (modal) modal.classList.add('is-open');
  }

  function closeIOSGuide() {
    var modal = document.getElementById('ct-ios-modal');
    if (modal) modal.classList.remove('is-open');
  }

  function triggerInstall() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      return deferredInstallPrompt.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted') {
          isInstalledApp = true;
          deferredInstallPrompt = null;
          notifyPWAState();
          return true;
        }
        return false;
      });
    }
    if (isIOSDevice) {
      openIOSGuide();
    }
    return Promise.resolve(false);
  }

  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (VALID_THEMES.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return 'green';
  }

  function applyTheme(theme) {
    var next = VALID_THEMES.indexOf(theme) !== -1 ? theme : 'green';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', THEME_COLORS[next] || '#041E1D');
    }

    try {
      window.dispatchEvent(new CustomEvent('codathode:themechange', { detail: { theme: next } }));
    } catch (e) {}
    return next;
  }

  function createEl(tag, cls, html) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (html !== undefined) el.innerHTML = html;
    return el;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Global Command Palette state
  var cmdBackdrop = null;
  var cmdInput = null;
  var cmdList = null;
  var cmdMetaCount = null;
  var cmdFiltered = ALL_SEARCH_ITEMS.slice();
  var cmdSelectedIdx = 0;

  function renderCommandList() {
    if (!cmdList) return;
    if (cmdMetaCount) {
      cmdMetaCount.textContent = cmdFiltered.length === ALL_SEARCH_ITEMS.length
        ? '65 TOOLS · WORKSPACE'
        : cmdFiltered.length + (cmdFiltered.length === 1 ? ' MATCH' : ' MATCHES');
    }

    if (cmdFiltered.length === 0) {
      cmdList.innerHTML = '<div class="ct-cmd-empty">No matching utility found. Try keywords like &ldquo;JSON&rdquo;, &ldquo;password&rdquo;, &ldquo;PDF&rdquo;, or &ldquo;bezier&rdquo;.</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < cmdFiltered.length; i++) {
      var item = cmdFiltered[i];
      var selectedCls = i === cmdSelectedIdx ? ' is-selected' : '';
      html +=
        '<a href="' + item.href + '" class="ct-cmd-item' + selectedCls + '" data-cmd-idx="' + i + '">' +
          '<div class="ct-cmd-item-left">' +
            '<span class="ct-cmd-num">' + escapeHtml(item.num) + '</span>' +
            '<div class="ct-cmd-title-wrap">' +
              '<span class="ct-cmd-title">' + escapeHtml(item.name) + '</span>' +
              '<span class="ct-cmd-sub">' + escapeHtml(item.keywords) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="ct-cmd-item-right">' +
            '<span class="ct-cmd-cat">' + escapeHtml(item.category) + '</span>' +
            '<span class="ct-cmd-arrow">→</span>' +
          '</div>' +
        '</a>';
    }
    cmdList.innerHTML = html;

    var activeRow = cmdList.querySelector('.ct-cmd-item.is-selected');
    if (activeRow && activeRow.scrollIntoView) {
      activeRow.scrollIntoView({ block: 'nearest' });
    }
  }

  function filterCommandPalette(query) {
    var q = (query || '').trim().toLowerCase();
    if (!q) {
      cmdFiltered = ALL_SEARCH_ITEMS.slice();
    } else {
      var terms = q.split(/\s+/);
      var exactMatches = [];
      var otherMatches = [];
      for (var i = 0; i < ALL_SEARCH_ITEMS.length; i++) {
        var item = ALL_SEARCH_ITEMS[i];
        var ok = true;
        for (var t = 0; t < terms.length; t++) {
          if (item.searchBlob.indexOf(terms[t]) === -1) {
            ok = false;
            break;
          }
        }
        if (ok) {
          if (item.name.toLowerCase().indexOf(q) !== -1) {
            exactMatches.push(item);
          } else {
            otherMatches.push(item);
          }
        }
      }
      cmdFiltered = exactMatches.concat(otherMatches);
    }
    cmdSelectedIdx = 0;
    renderCommandList();
  }

  function openCommandPalette(initialQuery) {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.add('is-open');
    if (cmdInput) {
      if (typeof initialQuery === 'string') {
        cmdInput.value = initialQuery;
      }
      filterCommandPalette(cmdInput.value);
      setTimeout(function () {
        cmdInput.focus();
        cmdInput.select();
      }, 20);
    }
  }

  function closeCommandPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove('is-open');
  }

  var globalListenersBound = false;

  var CORE_NAV_LINKS = [
    { href: 'index.html', label: 'UTILITIES' },
    { href: 'about.html', label: 'ABOUT' },
    { href: 'privacy.html', label: 'PRIVACY' },
    { href: 'settings.html', label: 'SETTINGS' }
  ];

  // Ordered flat list of all 65 tools for Prev / Next navigation
  var ORDERED_TOOLS = [];
  for (var oi = 0; oi < CATEGORIES.length; oi++) {
    var oCat = CATEGORIES[oi];
    for (var oj = 0; oj < oCat.tools.length; oj++) {
      var oTool = oCat.tools[oj];
      ORDERED_TOOLS.push({
        num: oTool.num,
        name: oTool.name,
        href: oTool.href,
        categoryNum: oCat.num,
        categoryTitle: oCat.title
      });
    }
  }

  function getCurrentPage() {
    var path = window.location.pathname || '/';
    var seg = path.split('/').pop();
    if (!seg || seg === '') return 'index.html';
    return seg.toLowerCase();
  }

  function removeExistingShellElements() {
    var ids = [
      'ct-sidebar', 'ct-sidebar-backdrop', 'ct-mobile-toggle',
      'ct-topnav', 'ct-megamenu-backdrop', 'ct-megamenu',
      'ct-mobile-menu', 'ct-tool-subbar',
      'ct-cmd-backdrop', 'ct-ios-modal', 'ct-offline-banner'
    ];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }
  }

  function syncThemePills(theme) {
    var pills = document.querySelectorAll('.ct-theme-pill');
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.toggle('is-active', pills[i].getAttribute('data-ct-theme') === theme);
    }
  }

  function initShell() {
    applyTheme(getSavedTheme());
    document.documentElement.removeAttribute('data-sidebar');
    removeExistingShellElements();

    var currentPage = getCurrentPage();
    var activeTheme = getSavedTheme();
    var isMac = /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent || '');
    var shortcutLabel = isMac ? '⌘K' : 'CTRL+K';

    // Find active tool metadata if current page is one of the 65 tools
    var activeToolIdx = -1;
    for (var ti = 0; ti < ORDERED_TOOLS.length; ti++) {
      if (ORDERED_TOOLS[ti].href === currentPage) {
        activeToolIdx = ti;
        break;
      }
    }
    var activeTool = activeToolIdx !== -1 ? ORDERED_TOOLS[activeToolIdx] : null;
    var prevTool = activeToolIdx !== -1
      ? ORDERED_TOOLS[(activeToolIdx - 1 + ORDERED_TOOLS.length) % ORDERED_TOOLS.length]
      : null;
    var nextTool = activeToolIdx !== -1
      ? ORDERED_TOOLS[(activeToolIdx + 1) % ORDERED_TOOLS.length]
      : null;

    // ---------------------------------------------------------
    // 1. Upgrade <header> with Unified Top Navigation
    // ---------------------------------------------------------
    var header = document.querySelector('header');
    var preservedBadge = activeTool ? (activeTool.num + ' / 065') : '65 TOOLS';
    if (header) {
      var oldMeta = header.querySelector('.header-meta');
      if (oldMeta) {
        var spans = oldMeta.querySelectorAll('span');
        if (spans.length > 0) preservedBadge = spans[spans.length - 1].textContent.trim() || preservedBadge;
        oldMeta.parentNode.removeChild(oldMeta);
      }
      var oldNav = header.querySelector('.header-nav');
      if (oldNav) {
        var badgeSpan = oldNav.querySelector('.header-badge');
        if (badgeSpan) preservedBadge = badgeSpan.textContent.trim() || preservedBadge;
        oldNav.parentNode.removeChild(oldNav);
      }

      var topNav = createEl('nav', 'ct-topnav');
      topNav.id = 'ct-topnav';
      topNav.setAttribute('aria-label', 'Primary navigation');

      var linksWrap = createEl('div', 'ct-topnav-links');
      var utilActive = currentPage === 'index.html' ? ' is-active' : '';
      var aboutActive = currentPage === 'about.html' ? ' is-active' : '';
      var privActive = currentPage === 'privacy.html' ? ' is-active' : '';
      var setActive = currentPage === 'settings.html' ? ' is-active' : '';
      var toolsActive = activeTool ? ' is-active' : '';

      linksWrap.innerHTML =
        '<a href="index.html" class="ct-nav-link' + utilActive + '">UTILITIES</a>' +
        '<button type="button" id="ct-tools-btn" class="ct-nav-link' + toolsActive + '" aria-expanded="false" aria-controls="ct-megamenu">' +
          '<span>TOOLS</span>' +
          '<svg class="ct-nav-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
        '</button>' +
        '<a href="about.html" class="ct-nav-link' + aboutActive + '">ABOUT</a>' +
        '<a href="privacy.html" class="ct-nav-link' + privActive + '">PRIVACY</a>' +
        '<a href="settings.html" class="ct-nav-link' + setActive + '">SETTINGS</a>';

      topNav.appendChild(linksWrap);

      var searchBtn = createEl('button', 'ct-nav-btn');
      searchBtn.id = 'ct-nav-search';
      searchBtn.type = 'button';
      searchBtn.title = 'Quick Tool Search (' + shortcutLabel + ')';
      searchBtn.innerHTML = '<span>SEARCH</span><span class="ct-nav-kbd">' + shortcutLabel + '</span>';
      topNav.appendChild(searchBtn);

      var pwaBtn = createEl('button', 'ct-nav-btn ct-nav-pwa-btn');
      pwaBtn.id = 'ct-nav-pwa';
      pwaBtn.type = 'button';
      pwaBtn.innerHTML = '<span id="ct-nav-pwa-label">INSTALL</span>';
      topNav.appendChild(pwaBtn);

      var badgeEl = createEl('span', 'ct-nav-badge', escapeHtml(preservedBadge));
      topNav.appendChild(badgeEl);

      var mobActions = createEl('div', 'ct-mobile-actions');
      mobActions.innerHTML =
        '<button type="button" id="ct-mob-search-btn" class="ct-mobile-btn" aria-label="Search tools">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
          '<span>SEARCH</span>' +
        '</button>' +
        '<button type="button" id="ct-mob-menu-btn" class="ct-mobile-btn" aria-expanded="false" aria-controls="ct-mobile-menu">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>' +
          '<span id="ct-mob-menu-label">MENU</span>' +
        '</button>';
      topNav.appendChild(mobActions);

      header.appendChild(topNav);
    }

    // ---------------------------------------------------------
    // 2. Tool Page Breadcrumb & Prev / Next Stepper Bar
    // ---------------------------------------------------------
    if (activeTool && header && header.parentNode) {
      var subbar = createEl('div', 'ct-tool-subbar');
      subbar.id = 'ct-tool-subbar';
      subbar.innerHTML =
        '<div class="ct-tool-crumb">' +
          '<a href="index.html">ALL UTILITIES</a>' +
          '<span class="sep">/</span>' +
          '<span>' + escapeHtml(activeTool.categoryNum + ' · ' + activeTool.categoryTitle) + '</span>' +
          '<span class="sep">/</span>' +
          '<span class="curr">TOOL ' + escapeHtml(activeTool.num + ' · ' + activeTool.name) + '</span>' +
        '</div>' +
        '<div class="ct-tool-stepper">' +
          '<a href="' + prevTool.href + '" class="ct-step-link" title="Previous: ' + escapeHtml(prevTool.name) + '"><span>←</span><span class="ct-step-name">' + escapeHtml(prevTool.name) + '</span></a>' +
          '<button type="button" id="ct-subbar-all-btn" class="ct-step-link">ALL 65 TOOLS ▾</button>' +
          '<a href="' + nextTool.href + '" class="ct-step-link" title="Next: ' + escapeHtml(nextTool.name) + '"><span class="ct-step-name">' + escapeHtml(nextTool.name) + '</span><span>→</span></a>' +
        '</div>';
      header.parentNode.insertBefore(subbar, header.nextSibling);
    }

    // ---------------------------------------------------------
    // 3. All 65 Tools Mega-Menu Panel
    // ---------------------------------------------------------
    var megaBackdrop = createEl('div', 'ct-megamenu-backdrop');
    megaBackdrop.id = 'ct-megamenu-backdrop';

    var mega = createEl('div', 'ct-megamenu');
    mega.id = 'ct-megamenu';
    mega.setAttribute('role', 'region');
    mega.setAttribute('aria-label', 'All 65 tools directory');

    var megaHead = createEl('div', 'ct-mega-head');
    megaHead.innerHTML =
      '<div class="ct-mega-search-box">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
        '<input type="text" id="ct-mega-filter" class="ct-mega-input" placeholder="Filter all 65 tools by name or keyword..." autocomplete="off" spellcheck="false" />' +
      '</div>' +
      '<div class="ct-mega-controls">' +
        '<div class="ct-theme-pills" role="group" aria-label="Theme switcher">' +
          '<button type="button" class="ct-theme-pill' + (activeTheme === 'green' ? ' is-active' : '') + '" data-ct-theme="green"><span class="ct-swatch-dot" style="background:#165448;"></span>Green</button>' +
          '<button type="button" class="ct-theme-pill' + (activeTheme === 'dark' ? ' is-active' : '') + '" data-ct-theme="dark"><span class="ct-swatch-dot" style="background:#050505;"></span>Dark</button>' +
          '<button type="button" class="ct-theme-pill' + (activeTheme === 'light' ? ' is-active' : '') + '" data-ct-theme="light"><span class="ct-swatch-dot" style="background:#F3F6F4;"></span>Light</button>' +
        '</div>' +
        '<a href="index.html" class="ct-nav-link">DIRECTORY →</a>' +
      '</div>';
    mega.appendChild(megaHead);

    var megaBody = createEl('div', 'ct-mega-body');
    var megaGrid = createEl('div', 'ct-mega-grid');
    for (var ci = 0; ci < CATEGORIES.length; ci++) {
      var cat = CATEGORIES[ci];
      var catSec = createEl('div', 'ct-mega-cat');
      var listHtml = '';
      for (var tj = 0; tj < cat.tools.length; tj++) {
        var tool = cat.tools[tj];
        var isCurr = tool.href === currentPage ? ' is-active' : '';
        var term = escapeHtml((tool.num + ' ' + tool.name + ' ' + cat.title + ' ' + (tool.keywords || '')).toLowerCase());
        listHtml +=
          '<a href="' + tool.href + '" class="ct-mega-item' + isCurr + '" data-mega-term="' + term + '">' +
            '<span>' + escapeHtml(tool.name) + '</span>' +
            '<span class="ct-mega-item-num">' + escapeHtml(tool.num) + '</span>' +
          '</a>';
      }
      catSec.innerHTML =
        '<div class="ct-mega-cat-head">' +
          '<span><span class="ct-mega-cat-num">' + escapeHtml(cat.num) + ' /</span>' + escapeHtml(cat.title) + '</span>' +
          '<span class="ct-mega-cat-count">' + cat.tools.length + '</span>' +
        '</div>' +
        '<div class="ct-mega-list">' + listHtml + '</div>';
      megaGrid.appendChild(catSec);
    }
    var megaEmpty = createEl('div', 'ct-mega-empty', 'No tools matched your filter. Try pressing Ctrl+K for full command search.');
    megaBody.appendChild(megaGrid);
    megaBody.appendChild(megaEmpty);
    mega.appendChild(megaBody);

    document.body.appendChild(megaBackdrop);
    document.body.appendChild(mega);

    // ---------------------------------------------------------
    // 4. Mobile Dropdown Menu Sheet
    // ---------------------------------------------------------
    var mobileMenu = createEl('div', 'ct-mobile-menu');
    mobileMenu.id = 'ct-mobile-menu';
    mobileMenu.setAttribute('aria-label', 'Mobile navigation');

    var mobCoreHtml = '<div class="ct-mob-links">';
    for (var mi = 0; mi < CORE_NAV_LINKS.length; mi++) {
      var ml = CORE_NAV_LINKS[mi];
      mobCoreHtml += '<a href="' + ml.href + '" class="ct-mob-link' + (currentPage === ml.href ? ' is-active' : '') + '"><span>' + ml.label + '</span><span>→</span></a>';
    }
    mobCoreHtml += '</div>';

    var mobThemeHtml =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
        '<span style="font-size:0.68rem;font-weight:700;letter-spacing:0.12em;color:var(--ct-muted);text-transform:uppercase;">THEME</span>' +
        '<div class="ct-theme-pills">' +
          '<button type="button" class="ct-theme-pill' + (activeTheme === 'green' ? ' is-active' : '') + '" data-ct-theme="green"><span class="ct-swatch-dot" style="background:#165448;"></span>Green</button>' +
          '<button type="button" class="ct-theme-pill' + (activeTheme === 'dark' ? ' is-active' : '') + '" data-ct-theme="dark"><span class="ct-swatch-dot" style="background:#050505;"></span>Dark</button>' +
          '<button type="button" class="ct-theme-pill' + (activeTheme === 'light' ? ' is-active' : '') + '" data-ct-theme="light"><span class="ct-swatch-dot" style="background:#F3F6F4;"></span>Light</button>' +
        '</div>' +
      '</div>';

    var mobCatsHtml = '<div class="ct-mob-cats">';
    for (var mc = 0; mc < CATEGORIES.length; mc++) {
      var mcat = CATEGORIES[mc];
      var hasCurr = false;
      var mToolsHtml = '';
      for (var mt = 0; mt < mcat.tools.length; mt++) {
        var mtool = mcat.tools[mt];
        if (mtool.href === currentPage) hasCurr = true;
        mToolsHtml +=
          '<a href="' + mtool.href + '" class="ct-mob-tool-link' + (mtool.href === currentPage ? ' is-active' : '') + '">' +
            '<span>' + escapeHtml(mtool.name) + '</span>' +
            '<span class="ct-mega-item-num">' + escapeHtml(mtool.num) + '</span>' +
          '</a>';
      }
      mobCatsHtml +=
        '<div class="ct-mob-cat' + (hasCurr || mc === 0 ? ' is-open' : '') + '">' +
          '<button type="button" class="ct-mob-cat-btn"><span>' + escapeHtml(mcat.num + ' · ' + mcat.title) + '</span><span>' + mcat.tools.length + ' ▾</span></button>' +
          '<div class="ct-mob-cat-list">' + mToolsHtml + '</div>' +
        '</div>';
    }
    mobCatsHtml += '</div>';

    mobileMenu.innerHTML = mobCoreHtml + mobThemeHtml + mobCatsHtml;
    document.body.appendChild(mobileMenu);

    // ---------------------------------------------------------
    // 5. Global Command Palette, iOS Modal & Offline Banner
    // ---------------------------------------------------------
    cmdBackdrop = createEl('div', 'ct-cmd-backdrop');
    cmdBackdrop.id = 'ct-cmd-backdrop';
    cmdBackdrop.setAttribute('role', 'dialog');
    cmdBackdrop.setAttribute('aria-modal', 'true');
    cmdBackdrop.setAttribute('aria-label', 'Quick tool launcher');
    cmdBackdrop.innerHTML =
      '<div class="ct-cmd-dialog">' +
        '<div class="ct-cmd-head">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
          '<input type="search" id="ct-cmd-input" class="ct-cmd-input" placeholder="Jump to any tool or keyword (e.g. JSON, password, bezier, PDF)..." autocomplete="off" spellcheck="false" />' +
          '<button type="button" id="ct-cmd-esc" class="ct-cmd-esc">ESC</button>' +
        '</div>' +
        '<div class="ct-cmd-meta">' +
          '<span>INSTANT COMMAND PALETTE</span>' +
          '<span id="ct-cmd-count">65 TOOLS · WORKSPACE</span>' +
        '</div>' +
        '<div class="ct-cmd-list" id="ct-cmd-list"></div>' +
        '<div class="ct-cmd-foot">' +
          '<div class="ct-cmd-hints">' +
            '<span>↑↓ NAVIGATE</span>' +
            '<span>↵ LAUNCH</span>' +
            '<span>ESC CLOSE</span>' +
          '</div>' +
          '<span>SHORTCUT: ' + shortcutLabel + '</span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(cmdBackdrop);

    cmdInput = document.getElementById('ct-cmd-input');
    cmdList = document.getElementById('ct-cmd-list');
    cmdMetaCount = document.getElementById('ct-cmd-count');
    var cmdEscBtn = document.getElementById('ct-cmd-esc');

    var iosModal = createEl('div', 'ct-ios-modal');
    iosModal.id = 'ct-ios-modal';
    iosModal.setAttribute('role', 'dialog');
    iosModal.setAttribute('aria-modal', 'true');
    iosModal.innerHTML =
      '<div class="ct-ios-card">' +
        '<span class="ct-ios-kicker">OFFLINE APP · iOS SAFARI</span>' +
        '<h3 class="ct-ios-title">Install Codathode on iPhone / iPad</h3>' +
        '<div class="ct-ios-steps">' +
          '<span>1. Tap the <strong>Share</strong> icon in Safari&rsquo;s toolbar.</span>' +
          '<span>2. Scroll down and choose <strong>Add to Home Screen</strong>.</span>' +
          '<span>3. Tap <strong>Add</strong> to launch all 65 tools 100% offline.</span>' +
        '</div>' +
        '<button type="button" class="ct-ios-close" id="ct-ios-close">GOT IT</button>' +
      '</div>';
    document.body.appendChild(iosModal);

    var offlineBanner = createEl('div', 'ct-offline-banner');
    offlineBanner.id = 'ct-offline-banner';
    offlineBanner.innerHTML = '<span class="ct-offline-dot" aria-hidden="true"></span><span>OFFLINE MODE · RUNNING FROM CACHE</span>';
    document.body.appendChild(offlineBanner);

    function syncOnlineStatus() {
      offlineBanner.classList.toggle('is-visible', navigator.onLine === false);
    }
    window.addEventListener('online', syncOnlineStatus);
    window.addEventListener('offline', syncOnlineStatus);
    syncOnlineStatus();

    // Sync header-bottom offset for Mega-Menu & Mobile Menu
    function syncHeaderOffset() {
      if (!header) return;
      var rect = header.getBoundingClientRect();
      var topPx = Math.max(0, Math.round(rect.bottom)) + 'px';
      mega.style.top = topPx;
      mega.style.maxHeight = 'calc(100vh - ' + topPx + ')';
      mobileMenu.style.top = topPx;
    }

    var toolsBtn = document.getElementById('ct-tools-btn');
    var subbarAllBtn = document.getElementById('ct-subbar-all-btn');
    var megaFilterInput = document.getElementById('ct-mega-filter');
    var mobMenuBtn = document.getElementById('ct-mob-menu-btn');
    var mobMenuLabel = document.getElementById('ct-mob-menu-label');

    function closeMegaMenu() {
      mega.classList.remove('is-open');
      megaBackdrop.classList.remove('is-open');
      if (toolsBtn) toolsBtn.setAttribute('aria-expanded', 'false');
    }

    function openMegaMenu() {
      closeMobileMenu();
      syncHeaderOffset();
      mega.classList.add('is-open');
      megaBackdrop.classList.add('is-open');
      if (toolsBtn) toolsBtn.setAttribute('aria-expanded', 'true');
      if (megaFilterInput) {
        setTimeout(function () { megaFilterInput.focus(); }, 20);
      }
    }

    function toggleMegaMenu() {
      if (mega.classList.contains('is-open')) closeMegaMenu();
      else openMegaMenu();
    }

    function closeMobileMenu() {
      mobileMenu.classList.remove('is-open');
      if (mobMenuBtn) mobMenuBtn.setAttribute('aria-expanded', 'false');
      if (mobMenuLabel) mobMenuLabel.textContent = 'MENU';
    }

    function toggleMobileMenu() {
      closeMegaMenu();
      syncHeaderOffset();
      var open = mobileMenu.classList.toggle('is-open');
      if (mobMenuBtn) mobMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (mobMenuLabel) mobMenuLabel.textContent = open ? 'CLOSE' : 'MENU';
    }

    if (toolsBtn) toolsBtn.addEventListener('click', toggleMegaMenu);
    if (subbarAllBtn) subbarAllBtn.addEventListener('click', openMegaMenu);
    megaBackdrop.addEventListener('click', closeMegaMenu);
    if (mobMenuBtn) mobMenuBtn.addEventListener('click', toggleMobileMenu);

    var navSearchBtn = document.getElementById('ct-nav-search');
    var mobSearchBtn = document.getElementById('ct-mob-search-btn');
    if (navSearchBtn) navSearchBtn.addEventListener('click', function () { closeMegaMenu(); openCommandPalette(''); });
    if (mobSearchBtn) mobSearchBtn.addEventListener('click', function () { closeMobileMenu(); openCommandPalette(''); });

    // Mega-Menu live filter
    if (megaFilterInput) {
      megaFilterInput.addEventListener('input', function () {
        var q = megaFilterInput.value.trim().toLowerCase();
        var catBoxes = megaGrid.querySelectorAll('.ct-mega-cat');
        var totalHits = 0;
        for (var i = 0; i < catBoxes.length; i++) {
          var items = catBoxes[i].querySelectorAll('.ct-mega-item');
          var catHits = 0;
          for (var j = 0; j < items.length; j++) {
            var hay = items[j].getAttribute('data-mega-term') || '';
            var match = !q || hay.indexOf(q) !== -1;
            items[j].style.display = match ? 'flex' : 'none';
            if (match) catHits++;
          }
          catBoxes[i].style.display = catHits > 0 ? 'flex' : 'none';
          totalHits += catHits;
        }
        megaEmpty.style.display = totalHits === 0 ? 'block' : 'none';
      });
    }

    // Mobile category accordions
    var mobCatBtns = mobileMenu.querySelectorAll('.ct-mob-cat-btn');
    for (var mb = 0; mb < mobCatBtns.length; mb++) {
      mobCatBtns[mb].addEventListener('click', function () {
        if (this.parentNode) this.parentNode.classList.toggle('is-open');
      });
    }

    // Quick theme pills inside Mega-Menu and Mobile Menu
    var allThemePills = document.querySelectorAll('.ct-theme-pill');
    for (var tp = 0; tp < allThemePills.length; tp++) {
      allThemePills[tp].addEventListener('click', function () {
        var next = applyTheme(this.getAttribute('data-ct-theme'));
        syncThemePills(next);
      });
    }

    // PWA Install button in top bar
    var navPwaBtn = document.getElementById('ct-nav-pwa');
    var navPwaLabel = document.getElementById('ct-nav-pwa-label');
    function syncHeaderPWA() {
      if (!navPwaBtn) return;
      if (isInstalledApp) {
        navPwaBtn.classList.remove('is-visible');
      } else if (deferredInstallPrompt) {
        navPwaBtn.classList.add('is-visible');
        if (navPwaLabel) navPwaLabel.textContent = 'INSTALL';
      } else if (isIOSDevice) {
        navPwaBtn.classList.add('is-visible');
        if (navPwaLabel) navPwaLabel.textContent = 'INSTALL';
      } else {
        navPwaBtn.classList.remove('is-visible');
      }
    }
    if (navPwaBtn) navPwaBtn.addEventListener('click', triggerInstall);
    window.addEventListener('codathode:pwastatechange', syncHeaderPWA);

    var iosCloseBtn = document.getElementById('ct-ios-close');
    if (iosCloseBtn) iosCloseBtn.addEventListener('click', closeIOSGuide);
    iosModal.addEventListener('click', function (e) {
      if (e.target === iosModal) closeIOSGuide();
    });

    if (cmdEscBtn) cmdEscBtn.addEventListener('click', closeCommandPalette);
    cmdBackdrop.addEventListener('click', function (e) {
      if (e.target === cmdBackdrop) closeCommandPalette();
    });

    if (cmdInput) {
      cmdInput.addEventListener('input', function () {
        filterCommandPalette(cmdInput.value);
      });
      cmdInput.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (cmdFiltered.length > 0) {
            cmdSelectedIdx = (cmdSelectedIdx + 1) % cmdFiltered.length;
            renderCommandList();
          }
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (cmdFiltered.length > 0) {
            cmdSelectedIdx = (cmdSelectedIdx - 1 + cmdFiltered.length) % cmdFiltered.length;
            renderCommandList();
          }
        } else if (e.key === 'Enter') {
          if (cmdFiltered.length > 0 && cmdFiltered[cmdSelectedIdx]) {
            e.preventDefault();
            window.location.href = cmdFiltered[cmdSelectedIdx].href;
          }
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closeCommandPalette();
        }
      });
    }

    if (cmdList) {
      cmdList.addEventListener('mousemove', function (e) {
        var row = e.target && e.target.closest ? e.target.closest('.ct-cmd-item') : null;
        if (!row) return;
        var idx = parseInt(row.getAttribute('data-cmd-idx'), 10);
        if (!isNaN(idx) && idx !== cmdSelectedIdx) {
          var prev = cmdList.querySelector('.ct-cmd-item.is-selected');
          if (prev) prev.classList.remove('is-selected');
          cmdSelectedIdx = idx;
          row.classList.add('is-selected');
        }
      });
    }

    if (!globalListenersBound) {
      globalListenersBound = true;
      document.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'k') {
          e.preventDefault();
          closeMegaMenu();
          closeMobileMenu();
          if (cmdBackdrop && cmdBackdrop.classList.contains('is-open')) {
            closeCommandPalette();
          } else {
            openCommandPalette('');
          }
        } else if (e.key === 'Escape') {
          var iosEl = document.getElementById('ct-ios-modal');
          if (cmdBackdrop && cmdBackdrop.classList.contains('is-open')) {
            closeCommandPalette();
          } else if (mega.classList.contains('is-open')) {
            closeMegaMenu();
          } else if (mobileMenu.classList.contains('is-open')) {
            closeMobileMenu();
          } else if (iosEl && iosEl.classList.contains('is-open')) {
            closeIOSGuide();
          }
        }
      });

      window.addEventListener('resize', syncHeaderOffset);
      window.addEventListener('storage', function (e) {
        if (e.key === THEME_KEY) {
          var nextT = getSavedTheme();
          applyTheme(nextT);
          syncThemePills(nextT);
        }
      });
    }

    notifyPWAState();
    syncHeaderPWA();
  }

  window.CodathodeShell = {
    getTheme: getSavedTheme,
    setTheme: function (t) {
      var next = applyTheme(t);
      syncThemePills(next);
      return next;
    },
    openCommandPalette: openCommandPalette,
    closeCommandPalette: closeCommandPalette,
    categories: CATEGORIES,
    searchItems: ALL_SEARCH_ITEMS,
    pwa: {
      isInstallable: function () { return !!deferredInstallPrompt; },
      isInstalled: function () { return !!isInstalledApp; },
      isIOS: function () { return !!isIOSDevice; },
      install: triggerInstall,
      openIOSGuide: openIOSGuide
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShell);
  } else {
    initShell();
  }
})();
