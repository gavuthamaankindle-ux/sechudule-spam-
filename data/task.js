

export let task=[];
loadFromStorageTask();



export function saveToStorageTask(){
  localStorage.setItem('task',JSON.stringify(task))
}

export let taskTime=[];
loadFromStorageTaskTime();



export function saveToStorageTaskTime(a){
  localStorage.setItem('taskTime',JSON.stringify(a))
}



function makeid(name,min,ideal,priority,len){
  let id = `${name}-${min}-${ideal}-${priority}-${len}`;
  return id;
}



export function addTask(taskn,taskm,taski,taskp){
  let len=task.length+1;
  const newTask={
      id:makeid(taskn,taskm,taski,taskp,len),
      idealDuration:parseInt(taski),
      minimumDuration:parseInt(taskm),
      taskName:taskn,
      priority:parseInt(taskp)
    }
    task.push(newTask);
    console.log(task);
    saveToStorageTask();
}

export function removeTask(id){
  let newTask=[];
  task.forEach(t=>{
    if(t.id!==id){
      newTask.push(t);
    }
  })
  task=newTask;
  console.log(task,id);
  saveToStorageTask();
}


export function loadFromStorageTaskTime(){
  taskTime = JSON.parse(localStorage.getItem('taskTime'));
 return taskTime;
}

export function loadFromStorageTask(){
  task = JSON.parse(localStorage.getItem('task'));
 
}



export function segerateTasksByPriority(ta){
  let priority1=[];
  let priority2=[];
  let priority3=[];
  ta.forEach(t=>{
    
    if(t.priority==1){
      priority1.push(t);
    }else if(t.priority==2){
      priority2.push(t);
    }else{
      priority3.push(t);
    } })
   
    return {1:priority1,2:priority2,3:priority3};
}