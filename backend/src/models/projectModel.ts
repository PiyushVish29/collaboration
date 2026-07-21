import mongoose, { Schema, Document, Model } from 'mongoose';

export type ProjectVisibility = 'private' | 'team' | 'public';
export type ProjectStatus = 'planning' | 'active' | 'on_hold' | 'completed';

export interface IProject extends Document {
  name: string;
  description?: string;
  ownerId: mongoose.Types.ObjectId;
  visibility: ProjectVisibility;
  status: ProjectStatus;
  color?: string;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<IProject>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, default: null, maxlength: 2000 },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    visibility: { type: String, enum: ['private', 'team', 'public'], default: 'private', required: true },
    status: { type: String, enum: ['planning', 'active', 'on_hold', 'completed'], default: 'planning', required: true },
    color: { type: String, default: '#2563EB' },
  },
  { timestamps: true },
);

projectSchema.index({ ownerId: 1, status: 1 });
projectSchema.index({ visibility: 1 });
projectSchema.index({ createdAt: -1 });

export const ProjectModel: Model<IProject> = mongoose.model<IProject>('Project', projectSchema);
