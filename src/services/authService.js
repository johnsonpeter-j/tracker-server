import crypto from 'node:crypto';
import { hashPassword, comparePassword } from '../utils/password.js';
import { generateToken, verifyToken as verifyJwtToken } from '../utils/token.js';
import { sendEmail } from '../utils/email.js';
import { isNonEmptyString, isValidEmail, assert } from '../utils/validators.js';
import User from '../models/User.js';

const normalizeEmail = (email) => email.trim().toLowerCase();

const sanitizeUser = (user) => {
  if (!user) return null;
  const plain = user.toJSON({ virtuals: true });
  delete plain.passwordHash;
  return plain;
};

export const signUp = async ({ name, email, password, confirmPassword }) => {
  assert(isNonEmptyString(name), 'Name is required');
  assert(isValidEmail(email), 'A valid email is required');
  assert(isNonEmptyString(password), 'Password is required');
  assert(password === confirmPassword, 'Passwords must match');

  const normalizedEmail = normalizeEmail(email);

  const existingUser = await User.findOne({ email: normalizedEmail });
  assert(!existingUser, 'User already exists for this email', 409);

  const passwordHash = await hashPassword(password);
  const newUser = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    passwordHash
  });

  const token = generateToken({ userId: newUser.id });

  return {
    token,
    user: sanitizeUser(newUser)
  };
};

export const signIn = async ({ email, password }) => {
  assert(isValidEmail(email), 'A valid email is required');
  assert(isNonEmptyString(password), 'Password is required');

  const normalizedEmail = normalizeEmail(email);

  const user = await User.findOne({ email: normalizedEmail });
  assert(user, 'Invalid credentials', 401);

  const matches = await comparePassword(password, user.passwordHash);
  assert(matches, 'Invalid credentials', 401);

  const token = generateToken({ userId: user.id.toString() });

  return {
    token,
    user: sanitizeUser(user)
  };
};

export const forgotPassword = async ({ email }) => {
  assert(isValidEmail(email), 'A valid email is required');

  const normalizedEmail = normalizeEmail(email);

  const user = await User.findOne({ email: normalizedEmail });
  assert(user, 'User not found', 404);

  const temporaryPassword = crypto.randomBytes(9).toString('base64').replace(/[^a-zA-Z0-9]/g, '').slice(0, 12);
  const passwordHash = await hashPassword(temporaryPassword);
  const now = new Date();

  user.passwordHash = passwordHash;
  user.passwordResetAt = now;
  user.updatedAt = now;
  await user.save();

  try {
    await sendEmail({
      to: normalizedEmail,
      subject: 'Your temporary password',
      text: [
        `Hi ${user.name || 'there'},`,
        '',
        'We received a request to reset your password.',
        'Here is your temporary password:',
        '',
        temporaryPassword,
        '',
        'Please sign in and change your password immediately after logging in.',
        '',
        'If you did not request this change, please contact support.'
      ].join('\n'),
      html: [
        `<p>Hi ${user.name || 'there'},</p>`,
        '<p>We received a request to reset your password.</p>',
        '<p><strong>Here is your temporary password:</strong></p>',
        `<p style="font-size:18px;font-weight:bold;">${temporaryPassword}</p>`,
        '<p>Please sign in and change your password immediately after logging in.</p>',
        '<p>If you did not request this change, please contact support.</p>'
      ].join('')
    });
  } catch (error) {
    error.statusCode = error.statusCode || 500;
    error.message = 'Failed to send password reset email';
    throw error;
  }

  return {
    message: 'Temporary password has been sent to the registered email address.'
  };
};

export const verifyToken = async ({ token }) => {
  assert(isNonEmptyString(token), 'Token is required');

  let decoded;
  try {
    decoded = verifyJwtToken(token);
  } catch (error) {
    error.statusCode = 401;
    throw error;
  }

  assert(decoded?.userId, 'Invalid token payload', 401);

  const user = await User.findById(decoded.userId);
  assert(user, 'User not found for token', 404);

  return {
    valid: true,
    token: token,
    user: sanitizeUser(user),
  };
};

export default {
  signUp,
  signIn,
  forgotPassword,
  verifyToken
};

