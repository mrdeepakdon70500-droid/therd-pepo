const footer = document.querySelector('.footer');
const showbtn = document.querySelector('.showbtn')
const boxes = document.querySelectorAll('.box');
const resetbtn = document.querySelector('.resetbtn')
const score = document.querySelector('.score')
let newscore=0;

boxes.forEach(box => {
    box.addEventListener('click', () => {
        boxes.forEach(b => b.classList.remove('click'))
        box.classList.add('click');
    })
})


resetbtn.addEventListener('click', () => {
    score.textContent=newscore;
})

showbtn.addEventListener('click', () => {
    footer.classList.toggle("action");
});