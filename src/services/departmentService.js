import { assert, isNonEmptyString } from '../utils/validators.js';
import mongoose from 'mongoose';
import Department from '../models/Department.js';
import User from '../models/User.js';

const sanitizeDepartment = (doc, members = 0) => {
  if (!doc) return null;
  const json = typeof doc.toJSON === 'function' ? doc.toJSON({ virtuals: true }) : doc;
  return {
    ...json,
    members
  };
};

const validateObjectId = (id) => {
  assert(mongoose.Types.ObjectId.isValid(id), 'Invalid department id');
};

export const createDepartment = async ({ name, description, createdBy }) => {
  assert(isNonEmptyString(name), 'Department name is required');
  assert(isNonEmptyString(description), 'Department description is required');
  assert(isNonEmptyString(createdBy), 'createdBy is required');

  const doc = await Department.create({
    name: name.trim(),
    description: description.trim(),
    createdBy: createdBy.trim()
  });

  return sanitizeDepartment(doc, 0);
};

export const listDepartments = async () => {
  const docs = await Department.find().sort({ createdAt: -1 });
  const departmentIds = docs.map((doc) => doc._id).filter(Boolean);

  let countMap = new Map();

  if (departmentIds.length > 0) {
    const counts = await User.aggregate([
      { $match: { department: { $in: departmentIds } } },
      { $group: { _id: '$department', count: { $sum: 1 } } }
    ]);

    countMap = new Map(counts.map((entry) => [entry._id?.toString(), entry.count]));
  }

  return docs.map((doc) => sanitizeDepartment(doc, countMap.get(doc._id.toString()) || 0));
};

export const updateDepartment = async (id, payload) => {
  validateObjectId(id);
  assert(payload && typeof payload === 'object', 'Invalid payload');

  const updates = {};
  if (payload.userId) {
    delete payload.userId;
  }

  if (payload.name !== undefined) {
    assert(isNonEmptyString(payload.name), 'Department name must be a non-empty string');
    updates.name = payload.name.trim();
  }

  if (payload.description !== undefined) {
    assert(isNonEmptyString(payload.description), 'Department description must be a non-empty string');
    updates.description = payload.description.trim();
  }

  assert(Object.keys(updates).length > 0, 'No valid fields provided for update');

  const doc = await Department.findByIdAndUpdate(
    id,
    { $set: updates },
    { new: true }
  );

  assert(doc, 'Department not found', 404);

  const members = await User.countDocuments({ department: doc._id });

  return sanitizeDepartment(doc, members);
};

export const deleteDepartment = async (id) => {
  validateObjectId(id);

  const result = await Department.findByIdAndDelete(id);
  assert(result, 'Department not found', 404);

  return { message: 'Department deleted successfully' };
};

export default {
  createDepartment,
  listDepartments,
  updateDepartment,
  deleteDepartment
};

