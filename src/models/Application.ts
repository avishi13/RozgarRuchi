import mongoose, { Schema, model, models } from 'mongoose';

const ApplicationSchema = new Schema({
    jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
    applicantMobile: { type: String, required: true },
    status: { type: String, enum: ['Pending', 'Shortlisted', 'Hired', 'Rejected'], default: 'Pending' },
    appliedAt: { type: Date, default: Date.now },
});

const Application = models.Application || model('Application', ApplicationSchema);

export default Application;
