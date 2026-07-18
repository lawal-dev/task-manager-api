import { tasks } from "../data/tasks.js";

export const getAllTasks = () => {
  return tasks;
};
export function getTaskById(id) {
  return tasks.find((task) => task.id === Number(id));
}
