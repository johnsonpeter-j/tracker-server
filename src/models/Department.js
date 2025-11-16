import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    createdBy: { type: String, required: true, trim: true }
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' }
  }
);

departmentSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    ret.createdBy = ret.createdBy;
    delete ret.createdBy;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

const Department = mongoose.models.Department || mongoose.model('Department', departmentSchema);

export default Department;





