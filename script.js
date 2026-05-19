'use strict'

const btn = document.querySelector('.hamburger');
const menuContent = document.querySelector('.menu');

btn.addEventListener('click', () => {
  btn.classList.toggle('active');
  menuContent.classList.toggle('active');
});