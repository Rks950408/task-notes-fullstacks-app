import { prisma } from "../db/prismaClient.js";

const baseSelect = {
  id: true,
  title: true,
  description: true,
  status: true,
  created_at: true,
};

export const findTasksForUser = async ({ userId, status, q, limit, offset }) => {
  const where = {
    user_id: userId,
  };

  if (status) {
    where.status = status;
  }

  if (q) {
    where.title = {
      contains: q,
      mode: "insensitive",
    };
  }

  const tasks = await prisma.Tasks.findMany({
    where,
    select: baseSelect,
    orderBy: {
      created_at: "desc",
    },
    take: limit,
    skip: offset,
  });

  return tasks;
};

export const countTasksForUser = async ({ userId, status, q }) => {
  const where = {
    user_id: userId,
  };

  if (status) {
    where.status = status;
  }

  if (q) {
    where.title = {
      contains: q,
      mode: "insensitive",
    };
  }

  const count = await prisma.Tasks.count({
    where,
  });

  return count;
};

export const insertTaskForUser = async ({ userId, title, description }) => {
  const task = await prisma.Tasks.create({
    data: {
      user_id: userId,
      title,
      description,
      status: "OPEN",
      created_at: new Date(),
    },
    select: baseSelect,
  });

  return task;
};

export const updateTaskStatusForUser = async ({ userId, taskId, status }) => {
  const existing = await prisma.Tasks.findFirst({
    where: { id: taskId, user_id: userId },
  });

  if (!existing) {
    return null;
  }

  const updated = await prisma.Tasks.update({
    where: { id: taskId },
    data: { status },
    select: baseSelect,
  });

  return updated;
};

