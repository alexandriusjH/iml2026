/**
 * ============================================================
 * KORIX LOJA
 * Navegación responsive Superfish
 *
 * Autor: Alexander Herrera
 * Marca: Korix
 * ============================================================
 */

(function (Drupal, once) {
  'use strict';

  Drupal.behaviors.korixSuperfishNavigation = {
    attach(context) {
      once(
        'korix-superfish-navigation',
        '#primary-navigation',
        context
      ).forEach((navigation) => {
        const menuBlock = navigation.querySelector(
          '#block-korix-loja-superfish-main'
        );

        const menu = navigation.querySelector(
          '#superfish-main'
        );

        if (!menuBlock || !menu) {
          return;
        }

        const button =
          document.createElement('button');

        button.type = 'button';

        button.className =
          'korix-mobile-menu-toggle';

        button.setAttribute(
          'aria-label',
          'Abrir menú'
        );

        button.setAttribute(
          'aria-expanded',
          'false'
        );

        button.innerHTML = `
          <span
            class="korix-mobile-menu-toggle__lines"
            aria-hidden="true"
          >
            <span></span>
          </span>
        `;

        navigation.insertBefore(
          button,
          menuBlock
        );


        button.addEventListener(
          'click',
          () => {
            const open =
              menuBlock.classList.toggle(
                'is-open'
              );

            button.classList.toggle(
              'is-open',
              open
            );

            button.setAttribute(
              'aria-expanded',
              open ? 'true' : 'false'
            );

            button.setAttribute(
              'aria-label',
              open
                ? 'Cerrar menú'
                : 'Abrir menú'
            );
          }
        );


        menu
          .querySelectorAll(
            ':scope > li.menuparent'
          )
          .forEach((item) => {
            const link =
              item.querySelector(
                ':scope > a'
              );

            const submenu =
              item.querySelector(
                ':scope > ul'
              );

            if (!link || !submenu) {
              return;
            }

            link.addEventListener(
              'click',
              (event) => {
                if (
                  window.innerWidth > 767
                ) {
                  return;
                }

                const open =
                  item.classList.contains(
                    'is-submenu-open'
                  );

                if (!open) {
                  event.preventDefault();

                  item.classList.add(
                    'is-submenu-open'
                  );

                  link.setAttribute(
                    'aria-expanded',
                    'true'
                  );
                }
              }
            );
          });


        document.addEventListener(
          'click',
          (event) => {
            if (
              window.innerWidth > 767
            ) {
              return;
            }

            if (
              navigation.contains(
                event.target
              )
            ) {
              return;
            }

            closeMenu();
          }
        );


        document.addEventListener(
          'keydown',
          (event) => {
            if (
              event.key !== 'Escape'
            ) {
              return;
            }

            closeMenu();

            button.focus();
          }
        );


        window.addEventListener(
          'resize',
          () => {
            if (
              window.innerWidth > 767
            ) {
              closeMenu();
            }
          }
        );


        function closeMenu() {
          menuBlock.classList.remove(
            'is-open'
          );

          button.classList.remove(
            'is-open'
          );

          button.setAttribute(
            'aria-expanded',
            'false'
          );

          button.setAttribute(
            'aria-label',
            'Abrir menú'
          );

          menu
            .querySelectorAll(
              '.is-submenu-open'
            )
            .forEach((item) => {
              item.classList.remove(
                'is-submenu-open'
              );

              const link =
                item.querySelector(
                  ':scope > a'
                );

              if (link) {
                link.setAttribute(
                  'aria-expanded',
                  'false'
                );
              }
            });
        }
      });
    }
  };
})(Drupal, once);