/* CODATHODE SHARED SHELL — THEMES, NAVIGATION, PINS, CHAINING, DRAFTS, SHORTCUTS & PWA */
(function () {
  var THEME_KEY = 'codathode_theme';
  var DENSITY_KEY = 'codathode_density';
  var SKIP_SPLASH_KEY = 'codathode_skip_splash';
  var AUTOSAVE_KEY = 'codathode_autosave';
  var PINS_KEY = 'codathode_pins';
  var RECENT_KEY = 'codathode_recent';
  var CHAIN_KEY = 'codathode_chain_payload';
  var DRAFT_PREFIX = 'codathode_draft:';
  var SIDEBAR_KEY = 'codathode_sidebar';
  var VISITOR_COUNT_KEY = 'codathode_visitor_count';
  var OFFLINE_CACHE_NAME = 'codathode-offline-pages-v1';

  var VALID_THEMES = ['green', 'dark', 'light', 'amber', 'contrast'];
  var THEME_COLORS = {
    green: '#041E1D',
    dark: '#050505',
    light: '#F3F6F4',
    amber: '#120D05',
    contrast: '#000000'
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
        { num: '055', name: 'Confusable Words', href: 'confusable-words.html', keywords: 'homophones spelling grammar their there affect effect' },
        { num: '073', name: 'Local Scratchpad', href: 'scratchpad.html', keywords: 'notes snippets multi tab localstorage vault editor' }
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
        { num: '048', name: 'Tip & Split Calc', href: 'tip-calculator.html', keywords: 'bill split restaurant gratuity people per person' },
        { num: '069', name: 'Programmer Calc', href: 'programmer-calc.html', keywords: 'hex binary octal decimal bitwise and or xor bit toggle' }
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
        { num: '065', name: 'XML Sitemap Gen', href: 'xml-sitemap.html', keywords: 'xml sitemap auto crawl spider seo urlset lastmod changefreq priority indexeddb browser storage' },
        { num: '067', name: 'Cron Builder', href: 'cron-builder.html', keywords: 'cron schedule expression explainer next run crontab' },
        { num: '068', name: 'YAML ↔ JSON ↔ TOML', href: 'yaml-json-toml.html', keywords: 'yaml json toml config converter parser serializer' },
        { num: '070', name: 'SQL Formatter', href: 'sql-formatter.html', keywords: 'sql query beautifier minify select join cte format' }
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
        { num: '060', name: 'SVG Wave / Blob', href: 'svg-wave-blob.html', keywords: 'vector shape path section divider organic svg' },
        { num: '071', name: 'SVG Optimizer', href: 'svg-optimizer.html', keywords: 'svg minify clean metadata jsx react vector preview' }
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
        { num: '063', name: 'Canvas Image Studio', href: 'canvas-image-studio.html', keywords: 'meme caption privacy pixelate censor pixel art png' },
        { num: '066', name: 'EXIF Stripper', href: 'exif-stripper.html', keywords: 'exif metadata gps privacy scrub clean photo jpeg png' }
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
        { num: '064', name: 'Cornell & Meeting Notes', href: 'notes-builder.html', keywords: 'study cues summary agenda markdown print pdf' },
        { num: '072', name: 'Ambient Noise Synth', href: 'ambient-synth.html', keywords: 'brown pink white noise rain ocean focus web audio' }
      ]
    }
  ];

  // Ordered flat list of all 73 tools + lookup map
  var ORDERED_TOOLS = [];
  var TOOL_MAP = {};
  var ALL_SEARCH_ITEMS = [];
  for (var ci = 0; ci < CATEGORIES.length; ci++) {
    var category = CATEGORIES[ci];
    for (var ti = 0; ti < category.tools.length; ti++) {
      var item = category.tools[ti];
      var flatObj = {
        num: item.num,
        name: item.name,
        href: item.href,
        categoryNum: category.num,
        category: category.title,
        categoryTitle: category.title,
        keywords: item.keywords || '',
        searchBlob: (item.num + ' ' + item.name + ' ' + category.title + ' ' + (item.keywords || '')).toLowerCase()
      };
      ORDERED_TOOLS.push(flatObj);
      TOOL_MAP[item.href] = flatObj;
      ALL_SEARCH_ITEMS.push(flatObj);
    }
  }
  ALL_SEARCH_ITEMS.push(
    { num: 'CFG', name: 'Settings & Themes', href: 'settings.html', category: 'Workspace', keywords: 'green dark black light amber contrast theme backup offline pwa', searchBlob: 'cfg settings themes green dark black light amber contrast backup offline pwa' },
    { num: 'MSG', name: 'Contact Vestaco', href: 'contact.html', category: 'Workspace', keywords: 'contact email message support feedback vestaco gmail', searchBlob: 'msg contact vestaco email message support feedback vestacoenterprise@gmail.com' },
    { num: 'DOC', name: 'About Codathode', href: 'about.html', category: 'Workspace', keywords: 'info offline architecture zero telemetry', searchBlob: 'doc about codathode info offline architecture zero telemetry' },
    { num: 'SEC', name: 'Privacy Policy', href: 'privacy.html', category: 'Workspace', keywords: 'privacy local storage cookies tracking security', searchBlob: 'sec privacy policy local storage cookies tracking security' }
  );

  // Curated Chain Destinations
  var CHAIN_TARGETS = [
    { href: 'scratchpad.html', name: 'Local Scratchpad', tag: 'NOTES' },
    { href: 'json-formatter.html', name: 'JSON Formatter', tag: 'CODE' },
    { href: 'yaml-json-toml.html', name: 'YAML ↔ JSON ↔ TOML', tag: 'CODE' },
    { href: 'sql-formatter.html', name: 'SQL Formatter', tag: 'CODE' },
    { href: 'base64.html', name: 'Base64 Codec', tag: 'ENCODE' },
    { href: 'url-encoder.html', name: 'URL Encoder', tag: 'ENCODE' },
    { href: 'hash-generator.html', name: 'Hash Generator', tag: 'CRYPTO' },
    { href: 'qr-generator.html', name: 'QR Generator', tag: 'QR' },
    { href: 'markdown-previewer.html', name: 'Markdown Preview', tag: 'MD' },
    { href: 'svg-optimizer.html', name: 'SVG Optimizer', tag: 'SVG' },
    { href: 'word-counter.html', name: 'Word Counter', tag: 'TEXT' },
    { href: 'case-converter.html', name: 'Case Converter', tag: 'TEXT' },
    { href: 'text-to-pdf.html', name: 'Text to PDF', tag: 'PDF' },
    { href: 'text-to-speech.html', name: 'Text to Speech', tag: 'AUDIO' },
    { href: 'base64-to-image.html', name: 'Base64 to Image', tag: 'IMAGE' }
  ];

  // Contextual Samples for existing tools lacking built-in Sample buttons
  var TOOL_SAMPLES = {
    'case-converter.html': 'codathode offline browser utilities: Pure_HTML_CSS_and_Vanilla_JS',
    'word-counter.html': 'Codathode runs completely inside your browser memory.\n\nNo network requests, no telemetry beacons, and zero account prompts. Every keystroke stays strictly on your machine for instantaneous analysis.',
    'base64.html': 'Codathode — Zero Telemetry Client-Side Utilities (UTF-8 ✓)',
    'text-to-binary.html': 'Codathode 2026',
    'html-entity.html': '<div class="notice">5 < 10 & "Codathode" > \'All\'</div>',
    'url-encoder.html': 'https://unbreakablebroken.github.io/Codathode/?search=json formatter&theme=green',
    'hash-generator.html': 'hello-codathode-offline-hash-check',
    'css-minifier.html': '/* Card layout */\n.card {\n  background-color: #0C2D24;\n  border: 1px solid rgba(216, 242, 222, 0.13);\n  padding: 24px 32px;\n}',
    'regex-tester.html': { first: '\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Z|a-z]{2,}\\b', second: 'Contact dev@codathode.local or support@example.org for offline notes.' },
    'diff-checker.html': { first: 'const theme = "green";\nconst offline = true;\nconst tools = 65;', second: 'const theme = "amber";\nconst offline = true;\nconst tools = 73;\nconst focusMode = true;' },
    'csv-json.html': 'id,name,category,offline\n009,JSON Formatter,Developer,true\n066,EXIF Stripper,Media,true\n073,Local Scratchpad,Text,true',
    'markdown-previewer.html': '# Codathode Notes\n\n- **100% Client-Side** execution\n- Zero external trackers\n\n```js\nconsole.log("Offline Ready");\n```',
    'jwt-decoder.html': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIwMDczIiwibmFtZSI6IkNvZGF0aG9kZSIsIm9mZmxpbmUiOnRydWUsImlhdCI6MTc5NTk1MDAwMH0.signature-placeholder',
    'reading-level.html': 'Software tools should be fast, dependable, and respectful of user privacy. When computation stays inside the browser tab, latency drops to zero and personal files remain on your device.',
    'extractive-summarizer.html': 'Client-side web applications execute directly inside the user browser without uploading personal files to remote cloud servers. This architecture eliminates network latency and removes privacy risks tied to third-party data retention. By combining standard HTML5, modern CSS variables, and Web APIs such as Canvas and Web Crypto, developers can ship rich utilities that continue working completely offline after installation.',
    'anagram-solver.html': 'silent',
    'script-formatter.html': 'INT. STUDY ROOM - NIGHT\nALEX: Did the build pass without any backend?\nMAYA: Every single tool runs right inside browser memory.',
    'confusable-words.html': 'Their team checked whether there new design would affect the final effect, then accepted every compliment except one.',
    'reverse-text.html': 'The simpler the better — Codathode',
    'remove-duplicates.html': 'alpha\nbeta\nalpha\ngamma\nbeta\ndelta',
    'text-to-speech.html': 'Welcome to Codathode. All utilities run locally in your browser with zero telemetry.',
    'text-to-pdf.html': 'CODATHODE LOCAL DOCUMENT\n\nPrepared 100% offline in browser memory.\n\n1. Zero server uploads\n2. Instant print or PDF save',
    'qr-generator.html': 'https://unbreakablebroken.github.io/Codathode/'
  };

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
    if (isIOSDevice) openIOSGuide();
    return Promise.resolve(false);
  }

  // Preferences Helpers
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
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', THEME_COLORS[next] || '#041E1D');
    try {
      window.dispatchEvent(new CustomEvent('codathode:themechange', { detail: { theme: next } }));
    } catch (e) {}
    return next;
  }

  function getDensity() {
    try {
      return localStorage.getItem(DENSITY_KEY) === 'compact' ? 'compact' : 'comfortable';
    } catch (e) { return 'comfortable'; }
  }

  function applyDensity(density) {
    var next = density === 'compact' ? 'compact' : 'comfortable';
    if (next === 'compact') document.documentElement.setAttribute('data-density', 'compact');
    else document.documentElement.removeAttribute('data-density');
    try { localStorage.setItem(DENSITY_KEY, next); } catch (e) {}
    return next;
  }

  function getSidebarState() {
    try {
      return localStorage.getItem(SIDEBAR_KEY) === 'collapsed' ? 'collapsed' : 'open';
    } catch (e) { return 'open'; }
  }

  function isMobileSidebarViewport() {
    return window.innerWidth < 1024;
  }

  function syncSidebarRailClass() {
    var sb = document.getElementById('ct-sidebar');
    if (!sb) return;
    var isRail = isMobileSidebarViewport()
      ? !document.documentElement.classList.contains('ct-sidebar-mobile-open')
      : (getSidebarState() === 'collapsed');
    sb.classList.toggle('is-rail', isRail);
    var closeBtn = document.getElementById('ct-sidebar-close');
    if (closeBtn) {
      var lbl = isRail ? 'Expand sidebar (Alt+B)' : 'Collapse sidebar (Alt+B)';
      closeBtn.title = lbl;
      closeBtn.setAttribute('aria-label', lbl);
      closeBtn.setAttribute('aria-expanded', isRail ? 'false' : 'true');
    }
  }

  function applySidebarState(state) {
    var next = state === 'collapsed' ? 'collapsed' : 'open';
    document.documentElement.setAttribute('data-sidebar', next);
    try { localStorage.setItem(SIDEBAR_KEY, next); } catch (e) {}
    syncSidebarRailClass();
    return next;
  }

  function openMobileSidebar() {
    document.documentElement.classList.add('ct-sidebar-mobile-open');
    syncSidebarRailClass();
  }

  function closeMobileSidebar() {
    document.documentElement.classList.remove('ct-sidebar-mobile-open');
    syncSidebarRailClass();
  }

  function toggleSidebar(forceState) {
    if (isMobileSidebarViewport()) {
      var nextMob = typeof forceState === 'boolean'
        ? forceState
        : !document.documentElement.classList.contains('ct-sidebar-mobile-open');
      if (nextMob) openMobileSidebar();
      else closeMobileSidebar();
      return nextMob ? 'open' : 'collapsed';
    }
    var curr = getSidebarState();
    var next = typeof forceState === 'string'
      ? (forceState === 'collapsed' ? 'collapsed' : 'open')
      : (curr === 'open' ? 'collapsed' : 'open');
    return applySidebarState(next);
  }

  function getSkipSplash() {
    try {
      var v = localStorage.getItem(SKIP_SPLASH_KEY);
      return (v === 'on' || v === 'session') ? v : 'off';
    } catch (e) { return 'off'; }
  }

  function setSkipSplash(mode) {
    var next = (mode === 'on' || mode === 'session') ? mode : 'off';
    try { localStorage.setItem(SKIP_SPLASH_KEY, next); } catch (e) {}
    return next;
  }

  function getAutosave() {
    try { return localStorage.getItem(AUTOSAVE_KEY) === 'on' ? 'on' : 'off'; } catch (e) { return 'off'; }
  }

  function setAutosave(val) {
    var next = val === 'on' ? 'on' : 'off';
    try { localStorage.setItem(AUTOSAVE_KEY, next); } catch (e) {}
    return next;
  }

  // Pins & Recent Storage
  function readJsonArr(key) {
    try {
      var raw = localStorage.getItem(key);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) { return []; }
  }

  function getPins() {
    return readJsonArr(PINS_KEY).filter(function (h) { return !!TOOL_MAP[h]; });
  }

  function isPinned(href) {
    return getPins().indexOf(href) !== -1;
  }

  function togglePin(href) {
    if (!TOOL_MAP[href]) return false;
    var pins = getPins();
    var idx = pins.indexOf(href);
    var nowPinned;
    if (idx !== -1) {
      pins.splice(idx, 1);
      nowPinned = false;
    } else {
      pins.unshift(href);
      nowPinned = true;
    }
    try { localStorage.setItem(PINS_KEY, JSON.stringify(pins)); } catch (e) {}
    syncPinUI();
    showToast(nowPinned ? ('Pinned ' + TOOL_MAP[href].name) : ('Unpinned ' + TOOL_MAP[href].name));
    return nowPinned;
  }

  function getRecent() {
    return readJsonArr(RECENT_KEY).filter(function (h) { return !!TOOL_MAP[h]; });
  }

  function recordRecent(href) {
    if (!TOOL_MAP[href]) return;
    var list = getRecent().filter(function (h) { return h !== href; });
    list.unshift(href);
    if (list.length > 8) list = list.slice(0, 8);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(list)); } catch (e) {}
  }

  // Toast helper
  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('ct-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2200);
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

  // Command Palette State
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
        ? (ORDERED_TOOLS.length + ' TOOLS · WORKSPACE')
        : cmdFiltered.length + (cmdFiltered.length === 1 ? ' MATCH' : ' MATCHES');
    }

    if (cmdFiltered.length === 0) {
      cmdList.innerHTML = '<div class="ct-cmd-empty">No matching utility found. Try keywords like &ldquo;JSON&rdquo;, &ldquo;password&rdquo;, &ldquo;EXIF&rdquo;, or &ldquo;SQL&rdquo;.</div>';
      return;
    }

    var pins = getPins();
    var html = '';
    for (var i = 0; i < cmdFiltered.length; i++) {
      var item = cmdFiltered[i];
      var selectedCls = i === cmdSelectedIdx ? ' is-selected' : '';
      var badgePrefix = item._badgeTag ? ('[' + item._badgeTag + '] ') : (pins.indexOf(item.href) !== -1 ? '★ ' : '');
      html +=
        '<a href="' + item.href + '" class="ct-cmd-item' + selectedCls + '" data-cmd-idx="' + i + '">' +
          '<div class="ct-cmd-item-left">' +
            '<span class="ct-cmd-num">' + escapeHtml(item.num) + '</span>' +
            '<div class="ct-cmd-title-wrap">' +
              '<span class="ct-cmd-title">' + escapeHtml(badgePrefix + item.name) + '</span>' +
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
    if (activeRow && activeRow.scrollIntoView) activeRow.scrollIntoView({ block: 'nearest' });
  }

  function filterCommandPalette(query) {
    var q = (query || '').trim().toLowerCase();
    if (!q) {
      // Prioritize pinned and recent items at the top
      var pins = getPins();
      var recents = getRecent();
      var prioritized = [];
      var seen = {};
      pins.forEach(function (h) {
        if (TOOL_MAP[h] && !seen[h]) {
          seen[h] = true;
          prioritized.push(Object.assign({}, TOOL_MAP[h], { _badgeTag: 'PINNED' }));
        }
      });
      recents.forEach(function (h) {
        if (TOOL_MAP[h] && !seen[h]) {
          seen[h] = true;
          prioritized.push(Object.assign({}, TOOL_MAP[h], { _badgeTag: 'RECENT' }));
        }
      });
      ALL_SEARCH_ITEMS.forEach(function (it) {
        if (!seen[it.href]) prioritized.push(it);
      });
      cmdFiltered = prioritized;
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
          if (item.name.toLowerCase().indexOf(q) !== -1) exactMatches.push(item);
          else otherMatches.push(item);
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
      if (typeof initialQuery === 'string') cmdInput.value = initialQuery;
      filterCommandPalette(cmdInput.value);
      setTimeout(function () {
        cmdInput.focus();
        cmdInput.select();
      }, 20);
    }
  }

  function closeCommandPalette() {
    if (cmdBackdrop) cmdBackdrop.classList.remove('is-open');
  }

  function openShortcutsModal() {
    var el = document.getElementById('ct-kbd-modal');
    if (el) el.classList.add('is-open');
  }

  function closeShortcutsModal() {
    var el = document.getElementById('ct-kbd-modal');
    if (el) el.classList.remove('is-open');
  }

  // Tool Chaining Helpers
  var explicitChainPayload = null;
  function setChainPayload(text) {
    explicitChainPayload = String(text || '');
  }

  function extractCurrentToolOutput() {
    if (explicitChainPayload) return explicitChainPayload;
    var preferredIds = [
      'formattedOutput', 'dstOutput', 'outSql', 'svgOut', 'padArea', 'xmlOutput',
      'outputText', 'output', 'resultOutput', 'cssOutput', 'encodedOutput',
      'markdownInput', 'rawInput', 'rawSql', 'srcInput', 'svgIn'
    ];
    for (var i = 0; i < preferredIds.length; i++) {
      var el = document.getElementById(preferredIds[i]);
      if (el) {
        var v = ('value' in el ? el.value : el.textContent) || '';
        if (v.trim()) return v;
      }
    }
    var main = document.querySelector('main');
    if (!main) return '';
    var ro = main.querySelector('textarea[readonly], .code-box, pre');
    if (ro) {
      var rv = ('value' in ro ? ro.value : ro.textContent) || '';
      if (rv.trim()) return rv;
    }
    var tas = main.querySelectorAll('textarea');
    for (var j = tas.length - 1; j >= 0; j--) {
      if (tas[j].value && tas[j].value.trim()) return tas[j].value;
    }
    var txtInp = main.querySelector('input[type="text"], input[type="url"]');
    return txtInp ? txtInp.value : '';
  }

  function sendOutputTo(targetHref, currentToolName) {
    var text = extractCurrentToolOutput();
    if (!text || !text.trim()) {
      showToast('Enter or generate some output first');
      return;
    }
    try {
      sessionStorage.setItem(CHAIN_KEY, JSON.stringify({
        text: text,
        fromName: currentToolName || 'Previous Tool',
        ts: Date.now()
      }));
    } catch (e) {}
    window.location.href = targetHref + '#chain';
  }

  function consumeIncomingChain() {
    if (window.location.hash !== '#chain') return false;
    try {
      var raw = sessionStorage.getItem(CHAIN_KEY);
      if (!raw) return false;
      sessionStorage.removeItem(CHAIN_KEY);
      var payload = JSON.parse(raw);
      if (!payload || typeof payload.text !== 'string') return false;
      var main = document.querySelector('main');
      if (!main) return false;
      var target =
        main.querySelector('textarea:not([readonly])') ||
        main.querySelector('input[type="text"], input[type="url"], input[type="search"]');
      if (target) {
        target.value = payload.text;
        target.dispatchEvent(new Event('input', { bubbles: true }));
        target.dispatchEvent(new Event('change', { bubbles: true }));
        var actionBtn = main.querySelector('.btn-primary');
        if (actionBtn && !/copy|download|clear/i.test(actionBtn.textContent || '')) {
          setTimeout(function () { actionBtn.click(); }, 40);
        }
        setTimeout(function () {
          showToast('Loaded payload from ' + (payload.fromName || 'previous tool'));
        }, 80);
        if (history.replaceState) {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        }
        return true;
      }
    } catch (e) {}
    return false;
  }

  // Contextual Sample Injector
  function applySampleForPage(currentPage) {
    var sample = TOOL_SAMPLES[currentPage];
    var main = document.querySelector('main');
    if (!sample || !main) return;
    var tas = main.querySelectorAll('textarea:not([readonly])');
    if (typeof sample === 'object' && !Array.isArray(sample)) {
      var f1 = tas[0] || main.querySelector('input[type="text"]');
      var f2 = tas[1] || main.querySelectorAll('input[type="text"]')[1];
      if (f1) {
        f1.value = sample.first || '';
        f1.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (f2) {
        f2.value = sample.second || '';
        f2.dispatchEvent(new Event('input', { bubbles: true }));
      }
    } else {
      var target = tas[0] || main.querySelector('input[type="text"], input[type="url"]');
      if (target) {
        target.value = sample;
        target.dispatchEvent(new Event('input', { bubbles: true }));
        target.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
    var primaryBtn = main.querySelector('.btn-primary');
    if (primaryBtn && !/copy|download|clear/i.test(primaryBtn.textContent || '')) {
      setTimeout(function () { primaryBtn.click(); }, 30);
    }
    showToast('Sample loaded');
  }

  // Optional Draft Auto-Save per Tool
  function bindDraftAutosave(currentPage) {
    if (!TOOL_MAP[currentPage] || getAutosave() !== 'on') return;
    var main = document.querySelector('main');
    if (!main) return;
    var key = DRAFT_PREFIX + currentPage;
    var fields = main.querySelectorAll('textarea:not([readonly]), input:not([type="file"]):not([type="button"]):not([type="submit"]), select');
    if (!fields.length) return;

    // Skip tools that already manage their own storage (scratchpad, xml-sitemap)
    if (currentPage === 'scratchpad.html' || currentPage === 'xml-sitemap.html') return;

    try {
      var savedRaw = localStorage.getItem(key);
      if (savedRaw && window.location.hash !== '#chain') {
        var saved = JSON.parse(savedRaw);
        fields.forEach(function (el, idx) {
          var idKey = el.id || ('idx_' + idx);
          if (saved[idKey] !== undefined) {
            if (el.type === 'checkbox' || el.type === 'radio') el.checked = !!saved[idKey];
            else el.value = saved[idKey];
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
          }
        });
      }
    } catch (e) {}

    var saveTimer = null;
    function saveNow() {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        var snap = {};
        fields.forEach(function (el, idx) {
          var idKey = el.id || ('idx_' + idx);
          snap[idKey] = (el.type === 'checkbox' || el.type === 'radio') ? !!el.checked : el.value;
        });
        try { localStorage.setItem(key, JSON.stringify(snap)); } catch (e) {}
      }, 220);
    }

    fields.forEach(function (el) {
      el.addEventListener('input', saveNow);
      el.addEventListener('change', saveNow);
    });
  }

  // Sync Pins UI across Subbar & Home Page Cards
  function syncPinUI() {
    var pins = getPins();
    var currentPage = getCurrentPage();
    var subPinBtn = document.getElementById('ct-sub-pin-btn');
    if (subPinBtn) {
      var p = pins.indexOf(currentPage) !== -1;
      subPinBtn.classList.toggle('is-pinned', p);
      subPinBtn.textContent = p ? '★ PINNED' : '☆ PIN';
    }
    var cardBtns = document.querySelectorAll('.ct-card-pin');
    for (var i = 0; i < cardBtns.length; i++) {
      var href = cardBtns[i].getAttribute('data-pin-href');
      var pinned = pins.indexOf(href) !== -1;
      cardBtns[i].classList.toggle('is-pinned', pinned);
      cardBtns[i].textContent = pinned ? '★' : '☆';
      cardBtns[i].title = pinned ? 'Unpin tool' : 'Pin tool';
    }
    renderPinnedHomeStrip();
    renderSidebarPinned();
  }

  var TOOL_ICON_MAP = {
    text: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
    calc: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="8" y1="11" x2="10" y2="11"></line><line x1="14" y1="11" x2="16" y2="11"></line><line x1="8" y1="15" x2="10" y2="15"></line><line x1="14" y1="15" x2="16" y2="15"></line></svg>',
    dev: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    design: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>',
    media: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>',
    everyday: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
    clock: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    audio: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>',
    qr: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><line x1="14" y1="14" x2="14" y2="14.01"></line><line x1="18" y1="14" x2="21" y2="14"></line><line x1="14" y1="18" x2="21" y2="18"></line><line x1="18" y1="21" x2="21" y2="21"></line></svg>',
    note: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>',
    grid: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>',
    shield: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
    dice: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"></rect><circle cx="8.5" cy="8.5" r="1"></circle><circle cx="15.5" cy="15.5" r="1"></circle><circle cx="12" cy="12" r="1"></circle></svg>',
    git: '<svg class="ct-sb-tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><path d="M13 6h3a2 2 0 0 1 2 2v7"></path><line x1="6" y1="9" x2="6" y2="21"></line></svg>'
  };

  function getToolIconSvg(href, catId) {
    if (/qr-generator/.test(href)) return TOOL_ICON_MAP.qr;
    if (/pomodoro|stopwatch|timezone|timestamp|cron/.test(href)) return TOOL_ICON_MAP.clock;
    if (/speech|synth/.test(href)) return TOOL_ICON_MAP.audio;
    if (/scratchpad|notes-builder|script-formatter|markdown/.test(href)) return TOOL_ICON_MAP.note;
    if (/flexbox|css-grid|aspect-ratio/.test(href)) return TOOL_ICON_MAP.grid;
    if (/exif|password|hash|jwt|uuid/.test(href)) return TOOL_ICON_MAP.shield;
    if (/random-number|name-picker/.test(href)) return TOOL_ICON_MAP.dice;
    if (/git-commit/.test(href)) return TOOL_ICON_MAP.git;
    if (catId && TOOL_ICON_MAP[catId]) return TOOL_ICON_MAP[catId];
    var info = TOOL_MAP[href];
    if (info) {
      for (var k = 0; k < CATEGORIES.length; k++) {
        if (CATEGORIES[k].num === info.categoryNum && TOOL_ICON_MAP[CATEGORIES[k].id]) {
          return TOOL_ICON_MAP[CATEGORIES[k].id];
        }
      }
    }
    return TOOL_ICON_MAP.dev;
  }

  function renderSidebarPinned() {
    var wrap = document.getElementById('ct-sb-pinned-wrap');
    var list = document.getElementById('ct-sb-pinned-list');
    if (!wrap || !list) return;
    var pins = getPins();
    if (!pins.length) {
      wrap.style.display = 'none';
      list.innerHTML = '';
      return;
    }
    var currentPage = getCurrentPage();
    wrap.style.display = 'flex';
    list.innerHTML = pins.map(function (href) {
      var t = TOOL_MAP[href];
      if (!t) return '';
      return '<a href="' + t.href + '" class="ct-sb-tool-link' + (t.href === currentPage ? ' is-active' : '') + '" title="Pinned: ' + escapeHtml(t.name) + '">' +
        '<span class="ct-sb-tool-left">' + getToolIconSvg(t.href) + '<span class="ct-sb-tool-name">' + escapeHtml(t.name) + '</span></span>' +
        '<span class="ct-sb-tool-num">' + escapeHtml(t.num) + '</span>' +
      '</a>';
    }).join('');
  }

  function renderPinnedHomeStrip() {
    var strip = document.getElementById('ct-pinned-strip');
    if (!strip) return;
    var pins = getPins();
    var recents = getRecent().filter(function (h) { return pins.indexOf(h) === -1; }).slice(0, 5);
    var combined = [];
    pins.forEach(function (h) { combined.push({ tool: TOOL_MAP[h], tag: '★ PINNED' }); });
    recents.forEach(function (h) { combined.push({ tool: TOOL_MAP[h], tag: 'RECENT' }); });

    if (!combined.length) {
      strip.style.display = 'none';
      return;
    }

    var searchInput = document.getElementById('home-instant-search');
    if (searchInput && searchInput.value.trim().length > 0) {
      strip.style.display = 'none';
      return;
    }

    strip.style.display = 'flex';
    var row = strip.querySelector('.ct-pinned-row');
    if (!row) return;
    row.innerHTML = combined.map(function (entry) {
      var t = entry.tool;
      return '<a href="' + t.href + '" class="ct-pinned-chip"><span class="ct-pinned-tag">' + entry.tag + '</span><span>' + escapeHtml(t.name) + '</span></a>';
    }).join('');
  }

  function decorateHomeCards() {
    if (getCurrentPage() !== 'index.html') return;
    var cards = document.querySelectorAll('.tool-card');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var href = (card.getAttribute('href') || '').toLowerCase();
      if (!TOOL_MAP[href] || card.querySelector('.ct-card-pin')) continue;
      var bottom = card.querySelector('.tool-card-bottom');
      if (bottom) {
        var btn = createEl('button', 'ct-card-pin');
        btn.type = 'button';
        btn.setAttribute('data-pin-href', href);
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          togglePin(this.getAttribute('data-pin-href'));
        });
        bottom.appendChild(btn);
      }
    }

    var jumpbar = document.querySelector('.category-jumpbar');
    if (jumpbar && jumpbar.parentNode && !document.getElementById('ct-pinned-strip')) {
      var strip = createEl('section', 'ct-pinned-strip');
      strip.id = 'ct-pinned-strip';
      strip.setAttribute('aria-label', 'Pinned and recent utilities');
      strip.innerHTML =
        '<div class="ct-pinned-head">' +
          '<span>PINNED &amp; RECENTLY USED</span>' +
          '<button type="button" id="ct-clear-recent-btn" class="ct-nav-link" style="font-size:0.65rem;">CLEAR RECENT</button>' +
        '</div>' +
        '<div class="ct-pinned-row"></div>';
      jumpbar.parentNode.insertBefore(strip, jumpbar);
      var clr = document.getElementById('ct-clear-recent-btn');
      if (clr) {
        clr.addEventListener('click', function () {
          try { localStorage.removeItem(RECENT_KEY); } catch (e) {}
          syncPinUI();
        });
      }
    }

    var searchInput = document.getElementById('home-instant-search');
    if (searchInput) {
      searchInput.addEventListener('input', renderPinnedHomeStrip);
    }
    syncPinUI();
  }

  // Export / Import / Wipe / Precache APIs
  function exportBackup() {
    var data = {
      app: 'Codathode',
      exportedAt: new Date().toISOString(),
      theme: getSavedTheme(),
      density: getDensity(),
      skipSplash: getSkipSplash(),
      autosave: getAutosave(),
      pins: getPins(),
      recent: getRecent(),
      scratchpad: null
    };
    try {
      var sp = localStorage.getItem('codathode_scratchpad_v1');
      if (sp) data.scratchpad = JSON.parse(sp);
    } catch (e) {}
    return JSON.stringify(data, null, 2);
  }

  function importBackup(jsonStr) {
    var data = JSON.parse(jsonStr);
    if (!data || data.app !== 'Codathode') throw new Error('Invalid Codathode backup file.');
    if (data.theme) applyTheme(data.theme);
    if (data.density) applyDensity(data.density);
    if (data.skipSplash) setSkipSplash(data.skipSplash);
    if (data.autosave) setAutosave(data.autosave);
    if (Array.isArray(data.pins)) localStorage.setItem(PINS_KEY, JSON.stringify(data.pins));
    if (Array.isArray(data.recent)) localStorage.setItem(RECENT_KEY, JSON.stringify(data.recent));
    if (data.scratchpad) localStorage.setItem('codathode_scratchpad_v1', JSON.stringify(data.scratchpad));
    syncThemePills(getSavedTheme());
    syncPinUI();
    return true;
  }

  function wipeAllLocalData() {
    try {
      var keys = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf('codathode') === 0 && k !== VISITOR_COUNT_KEY) keys.push(k);
      }
      keys.forEach(function (k) { localStorage.removeItem(k); });
      sessionStorage.clear();
    } catch (e) {}
    applyTheme('green');
    applyDensity('comfortable');
    syncThemePills('green');
    syncPinUI();
    showToast('All local browser data wiped');
  }

  function precacheAllPages(onProgress) {
    if (!('caches' in window)) {
      return Promise.reject(new Error('Cache Storage API unavailable in this browser.'));
    }
    var urls = [
      'index.html', 'about.html', 'privacy.html', 'contact.html', 'settings.html',
      'codathode-shell.css', 'codathode-shell.js'
    ].concat(ORDERED_TOOLS.map(function (t) { return t.href; }));

    var done = 0;
    var okCount = 0;
    var queue = urls.slice();

    return caches.open(OFFLINE_CACHE_NAME).then(function (cache) {
      function worker() {
        if (!queue.length) return Promise.resolve();
        var nextUrl = queue.shift();
        return fetch(nextUrl, { cache: 'reload' }).then(function (res) {
          if (res && res.ok) {
            okCount++;
            return cache.put(nextUrl, res);
          }
        }).catch(function () {}).then(function () {
          done++;
          if (typeof onProgress === 'function') onProgress(done, urls.length, okCount);
          return worker();
        });
      }
      var workers = [];
      for (var w = 0; w < 4; w++) workers.push(worker());
      return Promise.all(workers).then(function () {
        return { total: urls.length, cached: okCount };
      });
    });
  }

  var globalListenersBound = false;

  var CORE_NAV_LINKS = [
    { href: 'index.html', label: 'UTILITIES' },
    { href: 'about.html', label: 'ABOUT' },
    { href: 'privacy.html', label: 'PRIVACY' },
    { href: 'contact.html', label: 'CONTACT' },
    { href: 'settings.html', label: 'SETTINGS' }
  ];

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
      'ct-cmd-backdrop', 'ct-kbd-modal', 'ct-ios-modal',
      'ct-offline-banner', 'ct-toast', 'ct-footer-meta', 'ct-footer-vestaco-banner'
    ];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }
  }

  function getStaticVisitorCount() {
    var count = '1';
    try {
      var existing = localStorage.getItem(VISITOR_COUNT_KEY);
      if (existing && /^\d+$/.test(existing)) {
        count = existing;
      } else {
        localStorage.setItem(VISITOR_COUNT_KEY, '1');
        count = '1';
      }
    } catch (e) {}
    return count;
  }

  function syncThemePills(theme) {
    var pills = document.querySelectorAll('.ct-theme-pill');
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.toggle('is-active', pills[i].getAttribute('data-ct-theme') === theme);
    }
  }

  function initShell() {
    applyTheme(getSavedTheme());
    applyDensity(getDensity());
    applySidebarState(getSidebarState());
    removeExistingShellElements();

    var currentPage = getCurrentPage();
    var activeTheme = getSavedTheme();
    var isMac = /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent || '');
    var shortcutLabel = isMac ? '⌘K' : 'CTRL+K';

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

    if (activeTool) recordRecent(activeTool.href);

    // ---------------------------------------------------------
    // 1. Upgrade <header> with Unified Top Navigation
    // ---------------------------------------------------------
    var header = document.querySelector('header');
    var totalStr = String(ORDERED_TOOLS.length).padStart(3, '0');
    var preservedBadge = activeTool ? (activeTool.num + ' / ' + totalStr) : (ORDERED_TOOLS.length + ' TOOLS');
    if (header) {
      var oldMeta = header.querySelector('.header-meta');
      if (oldMeta) oldMeta.parentNode.removeChild(oldMeta);
      var oldNav = header.querySelector('.header-nav');
      if (oldNav) oldNav.parentNode.removeChild(oldNav);

      var topNav = createEl('nav', 'ct-topnav');
      topNav.id = 'ct-topnav';
      topNav.setAttribute('aria-label', 'Primary navigation');

      var linksWrap = createEl('div', 'ct-topnav-links');
      var utilActive = currentPage === 'index.html' ? ' is-active' : '';
      var aboutActive = currentPage === 'about.html' ? ' is-active' : '';
      var privActive = currentPage === 'privacy.html' ? ' is-active' : '';
      var contactActive = currentPage === 'contact.html' ? ' is-active' : '';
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
        '<a href="contact.html" class="ct-nav-link' + contactActive + '">CONTACT</a>' +
        '<a href="settings.html" class="ct-nav-link' + setActive + '">SETTINGS</a>';

      topNav.appendChild(linksWrap);

      var searchBtn = createEl('button', 'ct-nav-btn');
      searchBtn.id = 'ct-nav-search';
      searchBtn.type = 'button';
      searchBtn.title = 'Quick Tool Search (' + shortcutLabel + ')';
      searchBtn.innerHTML = '<span>SEARCH</span><span class="ct-nav-kbd">' + shortcutLabel + '</span>';
      topNav.appendChild(searchBtn);

      var kbdBtn = createEl('button', 'ct-nav-btn');
      kbdBtn.id = 'ct-nav-kbd-btn';
      kbdBtn.type = 'button';
      kbdBtn.title = 'Keyboard shortcuts (?)';
      kbdBtn.textContent = '?';
      topNav.appendChild(kbdBtn);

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
    // 1b. Collapsible Left Navigation Sidebar (with Icon Rail)
    // ---------------------------------------------------------
    var sbBackdrop = createEl('div', 'ct-sidebar-backdrop');
    sbBackdrop.id = 'ct-sidebar-backdrop';

    var sidebar = createEl('aside', 'ct-sidebar');
    sidebar.id = 'ct-sidebar';
    sidebar.setAttribute('aria-label', 'Sidebar navigation');

    var SB_CORE_ICONS = {
      'index.html': '<svg class="ct-sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>',
      'about.html': '<svg class="ct-sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
      'privacy.html': '<svg class="ct-sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
      'contact.html': '<svg class="ct-sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>',
      'settings.html': '<svg class="ct-sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>'
    };

    var SB_CAT_ICONS = {
      text: '<svg class="ct-sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
      calc: '<svg class="ct-sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="8" y1="11" x2="10" y2="11"></line><line x1="14" y1="11" x2="16" y2="11"></line><line x1="8" y1="15" x2="10" y2="15"></line><line x1="14" y1="15" x2="16" y2="15"></line></svg>',
      dev: '<svg class="ct-sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
      design: '<svg class="ct-sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>',
      media: '<svg class="ct-sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>',
      everyday: '<svg class="ct-sb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>'
    };

    var sbCoreHtml = '';
    for (var sci = 0; sci < CORE_NAV_LINKS.length; sci++) {
      var scl = CORE_NAV_LINKS[sci];
      sbCoreHtml +=
        '<a href="' + scl.href + '" class="ct-sb-core-link' + (currentPage === scl.href ? ' is-active' : '') + '" title="' + scl.label + '">' +
          '<span class="ct-sb-core-left">' + (SB_CORE_ICONS[scl.href] || '') + '<span class="ct-sb-label">' + scl.label + '</span></span>' +
          '<span class="ct-sb-arrow">→</span>' +
        '</a>';
    }

    var sbCatsHtml = '';
    for (var scIdx = 0; scIdx < CATEGORIES.length; scIdx++) {
      var scat = CATEGORIES[scIdx];
      var sbHasCurr = false;
      var sbToolsHtml = '';
      for (var stj = 0; stj < scat.tools.length; stj++) {
        var stool = scat.tools[stj];
        if (stool.href === currentPage) sbHasCurr = true;
        var stTerm = escapeHtml((stool.num + ' ' + stool.name + ' ' + scat.title + ' ' + (stool.keywords || '')).toLowerCase());
        sbToolsHtml +=
          '<a href="' + stool.href + '" class="ct-sb-tool-link' + (stool.href === currentPage ? ' is-active' : '') + '" data-sb-term="' + stTerm + '">' +
            '<span class="ct-sb-tool-left">' + getToolIconSvg(stool.href, scat.id) + '<span class="ct-sb-tool-name">' + escapeHtml(stool.name) + '</span></span>' +
            '<span class="ct-sb-tool-num">' + escapeHtml(stool.num) + '</span>' +
          '</a>';
      }
      var defaultOpen = sbHasCurr || (!activeTool && scIdx === 0);
      sbCatsHtml +=
        '<div class="ct-sb-cat' + (defaultOpen ? ' is-open' : '') + (sbHasCurr ? ' has-active' : '') + '" data-sb-default="' + (defaultOpen ? '1' : '0') + '">' +
          '<button type="button" class="ct-sb-cat-btn" aria-expanded="' + (defaultOpen ? 'true' : 'false') + '" title="' + escapeHtml(scat.num + ' · ' + scat.title + ' (' + scat.tools.length + ')') + '">' +
            '<span class="ct-sb-cat-left">' + (SB_CAT_ICONS[scat.id] || '') + '<span class="ct-sb-cat-text">' + escapeHtml(scat.num + ' · ' + scat.title) + '</span></span>' +
            '<span class="ct-sb-cat-meta"><span>' + scat.tools.length + '</span><span class="ct-sb-cat-chev">▾</span></span>' +
          '</button>' +
          '<div class="ct-sb-cat-list">' + sbToolsHtml + '</div>' +
        '</div>';
    }

    sidebar.innerHTML =
      '<div class="ct-sb-head">' +
        '<a href="index.html" class="ct-sb-brand">CODA<span class="faded">THODE.</span></a>' +
        '<button type="button" id="ct-sidebar-close" class="ct-sb-close" title="Collapse sidebar (Alt+B)" aria-label="Collapse sidebar">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="11 17 6 12 11 7"></polyline><polyline points="18 17 13 12 18 7"></polyline></svg>' +
        '</button>' +
      '</div>' +
      '<div class="ct-sb-search-wrap">' +
        '<div class="ct-sb-search-box" id="ct-sb-search-box" title="Filter tools">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
          '<input type="text" id="ct-sb-filter" class="ct-sb-search" placeholder="Filter sidebar tools..." autocomplete="off" spellcheck="false" />' +
        '</div>' +
      '</div>' +
      '<div class="ct-sb-scroll">' +
        '<div class="ct-sb-section">' +
          '<div class="ct-sb-section-label">WORKSPACE</div>' +
          sbCoreHtml +
        '</div>' +
        '<div class="ct-sb-section" id="ct-sb-pinned-wrap" style="display:none;">' +
          '<div class="ct-sb-section-label">PINNED FAVORITES</div>' +
          '<div id="ct-sb-pinned-list" class="ct-sb-section"></div>' +
        '</div>' +
        '<div class="ct-sb-section" id="ct-sb-cats-wrap">' +
          '<div class="ct-sb-section-label">ALL ' + ORDERED_TOOLS.length + ' UTILITIES</div>' +
          sbCatsHtml +
          '<div class="ct-sb-empty" id="ct-sb-empty">No matching utilities.</div>' +
        '</div>' +
      '</div>' +
      '<div class="ct-sb-actions">' +
        '<button type="button" id="ct-sb-theme-btn" class="ct-sb-action-btn" title="Switch Theme">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>' +
          '<span class="ct-sb-action-label">THEME</span>' +
        '</button>' +
        '<button type="button" id="ct-sb-kbd-btn" class="ct-sb-action-btn" title="Keyboard Shortcuts (?)">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>' +
          '<span class="ct-sb-action-label">KEYS</span>' +
        '</button>' +
      '</div>' +
      '<div class="ct-sb-foot">' +
        '<span class="ct-sb-foot-full">' + ORDERED_TOOLS.length + ' TOOLS</span>' +
        '<span class="ct-sb-foot-full">ALT+B TOGGLE</span>' +
        '<span class="ct-sb-foot-mini">' + ORDERED_TOOLS.length + '</span>' +
      '</div>';

    document.body.insertBefore(sidebar, document.body.firstChild);
    document.body.insertBefore(sbBackdrop, sidebar);
    syncSidebarRailClass();
    renderSidebarPinned();

    var activeSbLink = sidebar.querySelector('.ct-sb-tool-link.is-active, .ct-sb-core-link.is-active');
    if (activeSbLink && activeSbLink.scrollIntoView) {
      setTimeout(function () { activeSbLink.scrollIntoView({ block: 'nearest' }); }, 40);
    }

    // ---------------------------------------------------------
    // 2. Tool Page Context, Pin, Sample, Chain, Focus & Prev/Next Bar
    // ---------------------------------------------------------
    if (activeTool && header && header.parentNode) {
      var mainEl = document.querySelector('main');
      var hasBuiltInSample = false;
      if (mainEl) {
        var btns = mainEl.querySelectorAll('button');
        for (var bi = 0; bi < btns.length; bi++) {
          if (/sample|preset|example|demo/i.test(btns[bi].textContent || '') || btns[bi].id === 'sampleBtn') {
            hasBuiltInSample = true;
            break;
          }
        }
      }
      var showSubSample = !hasBuiltInSample && !!TOOL_SAMPLES[currentPage];

      var chainItemsHtml = '<div class="ct-chain-head">SEND OUTPUT TO TOOL</div>';
      for (var ch = 0; ch < CHAIN_TARGETS.length; ch++) {
        var ct = CHAIN_TARGETS[ch];
        if (ct.href === currentPage) continue;
        chainItemsHtml += '<button type="button" class="ct-chain-item" data-chain-href="' + ct.href + '"><span>' + escapeHtml(ct.name) + '</span><span style="font-size:0.6rem;opacity:0.65;">' + ct.tag + '</span></button>';
      }

      var pinned = isPinned(activeTool.href);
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
          (showSubSample ? '<button type="button" id="ct-sub-sample-btn" class="ct-step-link" title="Load sample data">SAMPLE</button>' : '') +
          '<button type="button" id="ct-sub-pin-btn" class="ct-step-link' + (pinned ? ' is-pinned' : '') + '" title="Pin to home favorites">' + (pinned ? '★ PINNED' : '☆ PIN') + '</button>' +
          '<div class="ct-chain-wrap">' +
            '<button type="button" id="ct-chain-btn" class="ct-step-link" aria-expanded="false" title="Send current output into another tool">SEND TO ▾</button>' +
            '<div class="ct-chain-menu" id="ct-chain-menu">' + chainItemsHtml + '</div>' +
          '</div>' +
          '<button type="button" id="ct-focus-btn" class="ct-step-link" title="Toggle distraction-free focus mode (Alt+F)">FOCUS</button>' +
          '<a href="' + prevTool.href + '" id="ct-prev-tool" class="ct-step-link" title="Previous: ' + escapeHtml(prevTool.name) + ' (Alt+←)"><span>←</span><span class="ct-step-name">' + escapeHtml(prevTool.name) + '</span></a>' +
          '<button type="button" id="ct-subbar-all-btn" class="ct-step-link">ALL ' + ORDERED_TOOLS.length + ' TOOLS ▾</button>' +
          '<a href="' + nextTool.href + '" id="ct-next-tool" class="ct-step-link" title="Next: ' + escapeHtml(nextTool.name) + ' (Alt+→)"><span class="ct-step-name">' + escapeHtml(nextTool.name) + '</span><span>→</span></a>' +
        '</div>';
      header.parentNode.insertBefore(subbar, header.nextSibling);
    }

    // ---------------------------------------------------------
    // 3. All Tools Mega-Menu Panel (5 Themes + All Categories)
    // ---------------------------------------------------------
    var megaBackdrop = createEl('div', 'ct-megamenu-backdrop');
    megaBackdrop.id = 'ct-megamenu-backdrop';

    var mega = createEl('div', 'ct-megamenu');
    mega.id = 'ct-megamenu';
    mega.setAttribute('role', 'region');
    mega.setAttribute('aria-label', 'All tools directory');

    var themePillsHtml =
      '<div class="ct-theme-pills" role="group" aria-label="Theme switcher">' +
        '<button type="button" class="ct-theme-pill' + (activeTheme === 'green' ? ' is-active' : '') + '" data-ct-theme="green"><span class="ct-swatch-dot" style="background:#165448;"></span>Green</button>' +
        '<button type="button" class="ct-theme-pill' + (activeTheme === 'dark' ? ' is-active' : '') + '" data-ct-theme="dark"><span class="ct-swatch-dot" style="background:#050505;"></span>Dark</button>' +
        '<button type="button" class="ct-theme-pill' + (activeTheme === 'light' ? ' is-active' : '') + '" data-ct-theme="light"><span class="ct-swatch-dot" style="background:#F3F6F4;"></span>Light</button>' +
        '<button type="button" class="ct-theme-pill' + (activeTheme === 'amber' ? ' is-active' : '') + '" data-ct-theme="amber"><span class="ct-swatch-dot" style="background:#F59E0B;"></span>Amber</button>' +
        '<button type="button" class="ct-theme-pill' + (activeTheme === 'contrast' ? ' is-active' : '') + '" data-ct-theme="contrast"><span class="ct-swatch-dot" style="background:#FFFFFF;"></span>High</button>' +
      '</div>';

    var megaHead = createEl('div', 'ct-mega-head');
    megaHead.innerHTML =
      '<div class="ct-mega-search-box">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
        '<input type="text" id="ct-mega-filter" class="ct-mega-input" placeholder="Filter all ' + ORDERED_TOOLS.length + ' tools by name or keyword..." autocomplete="off" spellcheck="false" />' +
      '</div>' +
      '<div class="ct-mega-controls">' +
        themePillsHtml +
        '<a href="index.html" class="ct-nav-link">DIRECTORY →</a>' +
      '</div>';
    mega.appendChild(megaHead);

    var megaBody = createEl('div', 'ct-mega-body');
    var megaGrid = createEl('div', 'ct-mega-grid');
    for (var mcIdx = 0; mcIdx < CATEGORIES.length; mcIdx++) {
      var cat = CATEGORIES[mcIdx];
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
          '<span><span class="ct-mega-cat-num">' + escapeHtml(cat.num + ' /') + '</span>' + escapeHtml(cat.title) + '</span>' +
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
        themePillsHtml +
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
    // 5. Global Command Palette, Keyboard Modal, iOS Modal, Toast & Offline Banner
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
          '<input type="search" id="ct-cmd-input" class="ct-cmd-input" placeholder="Jump to any tool or keyword (e.g. JSON, EXIF, cron, SQL, scratchpad)..." autocomplete="off" spellcheck="false" />' +
          '<button type="button" id="ct-cmd-esc" class="ct-cmd-esc">ESC</button>' +
        '</div>' +
        '<div class="ct-cmd-meta">' +
          '<span>INSTANT COMMAND PALETTE</span>' +
          '<span id="ct-cmd-count">' + ORDERED_TOOLS.length + ' TOOLS · WORKSPACE</span>' +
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

    var kbdModal = createEl('div', 'ct-kbd-modal');
    kbdModal.id = 'ct-kbd-modal';
    kbdModal.setAttribute('role', 'dialog');
    kbdModal.setAttribute('aria-modal', 'true');
    kbdModal.setAttribute('aria-label', 'Keyboard shortcuts');
    kbdModal.innerHTML =
      '<div class="ct-cmd-dialog" style="max-width:480px;">' +
        '<div class="ct-cmd-head">' +
          '<span style="font-size:0.8rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;flex:1;">Keyboard Shortcuts</span>' +
          '<button type="button" id="ct-kbd-close" class="ct-cmd-esc">ESC</button>' +
        '</div>' +
        '<div class="ct-kbd-rows">' +
          '<div class="ct-kbd-row"><span>Open Quick Search Palette</span><span class="ct-kbd-keys">' + shortcutLabel + '</span></div>' +
          '<div class="ct-kbd-row"><span>Toggle Navigation Sidebar</span><span class="ct-kbd-keys">ALT + B</span></div>' +
          '<div class="ct-kbd-row"><span>Previous / Next Tool</span><span class="ct-kbd-keys">ALT + ← / →</span></div>' +
          '<div class="ct-kbd-row"><span>Toggle Distraction-Free Focus</span><span class="ct-kbd-keys">ALT + F</span></div>' +
          '<div class="ct-kbd-row"><span>Show Keyboard Shortcuts</span><span class="ct-kbd-keys">?</span></div>' +
          '<div class="ct-kbd-row"><span>Close Panels / Exit Focus Mode</span><span class="ct-kbd-keys">ESC</span></div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(kbdModal);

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
          '<span>3. Tap <strong>Add</strong> to launch all ' + ORDERED_TOOLS.length + ' tools 100% offline.</span>' +
        '</div>' +
        '<button type="button" class="ct-ios-close" id="ct-ios-close">GOT IT</button>' +
      '</div>';
    document.body.appendChild(iosModal);

    var toastEl = createEl('div', 'ct-toast');
    toastEl.id = 'ct-toast';
    toastEl.setAttribute('role', 'status');
    document.body.appendChild(toastEl);

    var offlineBanner = createEl('div', 'ct-offline-banner');
    offlineBanner.id = 'ct-offline-banner';
    offlineBanner.innerHTML = '<span class="ct-offline-dot" aria-hidden="true"></span><span>OFFLINE MODE · RUNNING FROM CACHE</span>';
    document.body.appendChild(offlineBanner);

    // ---------------------------------------------------------
    // 6. Static Non-Refreshing Visitor Count & Giant Footer VESTACO Banner
    // ---------------------------------------------------------
    var footerEl = document.querySelector('footer');
    if (footerEl) {
      var footerMeta = createEl('div', 'ct-footer-meta');
      footerMeta.id = 'ct-footer-meta';
      footerMeta.innerHTML =
        '<span class="ct-footer-visitors" id="ct-footer-visitors">VISITORS: ' + escapeHtml(getStaticVisitorCount()) + '</span>';
      footerEl.appendChild(footerMeta);

      var vestacoBanner = createEl('div', 'ct-footer-vestaco-banner');
      vestacoBanner.id = 'ct-footer-vestaco-banner';
      vestacoBanner.setAttribute('aria-label', 'Made by Vestaco');
      vestacoBanner.innerHTML =
        '<div class="ct-footer-vestaco-line" aria-hidden="true">' +
          '<span>MADE</span><span>BY</span><span>VESTACO</span>' +
        '</div>';
      footerEl.appendChild(vestacoBanner);
    }

    function syncOnlineStatus() {
      offlineBanner.classList.toggle('is-visible', navigator.onLine === false);
    }
    window.addEventListener('online', syncOnlineStatus);
    window.addEventListener('offline', syncOnlineStatus);
    syncOnlineStatus();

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
      if (megaFilterInput) setTimeout(function () { megaFilterInput.focus(); }, 20);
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
    var navKbdBtn = document.getElementById('ct-nav-kbd-btn');
    var sidebarCloseBtn = document.getElementById('ct-sidebar-close');
    var sbSearchBox = document.getElementById('ct-sb-search-box');
    var sbFilterInput = document.getElementById('ct-sb-filter');
    var sbEmptyEl = document.getElementById('ct-sb-empty');
    var sbThemeBtn = document.getElementById('ct-sb-theme-btn');
    var sbKbdBtn = document.getElementById('ct-sb-kbd-btn');

    if (sidebarCloseBtn) {
      sidebarCloseBtn.addEventListener('click', function () {
        toggleSidebar();
      });
    }
    if (sbSearchBox && sbFilterInput) {
      sbSearchBox.addEventListener('click', function () {
        if (sidebar.classList.contains('is-rail')) {
          toggleSidebar(isMobileSidebarViewport() ? true : 'open');
          setTimeout(function () { sbFilterInput.focus(); }, 60);
        }
      });
    }
    if (sbThemeBtn) {
      sbThemeBtn.addEventListener('click', function () {
        var cur = getSavedTheme();
        var nextIdx = (VALID_THEMES.indexOf(cur) + 1) % VALID_THEMES.length;
        var nextTheme = applyTheme(VALID_THEMES[nextIdx]);
        syncThemePills(nextTheme);
        showToast('Theme: ' + nextTheme.toUpperCase());
      });
    }
    if (sbKbdBtn) {
      sbKbdBtn.addEventListener('click', openShortcutsModal);
    }
    sbBackdrop.addEventListener('click', closeMobileSidebar);

    var sbCatBtns = sidebar.querySelectorAll('.ct-sb-cat-btn');
    for (var sbc = 0; sbc < sbCatBtns.length; sbc++) {
      sbCatBtns[sbc].addEventListener('click', function () {
        var box = this.parentNode;
        if (!box) return;
        if (sidebar.classList.contains('is-rail')) {
          toggleSidebar(isMobileSidebarViewport() ? true : 'open');
          box.classList.add('is-open');
          this.setAttribute('aria-expanded', 'true');
          if (box.scrollIntoView) {
            setTimeout(function () { box.scrollIntoView({ block: 'nearest' }); }, 60);
          }
          return;
        }
        var nowOpen = box.classList.toggle('is-open');
        this.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
      });
    }

    if (sbFilterInput) {
      sbFilterInput.addEventListener('input', function () {
        var q = sbFilterInput.value.trim().toLowerCase();
        var catBoxes = sidebar.querySelectorAll('.ct-sb-cat');
        var totalHits = 0;
        for (var i = 0; i < catBoxes.length; i++) {
          var box = catBoxes[i];
          var items = box.querySelectorAll('.ct-sb-tool-link');
          var catHits = 0;
          for (var j = 0; j < items.length; j++) {
            var hay = items[j].getAttribute('data-sb-term') || '';
            var match = !q || hay.indexOf(q) !== -1;
            items[j].style.display = match ? 'flex' : 'none';
            if (match) catHits++;
          }
          box.style.display = catHits > 0 ? 'flex' : 'none';
          var btn = box.querySelector('.ct-sb-cat-btn');
          if (q) {
            box.classList.toggle('is-open', catHits > 0);
            if (btn) btn.setAttribute('aria-expanded', catHits > 0 ? 'true' : 'false');
          } else {
            var def = box.getAttribute('data-sb-default') === '1';
            box.classList.toggle('is-open', def);
            if (btn) btn.setAttribute('aria-expanded', def ? 'true' : 'false');
          }
          totalHits += catHits;
        }
        if (sbEmptyEl) sbEmptyEl.style.display = totalHits === 0 ? 'block' : 'none';
      });
    }

    if (navSearchBtn) navSearchBtn.addEventListener('click', function () { closeMegaMenu(); openCommandPalette(''); });
    if (mobSearchBtn) mobSearchBtn.addEventListener('click', function () { closeMobileMenu(); openCommandPalette(''); });
    if (navKbdBtn) navKbdBtn.addEventListener('click', openShortcutsModal);

    // Subbar actions: Sample, Pin, Chain, Focus
    var subSampleBtn = document.getElementById('ct-sub-sample-btn');
    if (subSampleBtn) {
      subSampleBtn.addEventListener('click', function () { applySampleForPage(currentPage); });
    }

    var subPinBtn = document.getElementById('ct-sub-pin-btn');
    if (subPinBtn && activeTool) {
      subPinBtn.addEventListener('click', function () { togglePin(activeTool.href); });
    }

    var focusBtn = document.getElementById('ct-focus-btn');
    function toggleFocusMode(forceState) {
      if (!activeTool) return;
      var next = typeof forceState === 'boolean'
        ? forceState
        : !document.documentElement.classList.contains('ct-focus-mode');
      document.documentElement.classList.toggle('ct-focus-mode', next);
      if (focusBtn) {
        focusBtn.classList.toggle('is-active', next);
        focusBtn.textContent = next ? 'EXIT FOCUS' : 'FOCUS';
      }
      syncHeaderOffset();
    }
    if (focusBtn) focusBtn.addEventListener('click', function () { toggleFocusMode(); });

    var chainBtn = document.getElementById('ct-chain-btn');
    var chainMenu = document.getElementById('ct-chain-menu');
    if (chainBtn && chainMenu) {
      chainBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = chainMenu.classList.toggle('is-open');
        chainBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      chainMenu.addEventListener('click', function (e) {
        var btn = e.target.closest('.ct-chain-item');
        if (!btn) return;
        chainMenu.classList.remove('is-open');
        sendOutputTo(btn.getAttribute('data-chain-href'), activeTool ? activeTool.name : '');
      });
      document.addEventListener('click', function (e) {
        if (!chainMenu.contains(e.target) && e.target !== chainBtn) {
          chainMenu.classList.remove('is-open');
          chainBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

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
      } else if (deferredInstallPrompt || isIOSDevice) {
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
    iosModal.addEventListener('click', function (e) { if (e.target === iosModal) closeIOSGuide(); });

    var kbdCloseBtn = document.getElementById('ct-kbd-close');
    if (kbdCloseBtn) kbdCloseBtn.addEventListener('click', closeShortcutsModal);
    kbdModal.addEventListener('click', function (e) { if (e.target === kbdModal) closeShortcutsModal(); });

    if (cmdEscBtn) cmdEscBtn.addEventListener('click', closeCommandPalette);
    cmdBackdrop.addEventListener('click', function (e) { if (e.target === cmdBackdrop) closeCommandPalette(); });

    if (cmdInput) {
      cmdInput.addEventListener('input', function () { filterCommandPalette(cmdInput.value); });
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

    // Fallback global copy toast for older tools lacking a .toast element
    if (activeTool && !document.querySelector('.toast')) {
      document.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('button') : null;
        if (btn && /\bcopy\b/i.test(btn.textContent || '') && !btn.disabled) {
          setTimeout(function () {
            if (!document.getElementById('ct-toast').classList.contains('is-visible')) {
              showToast('Copied to clipboard');
            }
          }, 90);
        }
      });
    }

    if (!globalListenersBound) {
      globalListenersBound = true;
      document.addEventListener('keydown', function (e) {
        var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        var isEditing = tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable);

        if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'k') {
          e.preventDefault();
          closeMegaMenu();
          closeMobileMenu();
          closeShortcutsModal();
          if (cmdBackdrop && cmdBackdrop.classList.contains('is-open')) closeCommandPalette();
          else openCommandPalette('');
        } else if (e.key === '?' && !isEditing && !e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          if (kbdModal.classList.contains('is-open')) closeShortcutsModal();
          else openShortcutsModal();
        } else if (e.altKey && e.key === 'ArrowLeft') {
          var prevEl = document.getElementById('ct-prev-tool');
          if (prevEl) { e.preventDefault(); window.location.href = prevEl.getAttribute('href'); }
        } else if (e.altKey && e.key === 'ArrowRight') {
          var nextEl = document.getElementById('ct-next-tool');
          if (nextEl) { e.preventDefault(); window.location.href = nextEl.getAttribute('href'); }
        } else if (e.altKey && String(e.key).toLowerCase() === 'b') {
          e.preventDefault();
          toggleSidebar();
        } else if (e.altKey && String(e.key).toLowerCase() === 'f') {
          if (activeTool) { e.preventDefault(); toggleFocusMode(); }
        } else if (e.key === 'Escape') {
          if (cmdBackdrop && cmdBackdrop.classList.contains('is-open')) closeCommandPalette();
          else if (kbdModal.classList.contains('is-open')) closeShortcutsModal();
          else if (mega.classList.contains('is-open')) closeMegaMenu();
          else if (mobileMenu.classList.contains('is-open')) closeMobileMenu();
          else if (document.documentElement.classList.contains('ct-sidebar-mobile-open')) closeMobileSidebar();
          else if (chainMenu && chainMenu.classList.contains('is-open')) chainMenu.classList.remove('is-open');
          else if (iosModal.classList.contains('is-open')) closeIOSGuide();
          else if (document.documentElement.classList.contains('ct-focus-mode')) toggleFocusMode(false);
        }
      });

      window.addEventListener('resize', function () {
        syncHeaderOffset();
        if (!isMobileSidebarViewport()) closeMobileSidebar();
        else syncSidebarRailClass();
      });
      window.addEventListener('storage', function (e) {
        if (e.key === THEME_KEY) {
          var nextT = getSavedTheme();
          applyTheme(nextT);
          syncThemePills(nextT);
        } else if (e.key === DENSITY_KEY) {
          applyDensity(getDensity());
        } else if (e.key === SIDEBAR_KEY) {
          applySidebarState(getSidebarState());
        } else if (e.key === PINS_KEY || e.key === RECENT_KEY) {
          syncPinUI();
        }
      });
    }

    decorateHomeCards();
    bindDraftAutosave(currentPage);
    consumeIncomingChain();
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
    getDensity: getDensity,
    setDensity: applyDensity,
    getSidebarState: getSidebarState,
    toggleSidebar: toggleSidebar,
    getSkipSplash: getSkipSplash,
    setSkipSplash: setSkipSplash,
    getAutosave: getAutosave,
    setAutosave: setAutosave,
    getPins: getPins,
    isPinned: isPinned,
    togglePin: togglePin,
    getRecent: getRecent,
    setChainPayload: setChainPayload,
    toast: showToast,
    exportBackup: exportBackup,
    importBackup: importBackup,
    wipeAllLocalData: wipeAllLocalData,
    precacheAllPages: precacheAllPages,
    openCommandPalette: openCommandPalette,
    closeCommandPalette: closeCommandPalette,
    categories: CATEGORIES,
    tools: ORDERED_TOOLS,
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
