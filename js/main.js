// --------------------------------- JavaScript

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  const sections = document.querySelectorAll("section");
  const modalBtns = document.querySelectorAll('.modal_btn');
  const modalXBtn = document.querySelector('.modal_x_btn');
  const modalWrap = document.querySelector('.modal');


  ScrollTrigger.create({
    trigger: ".background_wrap",
    start: "top top",
    end: "bottom bottom",
    snap: 1 / (sections.length - 1),
    duration: 0.1
  }); // scroll_event


  modalBtns.forEach(modalBtn => {
    modalBtn.addEventListener('click', modalOpen);
  });
  modalXBtn.addEventListener('click', modalClose);

  function modalOpen() {
    modalWrap.style.display = 'flex';
  }
  function modalClose() {
    modalWrap.style.display = 'none';
  } // modal_event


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


  let swiper2 = new Swiper(".mySwiper2", {
    navigation: {
      nextEl: ".modal .swiper-button-next",
      prevEl: ".modal .swiper-button-prev",
    },
    loop: true,
    on: {
      slideChange: function() {
        $('.project_gnb li').removeClass('active');
        $('.project_gnb li').eq(this.realIndex).addClass('active');
      },
    },
  }); // modal_swiper




});


// --------------------------------- jQuery
$(function() {




});