// DOM elements
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const taskCountSpan = document.getElementById("task-count");
const clearDoneBtn = document.getElementById("clear-done-btn");
const filterButtons = document.querySelectorAll(".filter-btn");

// State
let tasks = []; // { id, text, done, createdAt }
let currentFilter = "all";

// Add task
function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    const newTask = {
        id: Date.now(),
        text,
        done: false,
        createdAt: new Date()
    };

    tasks.push(newTask);
    taskInput.value = "";
    renderTasks();
}

// Toggle done
function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
    );
    renderTasks();
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

// Clear all done tasks
function clearDoneTasks() {
    tasks = tasks.filter(task => !task.done);
    renderTasks();
}

// Filter logic
function setFilter(filter) {
    currentFilter = filter;
    filterButtons.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === filter);
    });
    renderTasks();
}

// Format date (simple)
function formatTime(date) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// Render tasks on screen
function renderTasks() {
    taskList.innerHTML = "";

    let visibleTasks = tasks;
    if (currentFilter === "active") {
        visibleTasks = tasks.filter(t => !t.done);
    } else if (currentFilter === "done") {
        visibleTasks = tasks.filter(t => t.done);
    }

    if (visibleTasks.length === 0) {
        const empty = document.createElement("li");
        empty.textContent = "No tasks here yet.";
        empty.style.color = "#6b7280";
        empty.style.fontSize = "0.9rem";
        taskList.appendChild(empty);
    } else {
        visibleTasks.forEach(task => {
            const li = document.createElement("li");
            li.className = "task-item";

            const main = document.createElement("div");
            main.className = "task-main";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.done;
            checkbox.onchange = () => toggleTask(task.id);

            const textWrapper = document.createElement("div");

            const textSpan = document.createElement("div");
            textSpan.className = "task-text";
            if (task.done) textSpan.classList.add("done");
            textSpan.textContent = task.text;

            const meta = document.createElement("div");
            meta.className = "task-meta";
            meta.textContent = "Added at " + formatTime(task.createdAt);

            textWrapper.appendChild(textSpan);
            textWrapper.appendChild(meta);

            main.appendChild(checkbox);
            main.appendChild(textWrapper);

            const actions = document.createElement("div");
            actions.className = "task-actions";

            const toggleBtn = document.createElement("button");
            toggleBtn.textContent = task.done ? "Undo" : "Done";
            toggleBtn.onclick = () => toggleTask(task.id);

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete";
            deleteBtn.onclick = () => deleteTask(task.id);

            actions.appendChild(toggleBtn);
            actions.appendChild(deleteBtn);

            li.appendChild(main);
            li.appendChild(actions);

            taskList.appendChild(li);
        });
    }

    // Count
    const total = tasks.length;
    const doneCount = tasks.filter(t => t.done).length;
    taskCountSpan.textContent = `${total} tasks • ${doneCount} done`;
}

// Event listeners
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") addTask();
});
clearDoneBtn.addEventListener("click", clearDoneTasks);

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

// Initial render
renderTasks();
