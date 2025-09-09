 const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.onclick = function () {
  const text = taskInput.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  li.innerHTML = `${text} <button class="deleteBtn">Delete</button>`;

  li.querySelector("button").onclick = function () {
    li.remove();
  };

  taskList.appendChild(li);
  taskInput.value = "";
};
