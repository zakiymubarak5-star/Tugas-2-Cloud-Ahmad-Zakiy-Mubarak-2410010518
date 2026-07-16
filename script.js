const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const date = document.getElementById("date");

date.innerHTML = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
});

loadTasks();

function addTask() {
  if (input.value.trim() === "") return;
  const task = {
    text: input.value,
    done: false
  };
  saveTask(task);
  input.value = "";
  loadTasks();
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  list.innerHTML = "";
  let tasks = JSON.parse(localStorage.getItem("tasks"));

  if (!tasks || tasks.length === 0) {
    tasks = [
      { text: "Review materi Matematika Diskrit", done: false },
      { text: "Analisis lalu lintas jaringan (Wireshark)", done: true },
      { text: "Update komponen web JayaRaya", done: false },
      { text: "Olahraga sore", done: false }
    ];
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
        <div class="left">
            <input type="checkbox" ${task.done ? "checked" : ""} onchange="toggleTask(${index})">
            <span class="${task.done ? "completed" : ""}">${task.text}</span>
        </div>
        <button class="delete" onclick="deleteTask(${index})" title="Hapus Tugas">
            <i class="fa-solid fa-trash"></i>
        </button>
    `;
    list.appendChild(li);
  });
}

function toggleTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  tasks[index].done = !tasks[index].done;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});