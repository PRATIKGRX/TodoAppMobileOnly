import { createContext,useContext,useEffect,useState } from "react";
const TaskContext=createContext();
export function TaskProvider({children}){
    const [isOpenTaskForm,setIsOpenTaskForm]=useState(false);
    const [tasks,setTasks]=useState(()=>{
        const savedTask=localStorage.getItem('tasks');
        return savedTask?JSON.parse(savedTask):[];
    });
    const openTaskForm=()=>setIsOpenTaskForm(true);
    const closeTaskForm=()=>setIsOpenTaskForm(false);
    useEffect(()=>{
        localStorage.setItem('tasks',JSON.stringify(tasks));
    },[tasks]);
    const addTasks=(task)=>{
        setTasks((prev)=>[...prev,task]);
    };
    const deleteTask=(id)=>{
        setTasks((prev)=>prev.filter((task)=>task.id!==id));
    };
    const toggleTaskcompleted=(id)=>{
        setTasks((prev)=>
            prev.map((task)=>
                task.id===id?{...task,completedTask:!task.completedTask}:task
            )
        );
    };
    return(
        <TaskContext.Provider value={{isOpenTaskForm,openTaskForm,closeTaskForm,tasks,addTasks,deleteTask,toggleTaskcompleted,tasks}}>
            {children}
        </TaskContext.Provider>
    )
}
export function useTaskContext(){
    return useContext(TaskContext);
}