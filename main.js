'use strict';

const ol = document.querySelector("#me-photo ol");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

let index = 0; // 現在の写真番号
const total = ol.children.length;

function updateSlide() {
  ol.style.transform = `translateX(${-index * 100}%)`;
}

next.addEventListener("click", () => {
  index = (index + 1) % total; // 最後まで行ったら先頭へ
  updateSlide();
});

prev.addEventListener("click", () => {
  index = (index - 1 + total) % total; // 最初から戻ったら最後へ
  updateSlide();
});
