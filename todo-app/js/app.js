// todo-app/js/app.js — by M. Cengimbo
// Small to-do app using localStorage
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');


const STORAGE_KEY = 'mc_todos_v1';
let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');


function save() {
localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}


function render() {
list.innerHTML = '';
todos.forEach((t, i) => {
const li = document.createElement('li');
li.textContent = t.text;
li.tabIndex = 0;


const del = document.createElement('button');
del.textContent = 'Delete';
del.addEventListener('click', () => { todos.splice(i,1); save(); render(); });


li.appendChild(del);
list.appendChild(li);
});
}


form.addEventListener('submit', (e) => {
e.preventDefault();
const text = input.value.trim();
if(!text) return;
todos.push({text});
input.value = '';
save(); render();
});


render();