/**
 * OwlCarousel Initialization
 * Tema Soft Theme A
 */
(function (Drupal, once) {
  Drupal.behaviors.softThemeOwlCarousel = {
    attach: function (context) {
      once('softThemeOwl', '.owl-carousel', context).forEach(function (el) {
        jQuery(el).owlCarousel({
          loop: true,
          margin: 15,
          nav: true,
          dots: false,
          autoplay: true,
          autoplayTimeout: 4000,
          autoplayHoverPause: true,
          responsive: {
            0: { items: 1 },
            576: { items: 2 },
            768: { items: 3 },
            992: { items: 4 },
            1200: { items: 5 },
          },
        });
      });
    },
  };
})(Drupal, once);
