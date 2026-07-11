document.addEventListener('DOMContentLoaded', function () {
    var swiper = new Swiper(".heroSwiper", {
        loop: true,
        loopedSlides: 2,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
            reverseDirection: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });
});