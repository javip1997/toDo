// Load tasks from localStorage 
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('taskInput');
  const addBtn = document.getElementById('addTaskBtn');
  const taskList = document.getElementById('taskList');
  const filterButtons = document.querySelectorAll('.filter-btn');

  // Add task on button click
  addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text) {
      tasks.push({ text, completed: false });
      localStorage.setItem('tasks', JSON.stringify(tasks));
      taskInput.value = '';
      renderTasks();
    } else {
      alert("Task cannot be empty!");
    }
  });

  // Add task on pressing Enter
  taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      addBtn.click();
    }
  });

  // Filter buttons (All / Active / Completed)
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      currentFilter = button.getAttribute('data-filter');
      renderTasks();
    });
  });

  // Initial render
  renderTasks();
});

// Render the task list
function renderTasks() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {

    if (
      (currentFilter === 'active' && task.completed) ||
      (currentFilter === 'completed' && !task.completed)
    ) return;

    // Create list item
    const li = document.createElement('li');
    li.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');
    if (task.completed) li.classList.add('completed');

    // Task content with span and delete button
    li.innerHTML = `
      <span style="cursor:pointer;" class="flex-grow-1">${task.text}</span>
      <button class="btn btn-danger btn-sm">Delete</button>
    `;

    // Toggle completion on span click
    li.querySelector('span').addEventListener('click', () => {
      tasks[index].completed = !tasks[index].completed;
      localStorage.setItem('tasks', JSON.stringify(tasks));
      renderTasks();
    });

    // Delete task on button click
    li.querySelector('button').addEventListener('click', () => {
      tasks.splice(index, 1);
      localStorage.setItem('tasks', JSON.stringify(tasks));
      renderTasks();
    });

    // Add item to list
    taskList.appendChild(li);
  });
}
