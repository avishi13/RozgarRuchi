import mongoose, { Schema, model, models } from 'mongoose';

const UserSchema = new Schema({
    mobile: { type: String, required: true, unique: true },
    role: { type: String, enum: ['worker', 'recruiter', 'admin'], default: 'worker' },
    name: { type: String },
    location: { type: String },
    experience: { type: String },
    skills: [{ type: String }],
    createdAt: { type: Date, default: Date.now },
});

const User = models.User || model('User', UserSchema);

export default User;
