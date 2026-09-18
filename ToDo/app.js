let body = document.querySelector('body');
let input = document.querySelector('input');
let submitBtn = document.querySelector('button');
let taskList = document.querySelector('ul');

submitBtn.addEventListener('click', function () {
  let task = document.createElement('li');
  task.textContent = input.value;
  taskList.append(task);
  input.value = "";

  let delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.classList.add('deleteBtn');
  task.append(delBtn);
});

// let deleteBtn = document.querySelectorAll('.deleteBtn');
// let tasks = document.querySelectorAll('taskList li');
// for (let i = 0; i < deleteBtn.length; i++) {
//   deleteBtn[i].addEventListener('click', function () {
//     let par = deleteBtn[i].parentElement;
//     par.remove();
//   });
// }

taskList.addEventListener('click', function (event) {
  console.log(event.target.nodeName);
  if (event.target.nodeName === 'BUTTON') {
    event.target.parentElement.remove();
  }
});