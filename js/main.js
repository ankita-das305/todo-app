import { getTodos } from './api.js';
import { showStatus, renderTasks, showFormError } from './ui.js';

const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');

let todos = [];

function render() {
  renderTasks(todos, toggleTask, deleteTask);
}

function toggleTask(id) {
  const todo = todos.find((t) => t.id === id);
  todo.completed = !todo.completed;
  render();
}

function deleteTask(id) {
  todos = todos.filter((t) => t.id !== id);
  render();
}

async function start() {
  showStatus('Loading tasks...');

  try {
    todos = await getTodos();
    render();
  } catch (error) {
    showStatus('Sorry, tasks could not be loaded. Please try again.');
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = input.value.trim();

  if (title === '') {
    showFormError('Please enter a task.');
    return;
  }

  showFormError('');
  todos.push({ id: Date.now(), title: title, completed: false });
  render();
  input.value = '';
});

start();

