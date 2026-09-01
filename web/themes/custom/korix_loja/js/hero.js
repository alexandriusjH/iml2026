/**
 * ============================================================
 * KORIX LOJA
 * HERO SLIDER — NUEVA PORTADA
 *
 * Hero administrado completamente desde Drupal.
 *
 * - Cantidad dinámica de slides
 * - Dots dinámicos
 * - Contador dinámico
 * - Navegación anterior / siguiente
 * - Autoplay cada 6 segundos
 * - Pausa al interactuar
 * - Compatible con Drupal behaviors
 *
 * Autor: Alexander Herrera
 * Marca: Korix
 * ============================================================
 */

(function (Drupal, once) {
  'use strict';


  Drupal.behaviors.korixHeroSlider = {

    attach(context) {

      once(
        'korix-hero-slider',
        '[data-korix-hero]',
        context
      ).forEach((slider) => {


        /* ====================================================
           ELEMENTOS
           ==================================================== */

        const slides = Array.from(
          slider.querySelectorAll('.hero-slide')
        );

        const previousButton =
          slider.querySelector(
            '.hero-nav__arrow--prev'
          );

        const nextButton =
          slider.querySelector(
            '.hero-nav__arrow--next'
          );

        const currentCounter =
          slider.querySelector(
            '.hero-nav__current'
          );

        const totalCounter =
          slider.querySelector(
            '.hero-nav__total'
          );

        const dotsContainer =
          slider.querySelector(
            '[data-hero-dots]'
          );


        /* ====================================================
           VALIDACIÓN
           ==================================================== */

        if (!slides.length) {
          return;
        }


        /* ====================================================
           ESTADO
           ==================================================== */

        let currentIndex = 0;

        let autoplay = null;

        const AUTOPLAY_TIME = 6000;


        /* ====================================================
           UTILIDADES
           ==================================================== */

        function formatNumber(number) {

          return String(number).padStart(
            2,
            '0'
          );

        }


        /* ====================================================
           CREAR DOTS DESDE LOS SLIDES REALES DE DRUPAL
           ==================================================== */

        const dots = [];

        if (dotsContainer) {

          dotsContainer.innerHTML = '';

          slides.forEach(
            (slide, index) => {

              const dot =
                document.createElement('button');

              dot.type = 'button';

              dot.className =
                'hero-dot';

              dot.dataset.heroDot =
                String(index);

              dot.setAttribute(
                'role',
                'tab'
              );

              dot.setAttribute(
                'aria-label',
                Drupal.t(
                  'Mostrar slide @number',
                  {
                    '@number': index + 1
                  }
                )
              );

              dot.setAttribute(
                'aria-selected',
                'false'
              );

              dotsContainer.appendChild(dot);

              dots.push(dot);

            }
          );

        }


        /* ====================================================
           CONTADOR
           ==================================================== */

        function updateCounter() {

          if (currentCounter) {

            currentCounter.textContent =
              formatNumber(
                currentIndex + 1
              );

          }

          if (totalCounter) {

            totalCounter.textContent =
              formatNumber(
                slides.length
              );

          }

        }


        /* ====================================================
           MOSTRAR SLIDE
           ==================================================== */

        function showSlide(index) {

          if (index < 0) {

            index =
              slides.length - 1;

          }

          if (index >= slides.length) {

            index = 0;

          }


          slides.forEach(
            (slide, slideIndex) => {

              const active =
                slideIndex === index;

              slide.classList.toggle(
                'is-active',
                active
              );

              slide.setAttribute(
                'aria-hidden',
                active
                  ? 'false'
                  : 'true'
              );

            }
          );


          dots.forEach(
            (dot, dotIndex) => {

              const active =
                dotIndex === index;

              dot.classList.toggle(
                'is-active',
                active
              );

              dot.setAttribute(
                'aria-selected',
                active
                  ? 'true'
                  : 'false'
              );

              dot.tabIndex =
                active
                  ? 0
                  : -1;

            }
          );


          currentIndex = index;

          updateCounter();

        }


        /* ====================================================
           SIGUIENTE
           ==================================================== */

        function nextSlide() {

          showSlide(
            currentIndex + 1
          );

        }


        /* ====================================================
           ANTERIOR
           ==================================================== */

        function previousSlide() {

          showSlide(
            currentIndex - 1
          );

        }


        /* ====================================================
           AUTOPLAY
           ==================================================== */

        function stopAutoplay() {

          if (!autoplay) {
            return;
          }

          window.clearInterval(
            autoplay
          );

          autoplay = null;

        }


        function startAutoplay() {

          stopAutoplay();

          if (slides.length <= 1) {
            return;
          }

          autoplay =
            window.setInterval(
              nextSlide,
              AUTOPLAY_TIME
            );

        }


        /* ====================================================
           FLECHA ANTERIOR
           ==================================================== */

        if (previousButton) {

          previousButton.addEventListener(
            'click',
            () => {

              previousSlide();

              startAutoplay();

            }
          );

        }


        /* ====================================================
           FLECHA SIGUIENTE
           ==================================================== */

        if (nextButton) {

          nextButton.addEventListener(
            'click',
            () => {

              nextSlide();

              startAutoplay();

            }
          );

        }


        /* ====================================================
           DOTS
           ==================================================== */

        dots.forEach(
          (dot) => {

            dot.addEventListener(
              'click',
              () => {

                const index =
                  Number.parseInt(
                    dot.dataset.heroDot,
                    10
                  );

                if (
                  Number.isNaN(index)
                ) {
                  return;
                }

                showSlide(index);

                startAutoplay();

              }
            );

          }
        );


        /* ====================================================
           TECLADO
           ==================================================== */

        slider.addEventListener(
          'keydown',
          (event) => {

            if (
              event.key === 'ArrowLeft'
            ) {

              previousSlide();

              startAutoplay();

            }

            if (
              event.key === 'ArrowRight'
            ) {

              nextSlide();

              startAutoplay();

            }

          }
        );


        /* ====================================================
           PAUSA AL INTERACTUAR
           ==================================================== */

        slider.addEventListener(
          'mouseenter',
          stopAutoplay
        );


        slider.addEventListener(
          'mouseleave',
          startAutoplay
        );


        slider.addEventListener(
          'focusin',
          stopAutoplay
        );


        slider.addEventListener(
          'focusout',
          (event) => {

            if (
              slider.contains(
                event.relatedTarget
              )
            ) {
              return;
            }

            startAutoplay();

          }
        );


        /* ====================================================
           VISIBILIDAD DE PESTAÑA
           ==================================================== */

        document.addEventListener(
          'visibilitychange',
          () => {

            if (
              document.hidden
            ) {

              stopAutoplay();

              return;

            }

            startAutoplay();

          }
        );


        /* ====================================================
           INICIALIZACIÓN
           ==================================================== */

        showSlide(0);

        startAutoplay();

      });

    }

  };


  /**
   * ==========================================================
   * SCROLL TO TOP
   * ==========================================================
   */

  Drupal.behaviors.korixScrollTop = {

    attach(context) {

      once(
        'korix-scroll-top',
        '[data-scroll-top]',
        context
      ).forEach((button) => {

        window.addEventListener(
          'scroll',
          () => {

            if (
              window.scrollY > 400
            ) {

              button.classList.add(
                'is-visible'
              );

            }
            else {

              button.classList.remove(
                'is-visible'
              );

            }

          }
        );


        button.addEventListener(
          'click',
          () => {

            window.scrollTo({
              top: 0,
              behavior: 'smooth'
            });

          }
        );

      });

    }

  };


  /**
   * ==========================================================
   * DEPARTMENT SEARCH
   * ==========================================================
   */

  Drupal.behaviors.korixDeptoSearch = {

    attach(context) {

      once(
        'korix-depto-search',
        '.korix-search__input',
        context
      ).forEach((input) => {

        const section =
          input.closest(
            '.korix-departamentos'
          );

        if (!section) {
          return;
        }


        const cards = Array.from(
          section.querySelectorAll(
            '.depto-card'
          )
        );


        input.addEventListener(
          'input',
          () => {

            const query =
              input.value
                .toLowerCase()
                .trim();


            cards.forEach(
              (card) => {

                const name =
                  card
                    .querySelector(
                      '.depto-card__name'
                    )
                    ?.textContent
                    .toLowerCase() || '';


                card.style.display =
                  !query ||
                  name.includes(query)
                    ? ''
                    : 'none';

              }
            );

          }
        );

      });

    }

  };


})(Drupal, once);