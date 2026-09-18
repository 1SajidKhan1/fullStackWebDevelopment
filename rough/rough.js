let btn = document.createElement('button');
let body = document.querySelector('body');
body.append(btn);
btn.textContent = 'Change Color';
btn.addEventListener('click', function () {
  if (this.style.color === 'lightpink') {
    this.style.color = 'black';
    this.style.backgroundColor = 'white';
  } else {
    this.style.backgroundColor = 'darkgreen';
    this.style.color = 'lightpink';
  }
});

let name = document.querySelector('input');
let h2 = document.querySelector('h2');
name.addEventListener('input', function () {
  for (let i = 0; i < name.value.length; i++) {
    if ((name.value[i] >= 'a' && name.value[i] <= 'z') || (name.value[i] >= 'A' && value[i] <= 'Z')) {
      h2.textContent = name.value;
    }
  }
});