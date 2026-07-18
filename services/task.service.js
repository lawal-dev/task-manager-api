import { tasks } from "../data/tasks.js";

export const getAllTasks = () => {
  return tasks;
};
export function getTaskById(id) {
  return tasks.find((task) => task.id === Number(id));
}
export function createTask(data) {
  const newTask = {
    id: tasks.length + 1,

    title: data.title,

    completed: data.completed ?? false,
  };

  tasks.push(newTask);

  return newTask;
}
