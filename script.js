// Wait for the HTML document to fully load before running the script
document.addEventListener('DOMContentLoaded', function () {
  // Select DOM elements
  const addButton = document.getElementById('add-task-btn');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  // Function to add a new task
  function addTask() {
    // Get and trim the task text from input
    const taskText = taskInput.value.trim();

    // Alert if task text is empty
    if (taskText === '') {
      alert('Please enter a task.');
      return;
    }

    // Create a new list item (li) for the task
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create a remove button
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    
    // ✅ Use classList.add instead of className
    removeButton.classList.add('remove-btn');

    // Add click event to remove button to delete the task
    removeButton.onclick = function () {
      taskList.removeChild(li);
    };

    // Append the remove button to the list item
    li.appendChild(removeButton);

    // Append the list item to the task list
    taskList.appendChild(li);

    // Clear the input field
    taskInput.value = '';
  }

  // Add click event listener to the "Add Task" button
  addButton.addEventListener('click', addTask);

  // Allow adding tasks with the Enter key
  taskInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
      addTask();
    }
  });

  // Optionally call addTask here only if needed
  addTask();
});
