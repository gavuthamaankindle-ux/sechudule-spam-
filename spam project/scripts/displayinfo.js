import { segerateTasksByPriority ,task} from "../data/task.js";

 ;
const workTimes=JSON.parse(localStorage.getItem('taskTime'));
const workTime=Number(workTimes);
let totalIdeal=0;
const truthtask=[];
task.forEach(t=>{
  truthtask.push({
    id:t.id,
    Duration:t.idealDuration,
    priority:Number(t.priority),
    taskName:t.taskName,
    reduced:0
  });
})

let minimumTimeAvailable=0;
task.forEach(t=>{
  minimumTimeAvailable+=Number(t.minimumDuration);
})

function findminimumtime(id) {
  // Find the specific task object
  const foundTask = task.find(t => t.id == id);
  
  
  return  foundTask.minimumDuration ;
}


function totalTime(){
  totalIdeal=0; 
  truthtask.forEach(t=>{
    totalIdeal+=Number(t.Duration);
    
  })
}
totalTime()
let i=0;
let j=2;


while(totalIdeal>=workTime){  
  if (j<0){
       break;
     }
  
     const taskByPriorityli=segerateTasksByPriority(truthtask)
     const taskByPriority=[taskByPriorityli[3],taskByPriorityli[2],taskByPriorityli[1]];
     
     if (taskByPriority[j][i].reduced==0){
       taskByPriority[j][i].reduced=1;
       taskByPriority[j][i].Duration=findminimumtime(taskByPriority[j][i].id);
       totalTime();

     }
     i++;
     if (i>=taskByPriority[j].length){
       i=0;
       j--;
     }
     
    }
   
 


let elements=``;
 function renderScheduleInfo(){
  truthtask.forEach(t=>{
  elements+=`<div class="display-tasks ">
  <div class="class-content">      
  <p>Task Name: ${t.taskName}</p>
        <p>Task Duration - Ideal: ${t.Duration} minutes</p>
        <p>Priority: ${priorityconvert(t.priority)}</p>
        </div>
        </div>`})
  document.querySelector('.task-display').innerHTML=elements;
 }
  renderScheduleInfo();

  function priorityconvert(num){
  if(num==1){
    return 'high'
  }else if(num==2){
    return 'medium'
  }else if(num==3){
    return 'low'
  }
}

  document.querySelector('.choas').addEventListener('click',()=>{
const rawTime = localStorage.getItem('taskTime');
const cleanTime = rawTime ? rawTime.replace(/\D/g, '') : '';

localStorage.setItem('taskTime', newtimeString);
if (newtime<30){
  alert('you have no room for chaos anymore');
}else if(newtime<minimumTimeAvailable){
  alert('Your schedule cannot accomodate chaos anymore');
}else{
  let newtime=Number(cleanTime)-30;
  const newtimeString=JSON.stringify(newtime);
  location.reload();}
})