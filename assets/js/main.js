(function() {
    'use strict';

    // 年份
    var yearEl = document.getElementById('year');
    if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

    // 轮播
    var carousel = document.querySelector('.carousel');
    if (!carousel) return;

    var slides = Array.prototype.slice.call(carousel.querySelectorAll('.slide'));
    var dots = Array.prototype.slice.call(carousel.querySelectorAll('.dot'));
    var prevBtn = carousel.querySelector('[data-action="prev"]');
    var nextBtn = carousel.querySelector('[data-action="next"]');
    var activeIndex = 0;
    var timerId = null;
    var INTERVAL = 4000;

    function setActive(nextIndex) {
        if (nextIndex === activeIndex) return;
        slides[activeIndex].classList.remove('is-active');
        dots[activeIndex].classList.remove('is-active');
        activeIndex = (nextIndex + slides.length) % slides.length;
        slides[activeIndex].classList.add('is-active');
        dots[activeIndex].classList.add('is-active');
    }

    function go(delta) { setActive(activeIndex + delta); }

    function start() {
        stop();
        timerId = setInterval(function() { go(1); }, INTERVAL);
    }

    function stop() { if (timerId) { clearInterval(timerId);
            timerId = null; } }

    // 事件
    if (prevBtn) prevBtn.addEventListener('click', function() { go(-1);
        start(); });
    if (nextBtn) nextBtn.addEventListener('click', function() { go(1);
        start(); });
    dots.forEach(function(dot, i) {
        dot.addEventListener('click', function() {
            setActive(i);
            start();
        });
    });

    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);

    // 初始
    slides[0] && slides[0].classList.add('is-active');
    dots[0] && dots[0].classList.add('is-active');
    start();
})();