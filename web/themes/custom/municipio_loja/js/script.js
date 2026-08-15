(function () {
  'use strict';

  var currentSlide = 0;
  var slides = document.querySelectorAll('.slide');
  var dots = document.querySelectorAll('.dot');
  var interval;

  if (!slides.length || !dots.length) return;

  function goSlide(n) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = n;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function startSlider() {
    interval = setInterval(function () {
      goSlide((currentSlide + 1) % slides.length);
    }, 4500);
  }

  dots.forEach(function (dot, index) {
    dot.addEventListener('click', function () {
      clearInterval(interval);
      goSlide(index);
      startSlider();
    });
  });

  startSlider();
})();
