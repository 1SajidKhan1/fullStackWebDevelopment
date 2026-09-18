let box = document.querySelector('.box');

box.classList.toggle('backgroundCol');

setInterval(() => {
  box.classList.toggle('backgroundCol');
}, 1000);