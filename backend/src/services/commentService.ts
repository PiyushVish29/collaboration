import { Types } from 'mongoose';
import { ActivityModel } from '../models/activityModel';
import { CommentModel } from '../models/commentModel';
import { TaskModel } from '../models/taskModel';
import { ProjectModel } from '../models/projectModel';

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

const assertTaskAccess = async (taskId: string, userId: string, userRole?: string) => {
  const task = await TaskModel.findById(taskId);
  if (!task) {
    throw buildHttpError('Task not found', 404);
  }

  const project = await ProjectModel.findById(task.projectId);
  if (!project) {
    throw buildHttpError('Project not found', 404);
  }

  const isOwner = project.ownerId?.toString() === userId;
  const isAdmin = userRole === 'admin';

  if (!isOwner && !isAdmin) {
    throw buildHttpError('Forbidden', 403);
  }
};

export const commentService = {
  create: async (userId: string, input: { content: string; taskId: string }) => {
    await assertTaskAccess(input.taskId, userId);

    const comment = await CommentModel.create({
      content: input.content,
      taskId: toObjectId(input.taskId),
      authorId: toObjectId(userId),
    });

    await ActivityModel.create({
      entityType: 'Task',
      entityId: toObjectId(input.taskId),
      actorId: toObjectId(userId),
      action: 'commented',
      message: 'Added a comment to a task',
      metadata: { taskId: input.taskId, commentId: comment._id.toString() },
    });

    return comment;
  },

  listByTask: async (taskId: string, userId: string, userRole?: string) => {
    await assertTaskAccess(taskId, userId, userRole);

    return CommentModel.find({ taskId: toObjectId(taskId) }).sort({ createdAt: 1 }).populate('authorId', 'name email');
  },

  delete: async (commentId: string, userId: string, userRole?: string) => {
    const comment = await CommentModel.findById(commentId);
    if (!comment) {
      throw buildHttpError('Comment not found', 404);
    }

    await assertTaskAccess(comment.taskId.toString(), userId, userRole);

    const isAuthor = comment.authorId.toString() === userId;
    const isAdmin = userRole === 'admin';

    if (!isAuthor && !isAdmin) {
      throw buildHttpError('Forbidden', 403);
    }

    await CommentModel.findByIdAndDelete(commentId);
  },
};
