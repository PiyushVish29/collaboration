import { Types } from 'mongoose';
import { ActivityModel } from '../models/activityModel';
import { ProjectModel, ProjectStatus, ProjectVisibility } from '../models/projectModel';

interface ProjectCreateInput {
  name: string;
  description?: string | null;
  visibility?: ProjectVisibility;
  status?: ProjectStatus;
  color?: string | null;
}

interface ProjectUpdateInput {
  name?: string;
  description?: string | null;
  visibility?: ProjectVisibility;
  status?: ProjectStatus;
  color?: string | null;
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

const assertOwnership = (project: any, userId: string, userRole?: string) => {
  const isOwner = project.ownerId?.toString() === userId;
  const isAdmin = userRole === 'admin';

  if (!isOwner && !isAdmin) {
    throw buildHttpError('Forbidden', 403);
  }
};

interface ProjectListOptions {
  page: number;
  limit: number;
  status?: string;
  visibility?: string;
  sortBy: string;
  sortOrder: 1 | -1;
}

export const projectService = {
  create: async (userId: string, input: ProjectCreateInput) => {
    const project = await ProjectModel.create({
      name: input.name,
      description: input.description ?? null,
      ownerId: toObjectId(userId),
      visibility: input.visibility ?? 'private',
      status: input.status ?? 'planning',
      color: input.color ?? '#2563EB',
    });

    await ActivityModel.create({
      entityType: 'Project',
      entityId: project._id,
      actorId: toObjectId(userId),
      action: 'created',
      message: `Created project ${project.name}`,
      metadata: { projectId: project._id.toString() },
    });

    return project;
  },

  list: async (userId: string, options: ProjectListOptions) => {
    const page = Math.max(options.page, 1);
    const limit = Math.min(Math.max(options.limit, 1), 100);
    const skip = (page - 1) * limit;

    const query: Record<string, unknown> = { ownerId: toObjectId(userId) };

    if (options.status) {
      query.status = options.status;
    }

    if (options.visibility) {
      query.visibility = options.visibility;
    }

    const sort: Record<string, 1 | -1> = { [options.sortBy]: options.sortOrder };

    const [items, total] = await Promise.all([
      ProjectModel.find(query).sort(sort).skip(skip).limit(limit),
      ProjectModel.countDocuments(query),
    ]);

    return {
      items,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    };
  },

  getById: async (projectId: string, userId: string, userRole?: string) => {
    const project = await ProjectModel.findById(projectId);

    if (!project) {
      throw buildHttpError('Project not found', 404);
    }

    assertOwnership(project, userId, userRole);
    return project;
  },

  update: async (projectId: string, userId: string, userRole: string | undefined, input: ProjectUpdateInput) => {
    const project = await ProjectModel.findById(projectId);

    if (!project) {
      throw buildHttpError('Project not found', 404);
    }

    assertOwnership(project, userId, userRole);

    const updatedProject = await ProjectModel.findByIdAndUpdate(projectId, input, {
      new: true,
      runValidators: true,
    });

    if (updatedProject) {
      await ActivityModel.create({
        entityType: 'Project',
        entityId: updatedProject._id,
        actorId: toObjectId(userId),
        action: 'updated',
        message: `Updated project ${updatedProject.name}`,
        metadata: { projectId: updatedProject._id.toString() },
      });
    }

    if (!updatedProject) {
      throw buildHttpError('Project not found', 404);
    }

    return updatedProject;
  },

  delete: async (projectId: string, userId: string, userRole?: string) => {
    const project = await ProjectModel.findById(projectId);

    if (!project) {
      throw buildHttpError('Project not found', 404);
    }

    assertOwnership(project, userId, userRole);
    await ProjectModel.findByIdAndDelete(projectId);
  },
};
