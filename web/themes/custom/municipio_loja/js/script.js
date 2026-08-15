(function () {
  'use strict';

  var currentSlide = 0;
  var slides = document.querySelectorAll('.slide');
  var dots = document.querySelectorAll('.dot');

  if (!slides.length || !dots.length) return;

  function goSlide(n) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = n;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  setInterval(function () {
    goSlide((currentSlide + 1) % slides.length);
  }, 4500);
})();
