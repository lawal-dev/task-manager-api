import {
  createTaskController,
  deleteTaskController,
  getTask,
  getTasks,
  updateTaskController,
} from "../controllers/task.controller.js";

export const resgisterTaskRoutes = (app) => {
  app.get("/tasks", getTasks);

  app.get("/tasks/:id", getTask);

  app.post("/tasks", createTaskController);

  app.put("/tasks/:id", updateTaskController);

  app.delete("/tasks/:id", deleteTaskController);
};
