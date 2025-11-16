import departmentService from '../services/departmentService.js';

const respond = (res, data, status = 200) => res.status(status).json(data);

const handleError = (res, error) => {
  const statusCode = error.statusCode || 500;
  const payload = {
    message: error.message || 'Unexpected error'
  };

  if (process.env.NODE_ENV !== 'production' && statusCode === 500) {
    payload.stack = error.stack;
  }

  return res.status(statusCode).json(payload);
};

export const createDepartment = async (req, res) => {
  try {
    console.log(req.userId);
    const department = await departmentService.createDepartment({
      ...req.body,
      createdBy: req.userId
    });
    return respond(res, department, 201);
  } catch (error) {
    return handleError(res, error);
  }
};

export const listDepartments = async (req, res) => {
  try {
    const departments = await departmentService.listDepartments();
    return respond(res, departments);
  } catch (error) {
    return handleError(res, error);
  }
};

export const updateDepartment = async (req, res) => {
  try {
    const department = await departmentService.updateDepartment(req.params.id, req.body || {});
    return respond(res, department);
  } catch (error) {
    return handleError(res, error);
  }
};

export const deleteDepartment = async (req, res) => {
  try {
    const result = await departmentService.deleteDepartment(req.params.id);
    return respond(res, result);
  } catch (error) {
    return handleError(res, error);
  }
};

export default {
  createDepartment,
  listDepartments,
  updateDepartment,
  deleteDepartment
};

