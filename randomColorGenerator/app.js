let body = document.querySelector('body');
let btn = document.querySelector('button');
let div = document.querySelector('div');
let p = document.querySelector('p');

btn.addEventListener('click', () => {
  let randomNumber1 = Math.floor(Math.random() * 255);
  let randomNumber2 = Math.floor(Math.random() * 255);
  let randomNumber3 = Math.floor(Math.random() * 255);

  let color = `rgb(${randomNumber1}, ${randomNumber2}, ${randomNumber3})`
  p.textContent = color;
  div.style.backgroundColor = color;
});