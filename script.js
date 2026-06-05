const taskInput = document.querySelector("#taskInput");
const category = document.querySelector("#category");
const priority = document.querySelector("#priority");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const search = document.querySelector("#search");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateDashboard() {

    document.querySelector("#totalTasks").textContent =
        tasks.length;

    document.querySelector("#completedTasks").textContent =
        tasks.filter(task => task.completed).length;

    document.querySelector("#pendingTasks").textContent =
        tasks.filter(task => !task.completed).length;
}

function renderTasks(list = tasks) {

    taskList.innerHTML = "";

    list.forEach(task => {

        const div = document.createElement("div");

        div.className = `task ${task.priority}`;

        div.innerHTML = `
            <div class="task-info">
                <h3 class="${task.completed ? 'done' : ''}">
                    ${task.name}
                </h3>

                <p>
                    ${task.category}
                </p>
            </div>

            <div class="actions">
                <button onclick="toggleTask(${task.id})">
                    ✓
                </button>

                <button onclick="deleteTask(${task.id})">
                    ✕
                </button>
            </div>
        `;

        taskList.appendChild(div);
    });

    updateDashboard();
    saveTasks();
}

function addTask() {

    if(taskInput.value.trim() === "") return;

    tasks.push({
        id: Date.now(),
        name: taskInput.value,
        category: category.value,
        priority: priority.value,
        completed: false
    });

    taskInput.value = "";

    renderTasks();
}

function toggleTask(id) {

    tasks = tasks.map(task => {

        if(task.id === id){
            task.completed = !task.completed;
        }

        return task;
    });

    renderTasks();
}

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();
}

search.addEventListener("input", () => {

    const value = search.value.toLowerCase();

    const filtered = tasks.filter(task =>
        task.name.toLowerCase().includes(value)
    );

    renderTasks(filtered);
});

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", e => {

    if(e.key === "Enter"){
        addTask();
    }
});

renderTasks();