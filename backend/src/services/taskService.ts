import { Types } from 'mongoose';
import { ActivityModel } from '../models/activityModel';
import { ProjectModel } from '../models/projectModel';
import { TaskModel, TaskPriority, TaskStatus } from '../models/taskModel';

interface TaskCreateInput {
  title: string;
  description?: string | null;
  projectId: string;
  assigneeId?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string | null;
}

interface TaskUpdateInput {
  title?: string;
  description?: string | null;
  projectId?: string;
  assigneeId?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string | null;
}

interface TaskListOptions {
  page: number;
  limit: number;
  projectId?: string;
  status?: string;
  priority?: string;
  assigneeId?: string;
  search?: string;
  sortBy: string;
  sortOrder: 1 | -1;
}

const buildHttpError = (message: string, statusCode: number) => {
  const error: any = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const toObjectId = (value: string) => {
  if (!Types.ObjectId.isValid(value)) {
    throw buildHttpError('Invalid ID format', 400);
  }

  return new Types.ObjectId(value);
};

const assertAccess = async (projectId: string, userId: string, userRole?: string) => {
  const project = await ProjectModel.findById(projectId);

  if (!project) {
    throw buildHttpError('Project not found', 404);
  }

  const isOwner = project.ownerId?.toString() === userId;
  const isAdmin = userRole === 'admin';

  if (!isOwner && !isAdmin) {
    throw buildHttpError('Forbidden', 403);
  }
};

export const taskService = {
  create: async (userId: string, input: TaskCreateInput) => {
    await assertAccess(input.projectId, userId);

    const task = await TaskModel.create({
      title: input.title,
      description: input.description ?? null,
      projectId: toObjectId(input.projectId),
      assigneeId: input.assigneeId ? toObjectId(input.assigneeId) : undefined,
      reporterId: toObjectId(userId),
      status: input.status ?? 'backlog',
      priority: input.priority ?? 'medium',
      dueDate: input.dueDate ? new Date(input.dueDate) : undefined,
    });

    await ActivityModel.create({
      entityType: 'Task',
      entityId: task._id,
      actorId: toObjectId(userId),
      action: 'created',
      message: `Created task ${task.title}`,
      metadata: { taskId: task._id.toString(), projectId: input.projectId },
    });

    return task;
  },

  list: async (userId: string, options: TaskListOptions) => {
    const page = Math.max(options.page, 1);
    const limit = Math.min(Math.max(options.limit, 1), 100);
    const skip = (page - 1) * limit;

    let projectIds: Types.ObjectId[] = [];

    if (options.projectId) {
      const project = await ProjectModel.findById(options.projectId);
      if (!project) {
        throw buildHttpError('Project not found', 404);
      }

      const isOwner = project.ownerId?.toString() === userId;
      if (!isOwner) {
        throw buildHttpError('Forbidden', 403);
      }

      projectIds = [project._id];
    } else {
      const projects = await ProjectModel.find({ ownerId: toObjectId(userId) });
      projectIds = projects.map((project) => project._id);
    }

    const query: Record<string, unknown> = { projectId: { $in: projectIds } };

    if (options.status) {
      query.status = options.status;
    }

    if (options.priority) {
      query.priority = options.priority;
    }

    if (options.assigneeId) {
      query.assigneeId = toObjectId(options.assigneeId);
    }

    if (options.search) {
      query.$or = [
        { title: { $regex: options.search, $options: 'i' } },
        { description: { $regex: options.search, $options: 'i' } },
      ];
    }

    const sort: Record<string, 1 | -1> = { [options.sortBy]: options.sortOrder };

    const [items, total] = await Promise.all([
      TaskModel.find(query).sort(sort).skip(skip).limit(limit),
      TaskModel.countDocuments(query),
    ]);

    return {
      items,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    };
  },

  getById: async (taskId: string, userId: string, userRole?: string) => {
    const task = await TaskModel.findById(taskId);

    if (!task) {
      throw buildHttpError('Task not found', 404);
    }

    await assertAccess(task.projectId.toString(), userId, userRole);
    return task;
  },

  update: async (taskId: string, userId: string, userRole: string | undefined, input: TaskUpdateInput) => {
    const task = await TaskModel.findById(taskId);

    if (!task) {
      throw buildHttpError('Task not found', 404);
    }

    await assertAccess(task.projectId.toString(), userId, userRole);

    const payload: Record<string, any> = { ...input };

    if (input.projectId) {
      payload.projectId = toObjectId(input.projectId);
      await assertAccess(input.projectId, userId, userRole);
    }

    if (input.assigneeId !== undefined && input.assigneeId !== null) {
      payload.assigneeId = toObjectId(input.assigneeId);
    } else if (input.assigneeId === null) {
      payload.assigneeId = null;
    }

    if (input.dueDate !== undefined) {
      payload.dueDate = input.dueDate ? new Date(input.dueDate) : null;
    }

    const updatedTask = await TaskModel.findByIdAndUpdate(taskId, payload, {
      new: true,
      runValidators: true,
    });

    if (updatedTask) {
      await ActivityModel.create({
        entityType: 'Task',
        entityId: updatedTask._id,
        actorId: toObjectId(userId),
        action: input.status === 'done' ? 'completed' : 'updated',
        message: `Updated task ${updatedTask.title}`,
        metadata: { taskId: updatedTask._id.toString(), projectId: updatedTask.projectId.toString() },
      });
    }

    if (!updatedTask) {
      throw buildHttpError('Task not found', 404);
    }

    return updatedTask;
  },

  delete: async (taskId: string, userId: string, userRole?: string) => {
    const task = await TaskModel.findById(taskId);

    if (!task) {
      throw buildHttpError('Task not found', 404);
    }

    await assertAccess(task.projectId.toString(), userId, userRole);
    await TaskModel.findByIdAndDelete(taskId);
  },
};
