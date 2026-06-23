// Live Clock

setInterval(() => {

    const now = new Date();

    document.getElementById("clock")
    .innerHTML =
    now.toLocaleString();

}, 1000);


// Contact Form Validation

document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
    document.getElementById("name")
    .value.trim();

    let email =
    document.getElementById("email")
    .value.trim();

    let message =
    document.getElementById("message");

    let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name === "" || email === ""){

        message.style.color = "red";

        message.innerHTML =
        "❌ All fields are required";

        return;
    }

    if(!emailPattern.test(email)){

        message.style.color = "red";

        message.innerHTML =
        "❌ Enter a valid email";

        return;
    }

    message.style.color = "green";

    message.innerHTML =
    "✅ Form Submitted Successfully";

});


// Task Counter

function updateCounter(){

    let totalTasks =
    document.querySelectorAll(
        "#taskList li"
    ).length;

    let completedTasks =
    document.querySelectorAll(
        "#taskList li.completed-task"
    ).length;

    document.getElementById(
        "taskCount"
    ).innerHTML = totalTasks;

    document.getElementById(
        "completedCount"
    ).innerHTML = completedTasks;
}


// Create Task

function createTask(task){

    let li =
    document.createElement("li");

    li.innerHTML = `
        <span class="taskText">
            ${task}
        </span>

        <button onclick="removeTask(this)">
            Delete
        </button>
    `;

    let taskText =
    li.querySelector(".taskText");

    taskText.addEventListener(
    "click",
    function(){

        this.classList.toggle(
            "completed"
        );

        li.classList.toggle(
            "completed-task"
        );

        updateCounter();

        saveTasks();

    });

    document
    .getElementById("taskList")
    .appendChild(li);

    updateCounter();
}


// Add Task

function addTask(){

    let input =
    document.getElementById(
        "taskInput"
    );

    let task =
    input.value.trim();

    if(task === ""){

        alert(
            "Please enter a task"
        );

        return;
    }

    createTask(task);

    saveTasks();

    input.value = "";
}


// Delete Task

function removeTask(btn){

    btn.parentElement.remove();

    updateCounter();

    saveTasks();
}


// Enter Key Support

document
.getElementById("taskInput")
.addEventListener(
"keypress",
function(e){

    if(e.key === "Enter"){

        addTask();
    }

});


// Show Completed Tasks

function showCompletedTasks(){

    let tasks =
    document.querySelectorAll(
        "#taskList li"
    );

    tasks.forEach(task => {

        if(
            !task.classList.contains(
                "completed-task"
            )
        ){

            task.style.display =
            "none";
        }

    });

}


// Show All Tasks

function showAllTasks(){

    let tasks =
    document.querySelectorAll(
        "#taskList li"
    );

    tasks.forEach(task => {

        task.style.display =
        "flex";

    });

}


// Local Storage

function saveTasks(){

    let tasks = [];

    document
    .querySelectorAll(
        "#taskList li"
    )
    .forEach(li => {

        tasks.push({

            text:
            li.querySelector(
                ".taskText"
            ).innerText,

            completed:
            li.classList.contains(
                "completed-task"
            )

        });

    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


// Load Tasks

window.onload = function(){

    let tasks =
    JSON.parse(
        localStorage.getItem(
            "tasks"
        )
    ) || [];

    tasks.forEach(task => {

        createTask(task.text);

        let lastTask =
        document.querySelector(
            "#taskList li:last-child"
        );

        if(task.completed){

            lastTask.classList.add(
                "completed-task"
            );

            lastTask
            .querySelector(".taskText")
            .classList.add(
                "completed"
            );
        }

    });

    updateCounter();

};