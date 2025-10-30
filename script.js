let taskInput = document.getElementById("task-input");
let addButton = document.getElementById("add-btn");
let tabs = document.querySelectorAll(".task-tabs div");
let taskList = [];
let mode = "all";
let filterList = [];

addButton.addEventListener("click", addTask);

for (let i = 1; i < tabs.length; i++) {
    tabs[i].addEventListener("click", function(event) { filter(event) });
};
console.log(tabs);

function addTask() {
    console.log("clicked");
    let task = {
        id: makeId(),
        taskConent: taskInput.value,
        isComplete: false
    };
    taskList.push(task);
    console.log(task);
    render()
};


function render() {
    let list = [];
    if (mode === "all") {
        list = taskList;
    } else if (mode === "ongoing" || mode === "done") {
        list = filterList;
    }

    let resultHTML = '';
    for (let i = 0; i < list.length; i++) {
        if (list[i].isComplete === true) {
            resultHTML += `
                </div><div class="task">
                    <div class="task-done">${list[i].taskConent}</div>
                    <div>
                        <button onclick="toggleComplete('${list[i].id}')">Check</button>
                        <button onclick="deleteTask('${list[i].id}')">Delete</button>
                    </div>
                </div>`;
        } else {
            resultHTML += `
                     <div class="task">
                    <div>${list[i].taskConent}</div>
                    <div>
                        <button onclick="toggleComplete('${list[i].id}')">Check</button>
                        <button onclick="deleteTask('${list[i].id}')">Delete</button>
                    </div>
                </div>`;
        }
    }

    document.getElementById("task-board").innerHTML = resultHTML;
}

function toggleComplete(id) {
    console.log("id", id);
    for (let i = 0; i < taskList.length; i++) {
        if (taskList[i].id === id) {
            taskList[i].isComplete = !taskList[i].isComplete;
            break;
        }
    }
    console.log(taskList);
    render();
};

function deleteTask(id) {
    console.log("id", id);
    for (let i = 0; i < taskList.length; i++) {
        if (taskList[i].id === id) {
            taskList.splice(i, 1);
            break;
        }
    };
    render();
};

function filter(event) {
    mode = event.target.id;
    filterList = [];
    if (mode === "all") {
        //전체 리스트를 보여줌
        render();
    } else if (mode === "ongoing") {
        for (let i = 0; i < taskList.length; i++) {
            if (taskList[i].isComplete === false) {
                filterList.push(taskList[i])
            }
            console.log("진행중", filterList);
            render();
        }
    } else if (mode === "done") {
        for (let i = 0; i < taskList.length; i++) {
            if (taskList[i].isComplete === true) {
                filterList.push(taskList[i])
            }
            console.log("끝남", filterList);
            render();

        }

    }
};

makeId = () => {
    let ID = "";
    let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    for (var i = 0; i < 12; i++) {
        ID += characters.charAt(Math.floor(Math.random() * 36));
    }
    return ID;
}

let underLine = document.getElementById("under-line");
let menu = document.querySelectorAll(".task-tabs div");

menu.forEach(menu => menu.addEventListener("click", (e) => underLineIndicator(e)));

function underLineIndicator(e) {
    underLine.style.left = e.currentTarget.offsetLeft + "px";
    underLine.style.width = e.currentTarget.offsetWidth + "px";
    underLine.style.top = e.currentTarget.offsetTop + e.currentTarget.offsetHeight + "-1px";
}