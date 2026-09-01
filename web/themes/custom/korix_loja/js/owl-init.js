/**
 * Carruseles Korix.
 */
(function ($, Drupal, once) {
  'use strict';

  Drupal.behaviors.korixOwlCarousel = {
    attach(context) {
      once('korix-owl-carousel', '.owl-carousel', context)
        .forEach((element) => {
          const $carousel = $(element);
          const isServicios =
            element.classList.contains('servicios-carousel');
          const isQuickAccess =
            element.classList.contains('quick-access-carousel');

          let options = {
            loop: true,
            margin: 15,
            nav: true,
            dots: false,
            autoplay: true,
            autoplayTimeout: 4000,
            autoplayHoverPause: true,
            smartSpeed: 450,
            responsive: {
              0: { items: 1 },
              576: { items: 2 },
              768: { items: 3 },
              992: { items: 4 },
              1200: { items: 5 }
            }
          };

          if (isServicios) {
            options.nav = false;
            options.dots = true;
            options.margin = 18;
            options.slideBy = 1;
            options.autoplay = true;
            options.autoplayHoverPause = false;
            options.autoplayTimeout = 3200;
            options.smartSpeed = 500;
            options.responsive = {
              0: { items: 1 },
              480: { items: 2 },
              768: { items: 3 },
              992: { items: 4 },
              1200: { items: 5 }
            };
          }

          const isEmpresas =
            element.classList.contains('empresas-carousel');

          if (isEmpresas) {
            options = {
              loop: false,
              rewind: true,
              margin: 10,
              nav: true,
              dots: true,
              autoplay: true,
              autoplayTimeout: 5000,
              autoplayHoverPause: true,
              smartSpeed: 450,
              responsive: {
                0: {
                  items: 1
                },
                480: {
                  items: 2
                },
                768: {
                  items: 3
                },
                992: {
                  items: 4
                },
                1200: {
                  items: 6
                }
              }
            };
          }

          if (isQuickAccess) {
            options.loop = true;
            options.margin = 22;
            options.nav = true;
            options.dots = false;
            options.slideBy = 1;
            options.autoplay = true;
            options.autoplayTimeout = 3000;
            options.autoplayHoverPause = false;
            options.smartSpeed = 500;
            options.navText = [
              '<span aria-hidden="true">‹</span>',
              '<span aria-hidden="true">›</span>'
            ];
            options.responsive = {
              0: {
                items: 1,
                margin: 12
              },
              576: {
                items: 2,
                margin: 14
              },
              992: {
                items: 3,
                margin: 18
              },
              1200: {
                items: 3,
                margin: 22
              }
            };
          }

          $carousel.owlCarousel(options);
        });
    }
  };
})(jQuery, Drupal, once);
