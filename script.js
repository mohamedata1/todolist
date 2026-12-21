const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

const numberOfTasks = 21;


function updateDate() {

    const today = new Date();

    document.getElementById("current-date").textContent =
        today.toLocaleDateString("en-GB");

    const days = document.querySelectorAll(".day");

    days.forEach(function (day) {
        day.classList.remove("active");
    });

    days[today.getDay()].classList.add("active");

}

updateDate();

setInterval(updateDate, 1000);


function updateCount() {

    let count = 0;

    const rows = taskList.querySelectorAll(".task-row");

    rows.forEach(function (row) {

        const input = row.querySelector('input[type="text"]');
        const checkbox = row.querySelector('input[type="checkbox"]');

        if (input.value.trim() !== "" && !checkbox.checked) {
            count++;
        }

    });

    taskCount.textContent = count;

}


function updateTaskRow(row) {

    const input = row.querySelector('input[type="text"]');
    const checkbox = row.querySelector('input[type="checkbox"]');

    const hasTask = input.value.trim() !== "";

    checkbox.disabled = !hasTask;

    if (!hasTask) {
        checkbox.checked = false;
    }

    row.classList.toggle("has-task", hasTask);

    row.classList.toggle(
        "completed",
        hasTask && checkbox.checked
    );

}


function deleteTask(row) {

    row.remove();

    const rows = Array.from(
        taskList.querySelectorAll(".task-row")
    );

    const filledRows = [];
    const emptyRows = [];

    rows.forEach(function (currentRow) {

        const input = currentRow.querySelector('input[type="text"]');

        if (input.value.trim() !== "") {

            filledRows.push(currentRow);

        } else {

            emptyRows.push(currentRow);

        }

    });

    filledRows.forEach(function (currentRow) {
        taskList.appendChild(currentRow);
    });

    emptyRows.forEach(function (currentRow) {
        taskList.appendChild(currentRow);
    });

    createTaskRow();

    updateCount();

}


function createTaskRow() {

    const row = document.createElement("div");
    row.classList.add("task-row");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.disabled = true;
    checkbox.setAttribute("aria-label", "Complete task");

    const input = document.createElement("input");
    input.type = "text";
    input.setAttribute("aria-label", "Task");

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "×";
    deleteButton.classList.add("delete-btn");
    deleteButton.setAttribute("aria-label", "Delete task");


    input.addEventListener("input", function () {

        updateTaskRow(row);

        updateCount();

    });


    checkbox.addEventListener("change", function () {

        updateTaskRow(row);

        updateCount();

    });


    deleteButton.addEventListener("click", function () {

        deleteTask(row);

    });

    row.appendChild(checkbox);
    row.appendChild(input);
    row.appendChild(deleteButton);

    taskList.appendChild(row);

}


for (let i = 0; i < numberOfTasks; i++) {

    createTaskRow();

}


function createTextRows(containerId, rowClass, numberOfRows) {

    const container = document.getElementById(containerId);

    for (let i = 0; i < numberOfRows; i++) {

        const row = document.createElement("div");
        row.classList.add(rowClass);

        const input = document.createElement("input");
        input.type = "text";

        input.setAttribute(
            "aria-label",
            rowClass + " " + (i + 1)
        );

        row.appendChild(input);

        container.appendChild(row);

    }

}

createTextRows("notes-list", "note-row", 6);

createTextRows("reminder-list", "reminder-row", 6);


const prioritiesList = document.getElementById("priorities-list");

for (let i = 0; i < 6; i++) {

    const row = document.createElement("div");
    row.classList.add("priority-row");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.disabled = true;
    checkbox.setAttribute("aria-label", "Complete priority");

    const input = document.createElement("input");
    input.type = "text";
    input.setAttribute("aria-label", "Priority");

    input.addEventListener("input", function () {

        checkbox.disabled = input.value.trim() === "";

        if (checkbox.disabled) {

            checkbox.checked = false;

            row.classList.remove("completed");

        }

    });

    checkbox.addEventListener("change", function () {

        row.classList.toggle("completed", checkbox.checked);

    });

    row.appendChild(checkbox);
    row.appendChild(input);

    prioritiesList.appendChild(row);

}

updateCount();