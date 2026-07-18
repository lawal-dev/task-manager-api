import {
  createTaskController,
  getTask,
  getTasks,
} from "../controllers/task.controller.js";

export const resgisterTaskRoutes = (app) => {
  app.get("/tasks", getTasks);

  app.get("/tasks/:id", getTask);

  app.post("/tasks", createTaskController);
};
