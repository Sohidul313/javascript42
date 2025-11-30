
const btn = document.querySelector('.btn');
const form = document.querySelector('form');
const overlay = document.querySelector('.overlay');
const cross = document.querySelector('.cross');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    alert("Form submitted!");
});


btn.addEventListener('click', () => {
    overlay.classList.add('active');
});

cross.addEventListener('click', () => {
    overlay.classList.remove('active');
});

window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        overlay.classList.add('active'); 
    }, 3000);
});
