import { Types } from 'mongoose';
import { ActivityModel } from '../models/activityModel';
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

export const dashboardService = {
  getOverview: async (userId: string) => {
    const ownerId = toObjectId(userId);

    const [projectIds, summary] = await Promise.all([
      ProjectModel.find({ ownerId }).distinct('_id'),
      TaskModel.aggregate([
        { $match: { projectId: { $in: await ProjectModel.find({ ownerId }).distinct('_id') } } },
        {
          $group: {
            _id: null,
            totalTasks: { $sum: 1 },
            completedTasks: {
              $sum: { $cond: [{ $eq: ['$status', 'done'] }, 1, 0] },
            },
            overdueTasks: {
              $sum: {
                $cond: [{ $and: [{ $lt: ['$dueDate', new Date()] }, { $ne: ['$status', 'done'] }] }, 1, 0],
              },
            },
          },
        },
      ]),
    ]);

    const metrics = summary[0] ?? { totalTasks: 0, completedTasks: 0, overdueTasks: 0 };

    const recentActivities = await ActivityModel.find({ actorId: ownerId }).sort({ createdAt: -1 }).limit(10).lean();

    return {
      totalProjects: projectIds.length,
      totalTasks: metrics.totalTasks,
      completedTasks: metrics.completedTasks,
      overdueTasks: metrics.overdueTasks,
      recentActivities,
    };
  },
};
