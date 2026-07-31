const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const bars = document.querySelector(".fa-bars");

hamburger.addEventListener('click',()=>{
        const isOpen = menu.classList.toggle('mobile-list-active');
        bars.classList.toggle('fa-bars', !isOpen);
        bars.classList.toggle('fa-xmark', isOpen);
        hamburger.setAttribute('aria-expanded', isOpen);
        hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});
