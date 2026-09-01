(function ($, Drupal, once) {
  'use strict';

  Drupal.behaviors.korixQuickAccessCarousel = {
    attach(context) {
      once(
        'korix-quick-access-carousel',
        '.quick-access-carousel',
        context
      ).forEach(function (element) {

        const $carousel = $(element);

        if ($carousel.hasClass('owl-loaded')) {
          return;
        }

        $carousel.owlCarousel({
          items: 3,
          margin: 22,
          loop: false,
          nav: true,
          dots: false,
          autoplay: false,
          smartSpeed: 450,
          navText: [
            '<span aria-hidden="true">‹</span>',
            '<span aria-hidden="true">›</span>'
          ],
          responsive: {
            0: {
              items: 1,
              margin: 14
            },
            640: {
              items: 2,
              margin: 18
            },
            1024: {
              items: 3,
              margin: 22
            }
          }
        });

      });
    }
  };

})(jQuery, Drupal, once);
