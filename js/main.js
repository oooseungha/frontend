// --------------------------------- JavaScript

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  const sections = document.querySelectorAll("section");
  const modalBtns = document.querySelectorAll('.modal_btn');
  const modalXBtn = document.querySelector('.modal_x_btn');
  const modalWrap = document.querySelector('.modal');
  const modalContent = document.querySelectorAll('.project')
  const modalSwiper = new Swiper(".mySwiper2", {
    navigation: {
      nextEl: ".modal .swiper-button-next",
      prevEl: ".modal .swiper-button-prev",
    },
    loop: true,
  });

  ScrollTrigger.create({
    trigger: ".background_wrap",
    start: "top top",
    end: "bottom bottom",
    snap: 1 / (sections.length - 1),
    duration: 0.1
  }); // scroll_event

  modalBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      modalWrap.style.display = 'flex';
      modalSwiper.update();
      modalSwiper.slideTo(index);
    });
  });

  modalXBtn.addEventListener('click', () => {
    modalWrap.style.display = 'none';
  });


  let swiper1 = new Swiper(".mySwiper1", {
    navigation: {
      nextEl: ".mySwiper1 .swiper-button-next",
      prevEl: ".mySwiper1 .swiper-button-prev",
    },
    loop: true,
    on: {
      slideChange: function() {
        $('.project_gnb li').removeClass('active');
        $('.project_gnb li').eq(this.realIndex).addClass('active');
      },
    },
  }); // swiper

  document.querySelectorAll('.project_gnb li').forEach((li, index) => {
    li.addEventListener('click', () => {
      swiper1.slideToLoop(index);
    })
  }); // index_swiper_event

});


// --------------------------------- jQuery
$(function() {




});