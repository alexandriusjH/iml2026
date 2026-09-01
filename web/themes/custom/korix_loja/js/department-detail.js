/**
 * KORIX LOJA
 * Página de detalle de departamento.
 *
 * Navegación lateral: resalta la sección visible y aplica
 * desplazamiento suave respetando prefers-reduced-motion.
 */

(function (Drupal, once, drupalSettings) {
  'use strict';

  Drupal.behaviors.korixDepartmentDetail = {
    attach: function attach(context) {
      const nav = once('korix-dept-sidenav', '.korix-dept__sidenav nav', context);
      if (!nav.length) {
        return;
      }

      const links = Array.prototype.slice.call(nav[0].querySelectorAll('a[href^="#"]'));
      if (!links.length) {
        return;
      }

      const sections = links
        .map(function (link) {
          const id = link.getAttribute('href').slice(1);
          return document.getElementById(id) ? { link: link, section: document.getElementById(id) } : null;
        })
        .filter(Boolean);

      if (!sections.length) {
        return;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      sections.forEach(function (entry) {
        entry.link.addEventListener('click', function (event) {
          const target = entry.section;
          if (!target) {
            return;
          }
          event.preventDefault();
          const top = target.getBoundingClientRect().top + window.pageYOffset - 90;
          if (reduced) {
            window.scrollTo(0, top);
          }
          else {
            window.scrollTo({ top: top, behavior: 'smooth' });
          }
          history.replaceState(null, '', '#' + target.id);
        });
      });

      const activeClass = 'is-active';

      if ('IntersectionObserver' in window) {
        const visible = new Set();

        const observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              visible.add(entry.target.id);
            }
            else {
              visible.delete(entry.target.id);
            }

            const currentId = visible.size ? Array.from(visible).pop() : null;

            sections.forEach(function (entry) {
              const isActive = currentId !== null && entry.section.id === currentId;
              entry.link.classList.toggle(activeClass, isActive);
            });
          });
        }, { rootMargin: '-20% 0px -55% 0px', threshold: 0 });

        sections.forEach(function (entry) {
          observer.observe(entry.section);
        });
      }
    }
  };

})(Drupal, window.once, window.drupalSettings);