const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal_img');
const closeBtn = document.getElementsByClassName('close')[0];

document.querySelectorAll('.gallery_item .hover_box').forEach((imgBox, index) => {

  imgBox.addEventListener('click', () => {
    const boxImg = document.querySelectorAll('.gallery_img')[index];
    modal.style.display = 'block';
    modalImg.src = boxImg.src;
  });
  modalImg.onload = () => {
    modal.scrollTop = 0;
  };


});

closeBtn.onclick = function() {
  modal.style.display = "none";
  modal.scrollTop = 0;
};
