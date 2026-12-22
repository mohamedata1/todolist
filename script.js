const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

const totalCount = document.getElementById("total-count");
const taskCount = document.getElementById("task-count");
const completedCount = document.getElementById("completed-count");

const emptyMessage = document.getElementById("empty-message");

function updateDate() {

    const today = new Date();

    document.getElementById("current-date").textContent =
        today.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric"
        });

}

updateDate();

setInterval(updateDate, 1000);

function updateCount() {

    const tasks = taskList.querySelectorAll(".task-row");

    const completed = taskList.querySelectorAll(
        ".task-row.completed"
    );

    totalCount.textContent = tasks.length;

    completedCount.textContent = completed.length;

    taskCount.textContent = tasks.length - completed.length;

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";

}

function createTask(taskName) {

    const row = document.createElement("div");
    row.classList.add("task-row");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.setAttribute("aria-label", "Complete task");

    const taskText = document.createElement("span");
    taskText.classList.add("task-text");
    taskText.textContent = taskName;
    taskText.dir = "auto";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("delete-btn");
    deleteButton.setAttribute("aria-label", "Delete task");

    deleteButton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round">

            <path d="M3 6h18"/>
            <path d="M19 6v14a1 1 0 0 1-1 1H6
                     a1 1 0 0 1-1-1V6"/>
            <path d="M8 6V3h8v3"/>
            <path d="M10 11v6"/>
            <path d="M14 11v6"/>

        </svg>
    `;

    checkbox.addEventListener("change", function () {

        row.classList.toggle(
            "completed",
            checkbox.checked
        );

        updateCount();

    });

    deleteButton.addEventListener("click", function () {

        row.remove();

        updateCount();

    });

    row.appendChild(checkbox);
    row.appendChild(taskText);
    row.appendChild(deleteButton);

    taskList.appendChild(row);

    updateCount();

}

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        taskInput.focus();
        return;
    }

    createTask(taskName);

    taskInput.value = "";

    taskInput.focus();

});

const prioritiesList = document.getElementById("priorities-list");

for (let i = 0; i < 3; i++) {

    const row = document.createElement("div");
    row.classList.add("priority-row");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.disabled = true;
    checkbox.setAttribute("aria-label", "Complete priority");

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Priority " + (i + 1);
    input.dir = "auto";
    input.setAttribute("aria-label", "Priority " + (i + 1));

    input.addEventListener("input", function () {

        checkbox.disabled = input.value.trim() === "";

        if (checkbox.disabled) {

            checkbox.checked = false;

            row.classList.remove("completed");

        }

    });

    checkbox.addEventListener("change", function () {

        row.classList.toggle(
            "completed",
            checkbox.checked
        );

    });

    row.appendChild(checkbox);
    row.appendChild(input);

    prioritiesList.appendChild(row);

}

updateCount();