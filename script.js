// Seleciona elementu sira
const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.nav-menu');

// Bainhira klik iha hamburger menu
menu.addEventListener('click', function() {
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
});

// Bainhira klik tiha ligasaun (link) ida, taka fali menu ne'e
document.querySelectorAll('.nav-menu li a').forEach(n => n.addEventListener('click', () => {
    menu.classList.remove('is-active');
    menuLinks.classList.remove('active');
}));