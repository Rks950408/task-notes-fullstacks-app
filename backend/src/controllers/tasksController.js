import {
  listTasks,
  createNewTask,
  changeTaskStatus,
} from "../services/tasksService.js";

export const getTasks = async (req, res, next) => {
  try {
    const { status, q, limit, offset } = req.query;
    const userId = req.user.id;

    const parsedLimit = Math.min(parseInt(limit, 10) || 10, 50);
    const parsedOffset = parseInt(offset, 10) || 0;

    const result = await listTasks({
      userId,
      status,
      q,
      limit: parsedLimit,
      offset: parsedOffset,
    });

    res.json({
      success: true,
      meta: {
        total: result.total,
        limit: parsedLimit,
        offset: parsedOffset,
      },
      data: result.tasks,
    });
  } catch (err) {
    next(err);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { title, description } = req.body || {};

    if (!title || typeof title !== "string") {
      return res.status(400).json({
        success: false,
        message: "Title is required and must be a string.",
      });
    }

    const task = await createNewTask({
      userId,
      title,
      description: description || null,
    });

    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (err) {
    next(err);
  }
};

export const updateTaskStatus = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { status } = req.body || {};

    const allowed = ["OPEN", "IN_PROGRESS", "DONE"];
    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Allowed: "OPEN", "IN_PROGRESS", "DONE".',
      });
    }

    const taskId = parseInt(id, 10);
    if (Number.isNaN(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task id.",
      });
    }

    const updated = await changeTaskStatus({
      userId,
      taskId,
      status,
    });

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Task not found or not owned by current user.",
      });
    }

    res.json({
      success: true,
      data: updated,
    });
  } catch (err) {
    next(err);
  }
};

