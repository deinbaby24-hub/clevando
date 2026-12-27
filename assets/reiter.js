/* Reiter: aktiven Reiter sichtbar halten und "Vergleich" markieren, wenn der Vergleich im Bild ist */
(function () {
  var leiste = document.querySelector('.reiter'), ziel = document.getElementById('buchen');
  if (!leiste) return;
  function zeigen() {
    var a = leiste.querySelector(leiste.classList.contains('dort') ? '.verg' : '[aria-current]');
    if (a) leiste.scrollTo({ left: a.offsetLeft - (leiste.clientWidth - a.offsetWidth) / 2 });
  }
  if (ziel && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      leiste.classList.toggle('dort', e[e.length - 1].isIntersecting);
      zeigen();
    }, { rootMargin: '-45% 0px -54% 0px' }).observe(ziel);
  }
  addEventListener('reiter', zeigen);
  zeigen();
})();

/* Hacks nach Thema filtern */
(function () {
  var knoepfe = document.querySelectorAll('[data-filter]');
  [].forEach.call(knoepfe, function (k) {
    k.addEventListener('click', function () {
      [].forEach.call(knoepfe, function (x) { x.setAttribute('aria-pressed', String(x === k)); });
      [].forEach.call(document.querySelectorAll('.hacks [data-art]'), function (li) {
        li.hidden = !!k.dataset.filter && li.dataset.art !== k.dataset.filter;
      });
    });
  });
})();
