var swiper = new Swiper(".swiper", { 
    spaceBetween: 20,
    mousewheel: true,     
    keyboard: true,
    slidesPerView: 1,
    breakpoints: {
      1200: {
        slidesPerView: 2,
      },
    }
});
// if i would ever add swiper in here - this is why it is lying here
