import { getAllTasks } from "../services/task.service.js";

export const getTasks = (req, res) => {
  const tasks = getAllTasks();
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(tasks));
};
