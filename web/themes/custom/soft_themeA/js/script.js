/**
 * Hero Slider + Data-BG + Nav Toggle
 * Tema Soft Theme A
 */

(function (Drupal, once) {

  Drupal.behaviors.softThemeHero = {
    attach: function (context) {
      // ============================================
      // MODULE: DATA-BG → background-image
      // ============================================
      once('softThemeBg', '[data-bg]', context)
        .forEach(function (el) {
          el.style.backgroundImage =
            'url(' + el.getAttribute('data-bg') + ')';
        });
      // ============================================
      // MODULE: HERO SLIDER
      // ============================================
      once('softThemeHeroSlider', '.hero-slider', context)
        .forEach(function (hero) {
          var currentSlide = 0;
          var slides =
            hero.querySelectorAll('.slide');
          var dots =
            hero.querySelectorAll('.dot');
          if (!slides.length || !dots.length) {
            return;
          }
          function goSlide(index) {
            slides[currentSlide]
              .classList
              .remove('active');
            dots[currentSlide]
              .classList
              .remove('active');
            currentSlide = index;
            slides[currentSlide]
              .classList
              .add('active');
            dots[currentSlide]
              .classList
              .add('active');
          }
          // Expose goSlide globally for dot clicks
          hero.goSlide = goSlide;
          // Event delegation for dot clicks
          hero.addEventListener('click', function (e) {
            var dot = e.target.closest('.dot');
            if (dot) {
              var idx = parseInt(dot.getAttribute('data-slide-index'), 10);
              if (!isNaN(idx)) {
                goSlide(idx);
              }
            }
          });
          setInterval(function () {
            goSlide(
              (currentSlide + 1) % slides.length
            );
          }, 4500);
        });
      // ============================================
      // MODULE: NAV TOGGLE (Mobile)
      // ============================================
      once('softThemeNavToggle', '.nav-toggle', context)
        .forEach(function (btn) {
          btn.addEventListener('click', function () {
            var nav = btn.closest('.nav-inner');
            var menu = nav.querySelector('.menu');
            var login = nav.querySelector('.nav-login');
            var expanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', !expanded);
            if (menu) { menu.classList.toggle('is-active'); }
            if (login) { login.classList.toggle('is-active'); }
          });
        });
      // ============================================
      // MODULE: STICKY NAVBAR SCROLL
      // ============================================
      once('softThemeScroll', '.block--navigation', context)
        .forEach(function (nav) {
          var el = nav.querySelector('nav');
          if (!el) { return; }
          window.addEventListener('scroll', function () {
            if (window.scrollY > 60) {
              el.classList.add('scrolled');
            } else {
              el.classList.remove('scrolled');
            }
          });
        });
    }
  };
})(Drupal, once);
