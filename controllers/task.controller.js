import {
  createTask,
  deleteTask,
  getAllTasks,
  getTaskById,
  updateTask,
} from "../services/task.service.js";

export const getTasks = (req, res) => {
  const tasks = getAllTasks();
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(tasks));
};

export function getTask(req, res) {
  const task = getTaskById(req.params.id);

  if (!task) {
    res.statusCode = 404;

    return res.end(
      JSON.stringify({
        message: "Task not found",
      }),
    );
  }

  res.statusCode = 200;

  res.setHeader("Content-Type", "application/json");

  res.end(JSON.stringify(task));
}

export const createTaskController = (req, res) => {
  const task = createTask(req.body);

  res.statusCode = 201;

  res.setHeader("Content-Type", "application/json");

  res.end(JSON.stringify(task));
};

export const updateTaskController = (req, res) => {
  const task = updateTask(req.params.id, req.body);

  if (!task) {
    res.statusCode = 404;

    return res.end(
      JSON.stringify({
        message: "Task not found",
      }),
    );
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(task));
};

export const deleteTaskController = (req, res) => {
  const task = deleteTask(req.params.id);

  if (!task) {
    res.statusCode = 404;
    res.setHeader("Content-Type", "application/json");

    return res.end(
      JSON.stringify({
        message: "Task not found",
      }),
    );
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");

  res.end(
    JSON.stringify({
      message: "Task deleted successfully",
      task,
    }),
  );
};
