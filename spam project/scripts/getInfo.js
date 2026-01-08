import {task,addTask,removeTask,saveToStorageTaskTime} from '../data/task.js';

export function displayInfo() {
    document.querySelector('.container').innerHTML = '';
 }


const timeInput=document.getElementById('scheduleNumber');
      
 const savingtime=document.querySelector('.js-get-info')   
document.addEventListener('click',()=>{
    const workTime=timeInput.value;
    saveToStorageTaskTime(workTime);
});
function renderTasks() {
    const container = document.querySelector('.task-container');
    let elements=``
    
    task.forEach(t => {
      const prior=priorityconvert(t.priority)
      elements += `<div class="display-tasks js-display-tasks">
       <div class="class-content"> <p>Taskname: ${t.taskName}</p>
        <p class="">TaskPriority: ${prior}</p>
        <p>TaskDuration-ideal: ${t.idealDuration}minutes</p>
        <p>TaskDuration-minimum: ${t.minimumDuration}minutes</p>
        </div>
        <button class="remove-task js-remove-task " data-task-id="${t.id}">Remove task</button>
  </div>`

    })
    container.innerHTML = elements;
 
    document.querySelectorAll('.js-remove-task').forEach(button => {
    button.addEventListener('click', event => {
      const taskId = event.target.getAttribute('data-task-id');
      removeTask(taskId);
      
      renderTasks()

    });
  })
  

  

}
renderTasks();

document.querySelector('.add-task').addEventListener('click',()=>{
   const taskName=document.getElementById('taskInput')
  const taskn=taskName.value;
  const taskMinimumDuration=document.getElementById('taskDuration-minimum')
  const taskm=taskMinimumDuration.value;
  const taskIdealDuration=document.getElementById('taskDuration-ideal')
  const taski=taskIdealDuration.value;
  const taskPriority=document.getElementById('taskPriority')
  const taskp=taskPriority.value;
 
  addTask(taskn,taskm,taski,taskp);
  renderTasks();
  
})


function priorityconvert(num){
  if(num==1){
    return 'high'
  }else if(num==2){
    return 'medium'
  }else if(num==3){
    return 'low'
  }
}

export function timeAllocated(){
  const workTime=document.getElementById('scheduleNumber');
  return workTime.value;
}

function getSumOfMinimumDuration(taskList) {
    return taskList.reduce((sum, task) => sum + task.minimumDuration, 0);
}


const checkinfo=document.querySelector('.schedule-button');
checkinfo.addEventListener('click', () => {
  
  // This regex /\D/g looks for any character that is NOT a digit and removes it
const rawTime = localStorage.getItem('taskTime');
const cleanTime = rawTime ? rawTime.replace(/\D/g, '') : '';
const scheduletime = cleanTime ? Number(cleanTime) : 0;
const minimumDurationSum = getSumOfMinimumDuration(task);




  if (!rawTime || isNaN(scheduletime)) {
    alert('Please enter a valid schedule time');
    return;
  } 

  if (scheduletime < minimumDurationSum) {
    alert(`Schedule time (${scheduletime}) is less than the minimum required time (${minimumDurationSum})`);
  } else {
    document.querySelector('.linkToDisplay').innerHTML = `
      <a href="displayinfo.html">
        <button class="go-to-display">Go to Schedule</button>
      </a>`;
  }
});