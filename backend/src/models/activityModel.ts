import mongoose, { Schema, Document, Model } from 'mongoose';

export type ActivityType = 'created' | 'updated' | 'commented' | 'completed' | 'assigned' | 'moved' | 'joined';

export interface IActivity extends Document {
  entityType: 'Project' | 'Task' | 'User';
  entityId: mongoose.Types.ObjectId;
  actorId: mongoose.Types.ObjectId;
  action: ActivityType;
  message: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

const activitySchema = new Schema<IActivity>(
  {
    entityType: { type: String, enum: ['Project', 'Task', 'User'], required: true, index: true },
    entityId: { type: Schema.Types.ObjectId, required: true, index: true },
    actorId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    action: { type: String, enum: ['created', 'updated', 'commented', 'completed', 'assigned', 'moved', 'joined'], required: true, index: true },
    message: { type: String, required: true, maxlength: 1000 },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

activitySchema.index({ entityType: 1, entityId: 1, createdAt: -1 });
activitySchema.index({ actorId: 1, createdAt: -1 });

export const ActivityModel: Model<IActivity> = mongoose.model<IActivity>('Activity', activitySchema);
