import { ActivityModel, ActivityType } from '../models/activityModel';
import { ProjectModel } from '../models/projectModel';
import { TaskModel } from '../models/taskModel';
import { Types } from 'mongoose';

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

export const activityService = {
  log: async (input: {
    entityType: 'Project' | 'Task' | 'User';
    entityId: string;
    actorId: string;
    action: ActivityType;
    message: string;
    metadata?: Record<string, unknown>;
  }) => {
    return ActivityModel.create({
      entityType: input.entityType,
      entityId: toObjectId(input.entityId),
      actorId: toObjectId(input.actorId),
      action: input.action,
      message: input.message,
      metadata: input.metadata ?? {},
    });
  },

  listForUser: async (userId: string, limit = 20) => {
    const ownerId = toObjectId(userId);
    const projectIds = await ProjectModel.find({ ownerId }).distinct('_id');
    const taskIds = await TaskModel.find({ projectId: { $in: projectIds } }).distinct('_id');

    return ActivityModel.find({
      $or: [
        { entityType: 'Project', entityId: { $in: projectIds } },
        { entityType: 'Task', entityId: { $in: taskIds } },
        { actorId: ownerId },
      ],
    }).sort({ createdAt: -1 }).limit(limit).lean();
  },
};
