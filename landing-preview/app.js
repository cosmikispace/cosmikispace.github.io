// CosMiKi Space — landing behaviour (no dependencies)
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Carousel arrows: scroll the matching row by ~80% of its width
  document.querySelectorAll('[data-scroll]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var row = document.getElementById('carousel-' + btn.dataset.scroll);
      if (!row) return;
      var dir = Number(btn.dataset.dir) || 1;
      row.scrollBy({ left: dir * row.clientWidth * 0.8, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  // Booking-button clicks → analytics, if present (GA4 gtag or Meta Pixel)
  document.querySelectorAll('[data-track]').forEach(function (el) {
    el.addEventListener('click', function () {
      var name = el.dataset.track;
      if (typeof window.gtag === 'function') window.gtag('event', 'book_click', { placement: name });
      if (typeof window.fbq === 'function') window.fbq('trackCustom', 'BookClick', { placement: name });
    });
  });

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
