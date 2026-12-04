const statusText = document.querySelector('#status');
const list = document.querySelector('#task-list');
const formError = document.querySelector('#form-error');
const countText = document.querySelector('#count');

export function showStatus(message) {
  statusText.textContent = message;
}

export function showFormError(message) {
  formError.textContent = message;
}

export function renderTasks(todos, onToggle, onDelete) {
  list.innerHTML = '';

  const done = todos.filter((todo) => todo.completed).length;
  countText.textContent = `${done} of ${todos.length} completed`;

  if (todos.length === 0) {
    showStatus('No tasks yet.');
    return;
  }

  showStatus('');

  for (const todo of todos) {
    const item = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => onToggle(todo.id));

    const title = document.createElement('span');
    title.textContent = todo.title;
    if (todo.completed) {
      title.classList.add('completed');
    }

    const button = document.createElement('button');
    button.textContent = 'Delete';
    button.addEventListener('click', () => onDelete(todo.id));

    item.append(checkbox, title, button);
    list.appendChild(item);
  }
}
