/* Lightbox: click a work card to view the full-size before/after image. */
(function () {
  var box   = document.getElementById('lightbox');
  var img   = document.getElementById('lbImg');
  var close = document.getElementById('lbClose');

  function open(src, alt) {
    img.src = src;
    img.alt = alt || '';
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    close.focus();
  }

  function shut() {
    box.hidden = true;
    img.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.card-img').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var inner = btn.querySelector('img');
      open(btn.dataset.src, inner ? inner.alt : '');
    });
  });

  close.addEventListener('click', shut);

  // Click the backdrop (but not the image itself) to close.
  box.addEventListener('click', function (e) {
    if (e.target !== img) shut();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !box.hidden) shut();
  });

  // Keep the footer year current without touching the HTML each January.
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
