const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
    // trim the space from front to the back
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const taskItem = document.createElement("li");
    taskItem.textContent = taskText;
    taskItem.classList.add("task");  // 是修改 taskItem 自己，给这个 <li> 添加一个 CSS class。

    taskItem.addEventListener("click", function () {
        taskList.removeChild(taskItem);
    });

    taskList.appendChild(taskItem); //是修改 DOM 结构，把这个 <li> 放进 taskList 里面，让它真正显示在网页上。

    taskInput.value = "";
}