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
export function updateTask(id, data) {
  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    return null;
  }

  task.title = data.title ?? task.title;
  task.completed = data.completed ?? task.completed;

  return task;
}

export function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === Number(id));

  if (index === -1) {
    return null;
  }

  const deletedTask = tasks.splice(index, 1);

  return deletedTask[0];
}
