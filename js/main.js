/* 双语切换、明暗主题、滚动定位高亮、入场动画、移动端菜单、经历展开 */
(function () {
  'use strict';

  var root = document.documentElement;
  var LKEY = 'pref-lang';
  var TKEY = 'pref-theme';

  var TITLES = {
    zh: '彭宇程 Yucheng Peng | 生命科学研究者 — AI 虚拟细胞与 AI4bio',
    en: 'Yucheng Peng | Researcher in the Life Sciences — AI Virtual Cells & AI4bio'
  };
  var DESCS = {
    zh: '彭宇程（Yucheng Peng），中国农业大学未来技术学院生物育种科学专业本科生（强基计划，本博贯通培养）。研究兴趣：AI 虚拟细胞（AIVCs）、AI4bio 与机器学习。',
    en: 'Yucheng Peng, undergraduate in Biological Breeding Science (Qiangji Plan) at the College of Future Technology, China Agricultural University. Research interests: AI Virtual Cells (AIVCs), AI4bio, and machine learning.'
  };

  function applyLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    document.title = TITLES[lang];
    var meta = document.getElementById('meta-desc');
    if (meta) meta.setAttribute('content', DESCS[lang]);
    var btn = document.getElementById('lang-btn');
    if (btn) btn.textContent = lang === 'zh' ? 'EN' : '中';
    var menuBtn = document.getElementById('menu-btn');
    if (menuBtn && menuBtn.getAttribute('aria-expanded') !== 'true') {
      menuBtn.setAttribute('aria-label', lang === 'zh' ? '打开菜单' : 'Open menu');
    }
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var btn = document.getElementById('theme-btn');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark'
        ? 'Switch to light theme'
        : '切换至深色主题');
    }
  }

  /* 语言：URL 参数 > 本地存储 > 浏览器语言 */
  var params = new URLSearchParams(location.search);
  var savedLang = null;
  try { savedLang = localStorage.getItem(LKEY); } catch (e) { /* 隐私模式忽略 */ }
  var lang = params.get('lang') || savedLang ||
    (navigator.language && navigator.language.indexOf('zh') !== 0 ? 'en' : 'zh');
  applyLang(lang);

  var langBtn = document.getElementById('lang-btn');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      lang = root.getAttribute('data-lang') === 'zh' ? 'en' : 'zh';
      applyLang(lang);
      try { localStorage.setItem(LKEY, lang); } catch (e) { /* 忽略 */ }
    });
  }

  /* 主题：URL 参数 > 本地存储 > 默认暖黑 */
  var savedTheme = null;
  try { savedTheme = localStorage.getItem(TKEY); } catch (e) { /* 忽略 */ }
  applyTheme(params.get('theme') || savedTheme || 'dark');

  var themeBtn = document.getElementById('theme-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(TKEY, next); } catch (e) { /* 忽略 */ }
    });
  }

  /* 移动端菜单 */
  var menuBtn = document.getElementById('menu-btn');
  var menu = document.getElementById('mobile-menu');
  function closeMenu() {
    menu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', root.getAttribute('data-lang') === 'zh' ? '打开菜单' : 'Open menu');
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      if (open) { closeMenu(); } else {
        menu.hidden = false;
        menuBtn.setAttribute('aria-expanded', 'true');
        menuBtn.setAttribute('aria-label', root.getAttribute('data-lang') === 'zh' ? '关闭菜单' : 'Close menu');
      }
    });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) closeMenu();
    });
  }

  /* 经历展开/收起 */
  var expander = document.getElementById('journey-expander');
  var journeyList = document.querySelector('.journey');
  if (expander && journeyList) {
    expander.addEventListener('click', function () {
      var expanded = journeyList.classList.toggle('show-extra');
      expander.classList.toggle('expanded', expanded);
      expander.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  /* 侧栏导航滚动高亮（scrollspy） */
  var navLinks = document.querySelectorAll('#side-nav a');
  var sections = [];
  navLinks.forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    var sec = document.getElementById(id);
    if (sec) sections.push({ sec: sec, link: a });
  });
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove('active'); });
        var hit = sections.find(function (s) { return s.sec === en.target; });
        if (hit) hit.link.classList.add('active');
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(function (s) { spy.observe(s.sec); });
  }

  /* 滚动入场动画 */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* 欢迎弹窗：每个浏览器会话首次访问时出现；?welcome=1 强制显示 */
  var welcome = document.getElementById('welcome');
  if (welcome) {
    var seenWelcome = null;
    try { seenWelcome = sessionStorage.getItem('welcomed'); } catch (e) { /* 忽略 */ }
    var forceWelcome = new URLSearchParams(location.search).get('welcome') === '1';
    var suppressWelcome = new URLSearchParams(location.search).get('welcome') === '0';
    if (forceWelcome || (!seenWelcome && !suppressWelcome)) {
      setTimeout(function () {
        welcome.hidden = false;
        document.body.style.overflow = 'hidden';
        var wc = document.getElementById('welcome-close');
        if (wc) wc.focus();
      }, 700);
    }
    var closeWelcome = function () {
      if (welcome.hidden) return;
      welcome.hidden = true;
      document.body.style.overflow = '';
      try { sessionStorage.setItem('welcomed', '1'); } catch (e) { /* 忽略 */ }
    };
    var wcBtn = document.getElementById('welcome-close');
    if (wcBtn) wcBtn.addEventListener('click', closeWelcome);
    var wBackdrop = welcome.querySelector('.welcome-backdrop');
    if (wBackdrop) wBackdrop.addEventListener('click', closeWelcome);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeWelcome();
    });
  }

  /* 页脚年份 */
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
