const viewList = document.querySelector('.viewListbtn');
const list = document.getElementById('toDoList');

const ddAdd = document.querySelector('.addTaskdropdown');
const addLabel = document.getElementById('label1');
const addEntry = document.getElementById('taskAdd');
const submitAddbtn = document.querySelector('.actuallyAdd');

const ddRem = document.querySelector('.removeTaskdropdown');
const remLabel = document.getElementById('label2');
const remEntry = document.getElementById('taskRem');
const submitRembtn = document.querySelector('.actuallyRemove');

const tasks = [];

viewList.addEventListener('click', (event) => {
    list.classList.toggle('show');
});

ddAdd.addEventListener('click', (event) => {
    addLabel.classList.toggle('show');
    addEntry.classList.toggle('show');
    submitAddbtn.classList.toggle('show')
});

ddRem.addEventListener('click', (event) => {
    remLabel.classList.toggle('show');
    remEntry.classList.toggle('show');
    submitRembtn.classList.toggle('show')
});

submitAddbtn.addEventListener('click', (event) => {
    const taskToAdd = addEntry.value.trim();
    tasks.push(taskToAdd);
    const newTask = document.createElement("li");
    newTask.textContent = taskToAdd;
    list.appendChild(newTask);
    addEntry.value = "";
});

submitRembtn.addEventListener('click', (event) => {
    const taskToRemove = remEntry.value.trim();
    const index = tasks.indexOf(taskToRemove);
    if (index !== -1) {
        tasks.splice(index, 1);
        const listItems = list.querySelectorAll("li");
        listItems[index].remove();
    }
    remEntry.value = ""
})