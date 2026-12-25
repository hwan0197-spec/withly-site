// 첫 화면 앱 소개: 기능 이름을 누르면 폰 화면 · 글 · 크게 띄운 칸이 함께 바뀐다. 스크립트가 막히면 첫 기능이 보인다.
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.tour'), function (o) {
    var all = function (q) { return Array.prototype.slice.call(o.querySelectorAll(q)); };
    var its = all('.t-it'), groups = [its, all('.t-sc img'), all('.t-cap > div'), all('.t-ex > div')], list = o.querySelector('.t-li');
    its.forEach(function (b, i) {
      b.addEventListener('click', function () {
        groups.forEach(function (g) { g.forEach(function (x, j) { x.classList.toggle('on', j === i); }); });
        its.forEach(function (x, j) { x.setAttribute('aria-pressed', String(j === i)); });
        if (list.scrollWidth > list.clientWidth && list.scrollTo) {
          list.scrollTo({ left: list.scrollLeft + b.getBoundingClientRect().left - list.getBoundingClientRect().left - 60, behavior: 'smooth' });
        }
      });
    });
    // 나머지 다섯 화면은 이 자리가 보일 때 미리 받아 누르자마자 바뀌게 한다
    var load = function () { groups[1].forEach(function (x) { x.loading = 'eager'; }); };
    if (!('IntersectionObserver' in window)) return load();
    var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { load(); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(o);
  });
})();
