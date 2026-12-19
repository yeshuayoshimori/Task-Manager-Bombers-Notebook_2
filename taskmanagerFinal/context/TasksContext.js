import { createContext, useContext, useState } from "react";
import { TASKS } from "../data/tasks";

//tasks shared place //every screen ssees same list
const TasksContext = createContext();

export function TasksProvider({ children }) { //holds tasks and the functions to change them
    const [tasks, setTasks] = useState(TASKS); //resets when app reloads

    const getTask = (id) => tasks.find((task) => task.id === id);

    const addTask = (title, description) => {
        const newTask = { id: Date.now().toString(), title, description, done: false };
        setTasks([...tasks, newTask]); //copy of the list adn the new one //dont ever change the old list directly
    };
    
    const updateTask = (id, title, description) => {
        setTasks(tasks.map((task) => (task.id === id ? { ...task, title, description } : task)));
    };
    const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };
    const toggleTask = (id) => {
        setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
    };

    return (
        <TasksContext.Provider value={{ tasks, getTask, addTask, updateTask, deleteTask, toggleTask }}>
            {children}
        </TasksContext.Provider>
    );
}

export function useTasks() { //screens call this function instead of only repeating useContext(tasksCcontext)
    return useContext(TasksContext);
}
