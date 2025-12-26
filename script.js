
const countDisplay = document.querySelector(".p p");
const buttons = document.querySelectorAll("button");
let count = 0;
buttons[0].addEventListener("click", () => {
    count++;
    countDisplay.textContent = count;
});
buttons[1].addEventListener("click", () => {
    .2count = 0;
    countDisplay.textContent = count;
});
buttons[2].addEventListener("click", () => {
    count--;
    countDisplay.textContent = count;
});
