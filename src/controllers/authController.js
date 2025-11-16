import authService from '../services/authService.js';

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

export const signUp = async (req, res) => {
  try {
    const result = await authService.signUp(req.body || {});
    return respond(res, result, 201);
  } catch (error) {
    return handleError(res, error);
  }
};

export const signIn = async (req, res) => {
  try {
    const result = await authService.signIn(req.body || {});
    return respond(res, result);
  } catch (error) {
    return handleError(res, error);
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const result = await authService.forgotPassword(req.body || {});
    return respond(res, result);
  } catch (error) {
    return handleError(res, error);
  }
};

export const verifyToken = async (req, res) => {
  try {
    const result = await authService.verifyToken(req.body || {});
    return respond(res, result);
  } catch (error) {
    return handleError(res, error);
  }
};

export default {
  signUp,
  signIn,
  forgotPassword,
  verifyToken
};





