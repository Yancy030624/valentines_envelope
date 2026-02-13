onload = () => {
    document.body.classList.remove("container");
  };

const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const wrapper = document.querySelector(".wrapper");
const letter = document.querySelector(".letter");

openBtn.addEventListener("click", () => {
  wrapper.classList.add("open");
  letter.style.transform = "translateY(-50px)"; // opens the envelope
  openBtn.style.display = "none";
  closeBtn.style.display = "inline-block";
});

closeBtn.addEventListener("click", () => {
  wrapper.classList.remove("open");
  letter.style.transform = "translateY(0)";
  openBtn.style.display = "inline-block";
  closeBtn.style.display = "none";
});
setTimeout(() => {
  wrapper.classList.add("open");
  openBtn.style.display = "none";
  closeBtn.style.display = "inline-block";
}, 3000);
