let tasks =[]
let editId = null;
console.log(editId);


function addtask(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTask() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}


function editTask(id){
  let tasks = getTask()
  let task = tasks.filter((e) => e.id === id)
  console.log(task);
  let taskInput = document.querySelector("#todo");
  taskInput.value = task[0].title
  editId = id
  
}

document.querySelector("#form").addEventListener("submit", (e) => {
    e.preventDefault();

    let taskInput = document.querySelector("#todo");
    let allTasks = getTask();
    
    let task = {
      id : Date.now(),
      title: taskInput.value,
      status:"pending"

    }
    if (editId === null) {
        allTasks.push(task);
        addtask(allTasks);
    }
    else{
      task = allTasks.find(e => e.id === editId)
      task.title = taskInput.value
      editId = null
      addtask(allTasks)
    }

    taskInput.value = ""; 
    getAlltask()
   
});


function getAlltask() {
    let tasks = getTask();
   tbody = document.querySelector(".tbody")
   tbody.innerHTML = ""
   tasks.forEach((task) => {
    let tr = document.createElement("tr")
    tr.innerHTML = `

        <td>${task.id}</td>
        <td>${task.title}</td>
        <td>${task.status}</td>
        <td>
         <button onclick="editTask(${task.id})">edit</button>
         <button onclick="deleteTask(${task.id})">delete</button>
        </td>
        `

        tbody.appendChild(tr)

   })
    
    
}

function deleteTask(id){
  let tasks = getTask()
  tasks = tasks.filter((e) => e.id !== id)
  addtask(tasks)
  getAlltask()
}






getAlltask()






