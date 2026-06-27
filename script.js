let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const itemsLeft = document.getElementById('items-left');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clear-completed');

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function render() {

  list.innerHTML = '';
  let filtered = todos;

  if (currentFilter === 'active') 
    filtered = todos.filter(t => !t.completed);
  if (currentFilter === 'completed') 
    filtered = todos.filter(t => t.completed);

  if (filtered.length === 0) {
    emptyState.classList.remove('d-none');
  } 
  else {
    emptyState.classList.add('d-none');
  }

  filtered.forEach(todo => {

    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.completed ? ' completed' : '');

    li.innerHTML = `
      <div class="todo-check ${todo.completed ? 'checked' : ''}" data-id="${todo.id}">
        ${todo.completed ? '<i class="fa-solid fa-check fa-xs"></i>' : ''}
      </div>
      <span class="todo-text" data-id="${todo.id}">${escapeHtml(todo.text)}</span>
      <button class="delete-btn" data-id="${todo.id}"><i class="fa-solid fa-trash"></i></button>
    `;

    list.appendChild(li);
  });

  const remaining = todos.filter(t => !t.completed).length;
  itemsLeft.textContent = `${remaining} item${remaining === 1 ? '' : 's'} left`;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function addTodo() {
  const text = input.value.trim();

  if (text === '') 
    return;
  todos.push({
    id: Date.now(),
    text: text,
    completed: false
  });

  input.value = '';
  input.focus();
  saveTodos();
  render();
}

document.getElementById('add-btn').addEventListener('click', addTodo);

input.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    addTodo();
  }

});

list.addEventListener('click', function (e) {

  const id = Number(e.target.closest('[data-id]')?.dataset.id);
  if (!id) return;
  if (e.target.closest('.todo-check') || e.target.closest('.todo-text')) {
    const todo = todos.find(t => t.id === id);
    if (todo) todo.completed = !todo.completed;
    saveTodos();
    render();
  }

  if (e.target.closest('.delete-btn')) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    render();
  }

});

filterBtns.forEach(btn => {
  btn.addEventListener('click', function () {
    filterBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    currentFilter = this.dataset.filter;
    render();

  });

});

clearCompletedBtn.addEventListener('click', function () {

  todos = todos.filter(t => !t.completed);
  saveTodos();
  render();
});

render();