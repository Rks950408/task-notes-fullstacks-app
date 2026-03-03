import {
  findTasksForUser,
  countTasksForUser,
  insertTaskForUser,
  updateTaskStatusForUser,
} from "../models/tasksModel.js";

export const listTasks = async ({ userId, status, q, limit, offset }) => {
  const [tasks, total] = await Promise.all([
    findTasksForUser({ userId, status, q, limit, offset }),
    countTasksForUser({ userId, status, q }),
  ]);

  return { tasks, total };
};

export const createNewTask = async ({ userId, title, description }) => {
  return insertTaskForUser({
    userId,
    title,
    description,
  });
};

export const changeTaskStatus = async ({ userId, taskId, status }) => {
  return updateTaskStatusForUser({
    userId,
    taskId,
    status,
  });
};

