document.addEventListener('DOMContentLoaded', function () {
  // Select DOM elements
  const addButton = document.getElementById('add-task-btn');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  // Load existing tasks from Local Storage on page load
  loadTasks();

  // Function to add a new task
  function addTask(taskText, save = true) {
    // If taskText is not provided (e.g., from input), get it from input field
    if (!taskText) {
      taskText = taskInput.value.trim();
    }

    // If empty, alert the user
    if (taskText === '') {
      alert('Please enter a task.');
      return;
    }

    // Create list item
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create remove button
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.classList.add('remove-btn');

    // Add click event to remove the task from DOM and Local Storage
    removeButton.onclick = function () {
      taskList.removeChild(li);
      removeFromStorage(taskText);
    };

    // Append button to list item, then item to list
    li.appendChild(removeButton);
    taskList.appendChild(li);

    // Save task to Local Storage if needed
    if (save) {
      const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
      tasks.push(taskText);
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Clear input field if the task was typed
    if (save) {
      taskInput.value = '';
    }
  }

  // Function to remove task from Local Storage
  function removeFromStorage(taskText) {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const updatedTasks = tasks.filter(task => task !== taskText);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  }

  // Function to load tasks from Local Storage
  function loadTasks() {
    const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    storedTasks.forEach(taskText => addTask(taskText, false)); // false: don't re-save
  }

  // Event listener for Add button
  addButton.addEventListener('click', () => addTask());

  // Event listener for Enter key
  taskInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
      addTask();
    }
  });
});
