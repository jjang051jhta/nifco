const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");
const btnAll = document.querySelector(".btn-all");

//gnb에 마우스 올라갔을때 header에 클래스 on을 붙이고 내려갔을때 on 떼기
gnb.addEventListener("mouseenter", () => {
  header.classList.add("active");
});
gnb.addEventListener("mouseleave", () => {
  header.classList.remove("active");
});
btnAll.addEventListener("click", () => {
  gnb.classList.toggle("active");
});
