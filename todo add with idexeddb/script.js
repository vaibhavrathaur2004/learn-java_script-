
const modal = document.getElementById("modal");
const openBtn = document.getElementById("openbtn");
const closeBtn = document.getElementById("closeBtn");

openBtn.onclick = () => {
  modal.style.display = "flex";
};

closeBtn.onclick = () => {
  modal.style.display = "none";
  edit_id = null;
};


const DB_NAME = 'myDatabase';
let db;
let edit_id = null
window.onload = function () {
  const params = new URLSearchParams(window.location.search);
  const editId = params.get("editId");

  if (editId) {
    edit_id = Number(editId);  
    loadTaskForEdit(edit_id);
  }
};


const request = indexedDB.open(DB_NAME, 1);
request.onerror = (event) => {
    console.error("Database error: " + event.target.errorCode);
};

request.onsuccess = function (event) {
    db = event.target.result;
    console.log("Database opened successfully");
    readAllData()

};

request.onupgradeneeded = function (event) {
    db = event.target.result;
    if (!db.objectStoreNames.contains('tasks')) {
        db.createObjectStore('tasks', { keyPath: "id", autoIncrement: true });

    }
};


//done
function loadTaskForEdit(id){
  const transaction = db.transaction(['tasks'], 'readonly');
  const objectStore = transaction.objectStore('tasks');
  const request = objectStore.get(id);

  request.onsuccess = function (e) {
    const data = e.target.result;
    if (!data) return;

    document.getElementById("title").value = data.title;
    document.getElementById("description").value = data.description;
    document.getElementById("dueDate").value = data.dueDate;

    document.querySelector(
      `input[name="priority"][value="${data.priority}"]`
    ).checked = true;

    edit_id = data.id; 
  };
}
//done
function createData() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const dueDate = document.getElementById("dueDate").value;
    const priority = document.querySelector(
        'input[name="priority"]:checked'
    ).value;
    const transaction = db.transaction(['tasks'], "readwrite");
    const objectStore = transaction.objectStore('tasks');
    let todoObject;
        if(edit_id === null){
            todoObject = {
                title: title,
                description: description,
                dueDate: dueDate,
                priority: priority,
                status:"Pending",
            };
            objectStore.add(todoObject);
        }else{
            todoObject = {
                id:edit_id,
                title: title,
                description: description,
                dueDate: dueDate,
                priority: priority,
                status:"Pending",
                };
            objectStore.put(todoObject);
            edit_id= null
        }
        
    // const request = objectStore.add(todoObject);
    transaction.oncomplete = function () {
        modal.style.display = "none";
        clearForm();
        readAllData();
    };

    request.onsuccess = function (event) {
        console.log("Data added successfully:", event.target.result);
    };

    request.onerror = function (event) {
        console.error("Error creating data:", event.target.error);
    };
}

function completeTask(id){
    if(! confirm("congretulation for completing the taks")) return ;
    const transaction = db.transaction(['tasks'], "readwrite");
    const objectStore = transaction.objectStore('tasks');
    let request = objectStore.get(id)
    request.onsuccess = (e) => {
        let data = e.target.result
        data.status = "Complete"
        objectStore.put(data)


    }
     transaction.oncomplete = function () {
      readAllData();               // ✅ table refresh
  };
}
//done
function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("dueDate").value = "";

    document.querySelectorAll('input[name="priority"]').forEach(r => r.checked = false);
}
//done
function deleteTask(id){
    if(! confirm("are you want to delete the task"))return ;
    const transaction = db.transaction(['tasks'], "readwrite");
    const objectStore = transaction.objectStore('tasks');
    let request = objectStore.delete(id)
    request.onsuccess = (e)=>{
        console.log("delete successfully");
        readAllData()
    }
    request.oncomplete = (e)=>{
        readAllData()
    }
}
//done
function readAllData() {
    const transaction = db.transaction(['tasks'], "readonly");
    const objectStore = transaction.objectStore('tasks');
    const request = objectStore.getAll();
    request.onsuccess = function (event) {
        const data = event.target.result;
        console.log(data);
        const tbody = document.querySelector(".tbody");
        
        tbody.innerHTML = "";

        data.forEach((item) => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
        <td>${item.id}</td>
        <td>${item.title}</td>
        <td>${item.description}</td>
        <td>${item.priority}</td>
        <td class="${item.status === "Pending" ? "pending" : "completed"}">${item.status}</td>
        <td><button onclick="completeTask(${item.id})">Complete</button></td>
        <td><button onclick="editTask(${item.id})">Edit</button></td>
        <td><button onclick="deleteTask(${item.id})">Delete</button></td>
      `;

            tbody.appendChild(tr);
        });
    };
    request.onerror = function (event) {
        console.error("Error retrieving all data:", event.target.error);
    };
}
//done
function editTask(id){
  const transaction = db.transaction(['tasks'], 'readonly');
  const objectStore = transaction.objectStore('tasks');
  const request = objectStore.get(id);

  request.onsuccess = function (e) {
    const data = e.target.result;
    if (!data) return;

    document.getElementById("title").value = data.title;
    document.getElementById("description").value = data.description;
    document.getElementById("dueDate").value = data.dueDate;

    document.querySelector(
      `input[name="priority"][value="${data.priority}"]`
    ).checked = true;

    edit_id = data.id; 
  };
    modal.style.display = "flex";
//   window.location.href = `tasklist.html?editId=${id}`;
}







