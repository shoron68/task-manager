//Crud Operation



const API_URL ="https://68f2305cb36f9750deebba3e.mockapi.io/tasks"


const taskInput = document.getElementById('task-input')
const addBtn = document.getElementById('add-btn')
const updateBtn = document.getElementById('update-btn')
const cancelBtn = document.getElementById('cancel-btn')
const updateControl = document.getElementById('update-controls')
const errorMessage = document.getElementById('error-message')
const loading = document.getElementById('loading')
const taskList = document.getElementById('tasks-list')


let editingtaskId = null;

//error meaasge

function showError(message) {
    errorMessage.textContent = message
    errorMessage.style.display = "block";
    setTimeout(() => {
        errorMessage.style.display = "none"
    }, 3000)
}

//Read Operation Fetch All Task

async function fetchTask() {
    loading.style.display ='block';
    taskList.innerHTML ='';
    try {
        const response = await fetch(API_URL)
        const tasks = await response.json()
        loading.style.display = "none"
        if (tasks.length === 0) {
            taskList.innerHTML = `<div class='empty-state'>
            No Tasks Found </div>`
        }
        tasks.forEach((task) => {
            const li = createTaskElement(task)
            taskList.appendChild(li)

        });
    } catch (error) {
        loading.style.display = "none"
        showError("Faild To Load Data")
    }
}

function createTaskElement(task) {
    const li = document.createElement("li");
    li.className = "task-Item"
   const completionBtn = task.completed
    ? `<button class="btn-undone" onclick="toggleComplete('${task.id}', ${task.completed})">Undo</button>`
    : `<button class="btn-done"  onclick="toggleComplete('${task.id}', ${task.completed})">Done</button>`;
    li.innerHTML =
        `<div class="task-content">
            <div class="task-title">${task.name}</div>
            <div class="task-id">${task.id}</div>
          </div>

          <div class="task-actions">
            ${completionBtn}
            <button class="btn-edit" onclick="editTask('${task.id}','${task.name}')">Edit</button>
            <button class="btn-delete" onclick = "deleteTask('${task.id}')">Delete</button>
          </div>`
    return li;
}

// Create New Task (create)

async function createTask (){
    const name=taskInput.value;
    if(!name){
        showError("please Enter Task-Name")
    }
    try{
        const response =await fetch(API_URL,{
            method: "POST",
            headers :{
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify({
                name,
                completed: false,
            })
        })
        if(response.ok){
             taskInput.value ="";
            fetchTask();    
        }
    }catch(error){
         loading.style.display = "none"
        showError("Faild To Load Data")
    }
}
addBtn.addEventListener('click', createTask)


//edit task :UPDATE operation
function editTask(id, name) {
  editingtaskId=id;
  taskInput.value = name;
  addBtn.style.display = "none";
  updateControl.style.display = "block";
  taskInput.focus();
}
// update task
async function updateTask(){
    const name = taskInput.value;
    if(!name){
        showError("Pease Enter a Name")
        return
    }
    try {
        const response = await fetch(`${API_URL}/${editingtaskId}`,{
            method:"PUT",
            headers:{
               'Content-Type' : 'application/json'
            },
            body:JSON.stringify({name})
        })
        if(response.ok){
            taskInput.value ="";
            fetchTask()
        }
    } catch (error) {
        loading.style.display = "none"
        showError("Faild To update data")
    }
}
function cancelEdit (){
    editingtaskId= null;
    taskInput.value ="";
    addBtn.style.display ="block"
    updateControl.style.display = "none"
}

async function toggleComplete(id , currentStatus){
try {
        const response = await fetch(`${API_URL}/${id}`,{
            method:"PUT",
            headers:{
               'Content-Type' : 'application/json'
            },
            body:JSON.stringify({completed: !currentStatus})
        })
        if(response.ok){
            fetchTask()
        }
    } catch (error) {
        loading.style.display = "none"
        showError("Faild To update data")
    }
}
//delete task (delete)

async function deleteTask(id) {
  if (!confirm("Are you sure you want to delete this task?")) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      fetchTask()
    }
  } catch (error) {
    loading.style.display = "none";
    showError("Failed to delete task");
    console.log(error);
  }
}


addBtn.addEventListener("click", createTask)
updateBtn.addEventListener("click", updateTask);
cancelBtn.addEventListener("click", cancelEdit);
fetchTask()
