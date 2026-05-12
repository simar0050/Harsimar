const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const quoteBtn = document.getElementById("quoteBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display saved tasks
displayTasks();

// Add event listener
addBtn.addEventListener("click", addTask);

// Add task function
function addTask() {

    const task = taskInput.value.trim();

    // Validation
    if (task === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";

    displayTasks();
}

// Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${task}
            <button class="deleteBtn" onclick="deleteTask(${index})">
                Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

// Delete task
function deleteTask(index) {

    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

// Fetch API using async/await
quoteBtn.addEventListener("click", getQuote);

async function getQuote() {

    try {

        const response = await fetch(
            "https://api.quotable.io/random"
        );

        const data = await response.json();

        document.getElementById("quote").innerText =
            data.content;

    } catch (error) {

        document.getElementById("quote").innerText =
            "Unable to fetch quote.";
    }
}