/**
 * ============================================================
 * KORIX LOJA
 * UTILIDADES — NUEVA PORTADA
 *
 * Solo funcionalidades que NO están en hero.js o navigation.js.
 *
 * Autor: Alexander Herrera
 * Marca: Korix
 * ============================================================
 */

(function (Drupal, once) {
  'use strict';

  Drupal.behaviors.korixUtilities = {
    attach(context) {

      // ==========================================
      // MODULE: DATA-BG → background-image
      // ==========================================
      once('korixBg', '[data-bg]', context)
        .forEach(function (el) {
          el.style.backgroundImage =
            'url(' + el.getAttribute('data-bg') + ')';
        });

      // ==========================================
      // MODULE: STICKY NAVBAR SCROLL
      // ==========================================
      once('korixStickyNav', '.korix-header', context)
        .forEach(function (header) {
          window.addEventListener('scroll', function () {
            if (window.scrollY > 60) {
              header.classList.add('is-scrolled');
            } else {
              header.classList.remove('is-scrolled');
            }
          });
        });
    }
  };

})(Drupal, once);
