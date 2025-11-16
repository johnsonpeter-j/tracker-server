const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidEmail = (email) => {
  return typeof email === 'string' && emailRegex.test(email.trim().toLowerCase());
};

export const isNonEmptyString = (value) => {
  return typeof value === 'string' && value.trim().length > 0;
};

export const assert = (condition, message, statusCode = 400) => {
  if (!condition) {
    const error = new Error(message);
    error.statusCode = statusCode;
    throw error;
  }
};

export default {
  isValidEmail,
  isNonEmptyString,
  assert
};





