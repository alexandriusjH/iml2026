(function (Drupal, once) {
  'use strict';

  Drupal.behaviors.korixTramitesPage = {
    attach: function (context) {
      once('korix-tramites-view', '.korix-tramites-page', context).forEach(function (page) {

        const results = page.querySelector('[data-tramites-results]');
        const buttons = page.querySelectorAll('[data-tramites-view]');

        if (!results || !buttons.length) {
          return;
        }

        function apply(mode) {
          buttons.forEach(function (item) {
            item.classList.toggle('is-active', item.dataset.tramitesView === mode);
          });
          results.classList.toggle('is-grid', mode === 'grid');
        }

        let saved = null;
        try {
          saved = window.localStorage.getItem('korix-tramites-view');
        }
        catch (e) {
          saved = null;
        }

        if (saved === 'grid' || saved === 'list') {
          apply(saved);
        }
        else {
          apply('list');
        }

        buttons.forEach(function (button) {
          button.addEventListener('click', function () {
            const mode = button.dataset.tramitesView;
            apply(mode);
            try {
              window.localStorage.setItem('korix-tramites-view', mode);
            }
            catch (e) {
              // Almacenamiento no disponible; la vista cambia igualmente.
            }
          });
        });

      });
    }
  };

})(Drupal, once);