import { Types } from 'mongoose';
import { ProjectModel } from '../models/projectModel';
import { TaskModel } from '../models/taskModel';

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

export const searchService = {
  search: async (userId: string, query: string, scope: 'projects' | 'tasks' | 'all' = 'all') => {
    const ownerId = toObjectId(userId);
    const projectIds = await ProjectModel.find({ ownerId }).distinct('_id');

    const searchRegex = new RegExp(query, 'i');

    const [projects, tasks] = await Promise.all([
      scope === 'tasks' ? [] : ProjectModel.find({ ownerId, $or: [{ name: searchRegex }, { description: searchRegex }] }).limit(20),
      scope === 'projects' ? [] : TaskModel.find({ projectId: { $in: projectIds }, $or: [{ title: searchRegex }, { description: searchRegex }] }).limit(20),
    ]);

    return { projects, tasks };
  },
};
