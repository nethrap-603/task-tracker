let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let deleteIndex = null;

const taskList = document.getElementById("taskList");
const deleteModal = new bootstrap.Modal(document.getElementById("deleteModal"));

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        const span = document.createElement("span");
        span.textContent = task.text;
        if (task.completed) {
            span.classList.add("completed");
        }

        span.onclick = () => toggleTask(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-sm btn-danger";
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => openDeleteModal(index);

        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({ text: taskText, completed: false });
    taskInput.value = "";

    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function openDeleteModal(index) {
    deleteIndex = index;
    deleteModal.show();
}

document.getElementById("confirmDelete").addEventListener("click", () => {
    tasks.splice(deleteIndex, 1);
    saveTasks();
    renderTasks();
    deleteModal.hide();
});

renderTasks();
