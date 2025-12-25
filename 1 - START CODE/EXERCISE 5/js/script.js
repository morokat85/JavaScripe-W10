// ----------------------------------------------------------------------------
// GLOBAL DATA
// ----------------------------------------------------------------------------
let tasks = [];

// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------

// STEP 1: Display tasks
function displayTasks(taskList) {
  // remove old items
  const oldItems = document.querySelectorAll(".item");
  oldItems.forEach(item => item.remove());

  const container = document.querySelector(".container");

  taskList.forEach(task => {
    const div = document.createElement("div");
    div.className = "item";
    div.textContent = task.description;

    // color based on priority
    if (task.priority === 1) {
      div.style.backgroundColor = "red";
    } else {
      div.style.backgroundColor = "gray";
    }

    container.appendChild(div);
  });
}

// STEP 2: Add new task
function addItem() {
  const descriptionInput = document.getElementById("description");
  const prioritySelect = document.getElementById("priority");

  if (descriptionInput.value === "") {
    alert("Please enter a task");
    return;
  }

  // 1- Create a new task
  const newTask = {};

  // 2- Set description
  newTask.description = descriptionInput.value;

  // 3- Set priority (1 = High, 0 = Low)
  if (prioritySelect.value === "High") {
    newTask.priority = 1;
  } else {
    newTask.priority = 0;
  }

  // 4- Add task to array
  tasks.push(newTask);

  // update DOM
  displayTasks(tasks);

  // clear input
  descriptionInput.value = "";

  console.log(tasks);
}

// ----------------------------------------------------------------------------
// STEP 3: FILTER BUTTONS
// ----------------------------------------------------------------------------

// Show all tasks
function showAllTasks() {
  displayTasks(tasks);
}

// Show only important tasks
function showImportantTasks() {
  const importantTasks = tasks.filter(task => task.priority === 1);
  displayTasks(importantTasks);
}

// Show only not important tasks
function showNotImportantTasks() {
  const notImportantTasks = tasks.filter(task => task.priority === 0);
  displayTasks(notImportantTasks);
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------
document.getElementById("addButton").addEventListener("click", addItem);
document.getElementById("showImportant").addEventListener("click", showImportantTasks);
document.getElementById("showNotImportant").addEventListener("click", showNotImportantTasks);
document.getElementById("showAll").addEventListener("click", showAllTasks);
