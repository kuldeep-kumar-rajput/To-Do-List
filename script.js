function addtask() {
  const taskInput = document.getElementById("inputtask").value;
  if (!taskInput) {
    alert("Task likho!");
    return;
  }
  const newtask = document.createElement("li");
  const tasklist = document.getElementById("tasklist");
  tasklist.appendChild(newtask);
  newtask.textContent = taskInput;
  document.getElementById("inputtask").value = "";
  deletetask(newtask);
}
function deletetask(newtask) {
  const DeleteBtn = document.createElement("button");
  DeleteBtn.textContent = "Delete";
  newtask.appendChild(DeleteBtn);
  DeleteBtn.onclick = function () {
    newtask.remove();
  };
}

// Page load par tasks load karo
// window.onload = function () {
//   loadTasks();
// };

// function addtask() {
//   const input = document.getElementById("inputtask");
//   if (!input.value) return; // empty task prevent

//   const taskText = input.value;
//   saveTask(taskText); // LocalStorage me save karo
//   renderTask(taskText);

//   input.value = "";
// }

// // LocalStorage me save karne ka function
// function saveTask(task) {
//   let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
//   tasks.push(task);
//   localStorage.setItem("tasks", JSON.stringify(tasks));
// }

// // LocalStorage se remove karne ka function
// function removeTask(task) {
//   let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
//   tasks = tasks.filter((t) => t !== task);
//   localStorage.setItem("tasks", JSON.stringify(tasks));
// }

// // Task ko ul me render karne ka function
// function renderTask(taskText) {
//   const newtask = document.createElement("li");
//   newtask.textContent = taskText + " ";

//   const deleteBtn = document.createElement("button");
//   deleteBtn.textContent = "Delete";
//   deleteBtn.onclick = function () {
//     newtask.remove();
//     removeTask(taskText); // LocalStorage se bhi delete
//   };

//   newtask.appendChild(deleteBtn);
//   document.getElementById("tasklist").appendChild(newtask);
// }

// // LocalStorage se load kar ke render karo
// function loadTasks() {
//   const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
//   tasks.forEach((task) => renderTask(task));
// }

// // Search function
// function searchTask() {
//   const filter = document.getElementById("searchtask").value.toLowerCase();
//   const tasks = document.getElementById("tasklist").getElementsByTagName("li");

//   for (let i = 0; i < tasks.length; i++) {
//     const text = tasks[i].firstChild.textContent.toLowerCase(); // sirf task text search
//     tasks[i].style.display = text.includes(filter) ? "" : "none";
//   }
// }
