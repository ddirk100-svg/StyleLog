(function () {
  if (typeof gtag !== 'function') return;

  if (!sessionStorage.getItem('stylelog_landing_view')) {
    gtag('event', 'landing_view', {
      page_location: window.location.href
    });
    sessionStorage.setItem('stylelog_landing_view', '1');
  }

  document.addEventListener(
    'click',
    function (e) {
      const link = e.target.closest('a[data-cta-location]');
      if (!link) return;
      gtag('event', 'cta_signup_click', {
        cta_location: link.getAttribute('data-cta-location')
      });
    },
    { passive: true }
  );

  function markScreenShots(root) {
    root.querySelectorAll('.lp-hero__screen-shot, .lp-solution__screen-shot').forEach(function (img) {
      function apply() {
        if (img.naturalWidth > 0) {
          var wrap = img.closest('.lp-app-preview, .lp-hero__visual');
          if (wrap) wrap.classList.add('has-screen-shot');
        }
      }
      if (img.complete) apply();
      else img.addEventListener('load', apply, { once: true });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      markScreenShots(document);
    });
  } else {
    markScreenShots(document);
  }
})();