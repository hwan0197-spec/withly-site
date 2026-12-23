// 언어 전환. 스크립트가 막히면 처음 언어(한국어)가 보이고, 첫 화면은 꼬리·언어 칸의 /ja/ · /en/ 주소로 갈 수 있다.
(function () {
  var all = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var sections = all('section[data-lang]');
  var parts = all('section[data-lang], nav[data-lang]');   // 본문과 언어별 메뉴를 함께 바꾼다
  var buttons = all('.langs button');
  if (!sections.length || !buttons.length) return;
  var known = sections.map(function (s) { return s.getAttribute('data-lang'); });

  var ALIAS = { 'zh-hans': 'zh', zh: 'zh-hans' };   // 접수 글은 예전에 퍼진 #zh, 나머지 쪽은 #zh-hans

  function show(lang) {
    parts.forEach(function (s) { s.hidden = s.getAttribute('data-lang') !== lang; });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    var sec = sections[known.indexOf(lang)];
    var label = document.querySelector('.langmenu summary span');
    buttons.forEach(function (b) { if (label && b.getAttribute('data-lang') === lang) { label.textContent = b.textContent; label.lang = lang; } });
    document.documentElement.lang = sec.lang || lang;      // 화면 낭독기·번역 기능이 읽는 언어
    if (sec.getAttribute('data-title')) document.title = sec.getAttribute('data-title');
  }

  // 주소의 # 뒤가 언어면 그 언어, 본문 앵커(#art7-ja 등)면 그 앵커가 든 언어
  function langOf(id) {
    if (!id) return '';
    if (known.indexOf(id) < 0 && ALIAS[id] && known.indexOf(ALIAS[id]) >= 0) return ALIAS[id];
    if (known.indexOf(id) >= 0) return id;
    var el = document.getElementById(id);
    var sec = el && el.closest ? el.closest('section[data-lang]') : null;
    return sec ? sec.getAttribute('data-lang') : '';
  }
  var hash = function () { return (location.hash || '').replace('#', ''); };

  window.addEventListener('hashchange', function () {
    var id = hash(), lang = langOf(id);
    if (!lang) return;
    show(lang);
    var el = document.getElementById(id);
    if (el) el.scrollIntoView();
  });

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-lang');
      show(lang);
      var menu = b.closest ? b.closest('details') : null;
      if (menu) menu.open = false;
      try { history.replaceState(null, '', '#' + lang); } catch (e) { /* file:// 등 */ }
    });
  });

  // 언어 메뉴: 밖을 누르거나 Esc를 누르면 닫는다
  var langmenu = document.querySelector('.langmenu');
  if (langmenu) {
    document.addEventListener('click', function (e) { if (!langmenu.contains(e.target)) langmenu.open = false; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') langmenu.open = false; });
  }

  // 처음 언어: 주소의 # → 브라우저 언어 → 영어(그 언어가 이 쪽에 없을 때)
  var nav = (navigator.language || 'ko').toLowerCase();
  var browser = nav.indexOf('zh') !== 0 ? nav.slice(0, 2)
    : /hant|tw|hk|mo/.test(nav) ? 'zh-hant'
    : known.indexOf('zh') >= 0 ? 'zh' : 'zh-hans';
  var first = langOf(hash()) || (known.indexOf(browser) >= 0 ? browser : known.indexOf('en') >= 0 ? 'en' : known[0]);
  show(first);
  var id = hash();
  if (id && known.indexOf(id) < 0 && document.getElementById(id)) document.getElementById(id).scrollIntoView();
})();
