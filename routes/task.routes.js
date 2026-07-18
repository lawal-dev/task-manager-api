import { getTask, getTasks } from "../controllers/task.controller.js";

export const resgisterTaskRoutes = (app) => {
  app.get("/tasks", getTasks);

  app.get("/tasks/:id", getTask);
};
