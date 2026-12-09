/* =========================================================
   shared.js — behavior used on every page of the portfolio.
   Load it right after jQuery and before the page's own script:
   <script src="shared.js"></script>      (pages in the main folder)
   <script src="../shared.js"></script>   (pages in Case_studies/)
   ========================================================= */

/* ---------- Phone menu (☰) ----------
   On screens 700px wide or narrower, the nav links are swapped for a menu
   button. Tapping it drops down a panel with About, Work and Contact.
   The panel holds copies of the nav buttons, so each page's own click
   code (and data-href) works on them too. */
$(function () {
  var $nav = $('.nav').first();
  if (!$nav.length) return;

  var $btn = $(
    '<button type="button" class="nav__menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav-panel">' +
      '<span></span><span></span><span></span>' +
    '</button>'
  );

  var $panel = $('<div class="nav__panel" id="nav-panel" hidden></div>');
  $nav.find('.nav__links .nav-btn, .nav__contact').each(function () {
    $(this).clone()
      .removeClass('nav__contact')
      .addClass('nav__panel-link')
      .appendTo($panel);
  });

  $nav.append($btn, $panel);

  function setOpen(open) {
    $nav.toggleClass('is-menu-open', open);
    $panel.prop('hidden', !open);
    $btn.attr({
      'aria-expanded': open ? 'true' : 'false',
      'aria-label': open ? 'Close menu' : 'Open menu'
    });
  }

  $btn.on('click', function (e) {
    e.stopPropagation();
    setOpen(!$nav.hasClass('is-menu-open'));
  });

  // Tapping a link or anywhere outside the panel closes it
  $panel.on('click', '.nav-btn', function () { setOpen(false); });
  $(document).on('click', function (e) {
    if ($nav.hasClass('is-menu-open') && !$(e.target).closest('.nav__panel').length) setOpen(false);
  });
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && $nav.hasClass('is-menu-open')) { setOpen(false); $btn.trigger('focus'); }
  });

  // Close it if the screen is widened past phone size
  $(window).on('resize', function () {
    if (window.innerWidth > 700 && $nav.hasClass('is-menu-open')) setOpen(false);
  });
});
