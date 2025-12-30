import { Task, CreateTaskDTO } from "../types/task";

let tasks: Task[] = [];

export const getAllTasks = (): Task[] => {
  return tasks;
};

export const updateTask = (id:string, completed: boolean, description?: string): Task | null => {
    const task = tasks.find(t => t.id === id);
    if (!task) return null;
    
    task.completed = completed;
    if (description !== undefined) {
        task.description = description;
    }
    return task;
}

export const deleteTask = (id: string): boolean => {
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return false;

    tasks.splice(index, 1);
    return true;
}

export const createTask = (taskData: CreateTaskDTO): Task => {
  const newTask: Task = {
    id: Date.now().toString(),
    title: taskData.title,
    description: taskData.description ?? '',
    completed: taskData.completed || false,
  };
  tasks.push(newTask);
  return newTask;
};
