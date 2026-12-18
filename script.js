// Get Html element
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Task Function
addBtn.addEventListener("click", function() {
    const taskTest = taskInput.value.trim();
    if(taskTest === ""){
        alert("please enter a task!");
        return;
    }

    //create a new list item
    const li = document.createElement("li");
    li.textContent = taskTest;

    //Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click",function() {
        li.remove();
    });

    // complete task by clicking test
    li.addEventListener("click",function() {
        li.classList.toggle("completed");
    });
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    // clear input
    taskInput.value = "";
});
