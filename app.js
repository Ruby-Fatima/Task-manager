let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

function addTask() {
  let task = taskInput.value.trim();

  if (task === "") {
    alert("Please write a task first!");
    return;
  }

  let li = document.createElement("li");

  li.innerHTML = `
    <span class="task-text">${task}</span>

    <div class="buttons">
      <button class="small-btn complete-btn">✓</button>
      <button class="small-btn pending-btn">↻</button>
      <button class="small-btn delete-btn">🗑</button>
    </div>
  `;

  let taskText = li.querySelector(".task-text");
  let completeBtn = li.querySelector(".complete-btn");
  let pendingBtn = li.querySelector(".pending-btn");
  let deleteBtn = li.querySelector(".delete-btn");

  completeBtn.addEventListener("click", () => {
    taskText.classList.toggle("completed");
    taskText.classList.remove("pending");
  });

  pendingBtn.addEventListener("click", () => {
    taskText.classList.toggle("pending");
    taskText.classList.remove("completed");
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  taskList.appendChild(li);

  taskInput.value = "";
  taskInput.focus();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});