/**
 * @file
 * KORIX LOJA - Filtro de autoridades (Concejo Cantonal).
 *
 * Filtra en cliente las tarjetas de concejales por nombre o cargo.
 * Sin recarga de página. Insensible a mayúsculas y a acentos.
 *
 * Marca: Korix
 */

(function (Drupal, once) {
  'use strict';

  /**
   * Normaliza texto: minúsculas y sin tildes.
   *
   * @param {string} value
   *   Texto a normalizar.
   *
   * @return {string}
   *   Texto normalizado para comparar.
   */
  function normalize(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  Drupal.behaviors.korixAuthoritiesFilter = {
    attach: function (context) {
      var input = once(
        'korix-authorities-filter',
        document.querySelector('.korix-authorities__filter-input'),
        context
      );

      if (!input.length) {
        return;
      }

      input = input[0];

      var grid = document.querySelector('[data-korix-filter-grid]');
      var empty = document.querySelector('[data-korix-filter-empty]');

      if (!grid) {
        return;
      }

      var cards = Array.prototype.slice.call(
        grid.querySelectorAll('.korix-authority--teaser')
      );

      function applyFilter() {
        var query = normalize(input.value);
        var visible = 0;

        cards.forEach(function (card) {
          var haystack = normalize(card.textContent);
          var show = query === '' || haystack.indexOf(query) !== -1;
          card.hidden = !show;
          if (show) {
            visible += 1;
          }
        });

        if (empty) {
          empty.hidden = visible !== 0;
        }

        // Indica a tecnologías asistivas que el resultado cambió.
        if (grid) {
          grid.setAttribute('aria-busy', 'false');
        }
      }

      input.addEventListener('input', applyFilter);
    }
  };

})(Drupal, once);
