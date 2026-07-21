import mongoose, { Schema, Document, Model } from 'mongoose';

export type TaskStatus = 'backlog' | 'todo' | 'in_progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface ITask extends Document {
  title: string;
  description?: string;
  projectId: mongoose.Types.ObjectId;
  assigneeId?: mongoose.Types.ObjectId;
  reporterId: mongoose.Types.ObjectId;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const taskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, default: null, maxlength: 4000 },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
    assigneeId: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true },
    reporterId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    status: { type: String, enum: ['backlog', 'todo', 'in_progress', 'review', 'done'], default: 'backlog', required: true },
    priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium', required: true },
    dueDate: { type: Date, default: null },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

taskSchema.index({ projectId: 1, status: 1 });
taskSchema.index({ assigneeId: 1, status: 1 });
taskSchema.index({ dueDate: 1 });

taskSchema.pre('save', function (this: ITask, next: (err?: Error) => void) {
  if (this.status === 'done' && !this.completedAt) {
    this.completedAt = new Date();
  }
  if (this.status !== 'done' && this.completedAt) {
    this.completedAt = undefined;
  }
  next();
});

export const TaskModel: Model<ITask> = mongoose.model<ITask>('Task', taskSchema);
